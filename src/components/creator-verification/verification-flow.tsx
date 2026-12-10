"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { APP_EVENTS, leaveVerification, postToApp } from "@/lib/biffle/app-bridge";
import { BiffleApiError } from "@/lib/biffle/client";
import {
  createVerificationSession,
  reportFemaleVerification,
  sendVerificationEvent,
  verifyLiveness,
} from "@/lib/biffle/verification";
import type { VerifyResult } from "@/lib/biffle/verification";
import {
  postVerifyEvent,
  readVerificationAnalyticsContext,
  type VerificationAnalyticsContext,
  type VerificationEventName,
} from "@/lib/biffle/verification-analytics";
import { getVerifyFailureUi, type VerifyFailureUi } from "@/lib/biffle/verification-errors";
import { logFemaleVerification } from "@/lib/firebase-analytics";
import {
  AlreadyVerifiedScreen,
  DuplicateFaceScreen,
  ErrorScreen,
  IneligibleScreen,
  InvalidTokenScreen,
  LoadingScreen,
  LoginScreen,
  ResultSummaryScreen,
  VerifyingScreen,
} from "./screens";

// Separate chunk: the liveness detector pulls in TensorFlow and wasm.
const LivenessCamera = dynamic(() => import("./liveness-camera"), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

type State =
  | { stage: "loading" | "login" | "invalid" | "ineligible" | "verified" | "verifying" }
  | { stage: "camera"; sessionId: string }
  | { stage: "complete"; result: VerifyResult }
  | { stage: "error"; failure: VerifyFailureUi; sessionId?: string };

function VerificationSession({ token, analytics }: { token?: string; analytics: VerificationAnalyticsContext }) {
  const [state, setState] = useState<State>({ stage: "loading" });
  const [attempt, setAttempt] = useState(0);
  const verifying = useRef(false);
  // One post-verify outcome is reported per liveness session.
  const reportedSession = useRef<string | null>(null);

  function track(eventName: VerificationEventName, sessionId: string, extraParams?: Record<string, unknown>) {
    sendVerificationEvent(token, analytics, { eventName, sessionId, extraParams });
  }

  function reportOnce(eventName: VerificationEventName, sessionId: string, extraParams: Record<string, unknown>) {
    if (reportedSession.current === sessionId) return false;
    reportedSession.current = sessionId;
    track(eventName, sessionId, extraParams);
    return true;
  }

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const result = await createVerificationSession(token, controller.signal);
        if (controller.signal.aborted) return;
        if (result.kind === "session") {
          setState({ stage: "camera", sessionId: result.sessionId });
        } else {
          setState({ stage: result.kind });
          postToApp(result.kind === "verified" ? APP_EVENTS.ALREADY_VERIFIED : APP_EVENTS.INELIGIBLE);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof BiffleApiError && [401, 403].includes(error.status)) {
          setState({ stage: token ? "invalid" : "login" });
        } else {
          setState({ stage: "error", failure: getVerifyFailureUi(error) });
        }
      }
    }, 0);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [attempt, token]);

  function retrySession() {
    setState({ stage: "loading" });
    setAttempt((count) => count + 1);
  }

  async function verify(sessionId: string) {
    if (verifying.current) return;
    verifying.current = true;
    setState({ stage: "verifying" });
    try {
      const result = await verifyLiveness(sessionId, token);
      const { eventName, extraParams } = postVerifyEvent(result);
      if (reportOnce(eventName, sessionId, extraParams) && eventName === "female_verification_complete") {
        logFemaleVerification(result, sessionId, analytics.userId);
        reportFemaleVerification(token, sessionId, analytics);
      }
      setState({ stage: "complete", result });
      postToApp(APP_EVENTS.VERIFICATION_COMPLETE, result);
    } catch (error) {
      const failure = getVerifyFailureUi(error);
      const extraParams = {
        failure_reason: failure.errorCode ?? "verify_api_error",
        error_code: failure.errorCode,
      };
      // A retryable verify can fail more than once for the same session.
      if (failure.retry === "retry_verify") track("verification_failed", sessionId, extraParams);
      else reportOnce("verification_failed", sessionId, extraParams);
      setState({ stage: "error", failure, sessionId });
      postToApp(APP_EVENTS.VERIFICATION_FAILED, {
        error: { message: failure.message, error_code: failure.errorCode },
      });
    } finally {
      verifying.current = false;
    }
  }

  switch (state.stage) {
    case "loading":
      return <LoadingScreen />;
    case "login":
      return <LoginScreen />;
    case "invalid":
      return <InvalidTokenScreen />;
    case "ineligible":
      return <IneligibleScreen />;
    case "verified":
      return <AlreadyVerifiedScreen />;
    case "camera": {
      const { sessionId } = state;
      return <LivenessCamera
        key={sessionId}
        token={token}
        sessionId={sessionId}
        onAnalysisComplete={() => verify(sessionId)}
        onEvent={(eventName, extraParams) => track(eventName, sessionId, extraParams)}
        onCancel={() => leaveVerification(APP_EVENTS.CLOSE, undefined, "/creators")}
        onError={(error) => {
          const message = (error as { error?: { message?: string } })?.error?.message;
          const failure: VerifyFailureUi = {
            stage: "error",
            retry: "new_session",
            title: "Liveness check failed",
            message: message || "Liveness check failed",
            errorCode: null,
          };
          setState({ stage: "error", failure });
          postToApp(APP_EVENTS.VERIFICATION_FAILED, { error: { message: failure.message } });
        }}
      />;
    }
    case "verifying":
      return <VerifyingScreen />;
    case "complete":
      return <ResultSummaryScreen result={state.result} />;
    case "error": {
      const { failure, sessionId } = state;
      if (failure.stage === "duplicate_face") return <DuplicateFaceScreen />;
      // Only a known hard block has no retry; everything else starts a new session,
      // except a temporary outage, which re-checks the session already recorded.
      const onRetry =
        failure.retry === "none"
          ? undefined
          : failure.retry === "retry_verify" && sessionId
            ? () => void verify(sessionId)
            : retrySession;
      return <ErrorScreen title={failure.title} message={failure.message} onRetry={onRetry} />;
    }
  }
}

export function VerificationFlow() {
  useEffect(() => {
    document.documentElement.classList.add("creator-verification-flow");
    return () => document.documentElement.classList.remove("creator-verification-flow");
  }, []);

  const search = useSearchParams();
  const token = search.get("token")?.trim() || undefined;
  const query = search.toString();
  const analytics = useMemo(() => readVerificationAnalyticsContext(new URLSearchParams(query)), [query]);
  return <VerificationSession key={token ?? ""} token={token} analytics={analytics} />;
}
