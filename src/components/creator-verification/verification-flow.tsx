"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BiffleApiError } from "@/lib/biffle/client";
import { createVerificationSession, verifyLiveness } from "@/lib/biffle/verification";
import type { VerifyResult } from "@/lib/biffle/verification";
import { getVerifyFailureUi, type VerifyFailureUi } from "@/lib/biffle/verification-errors";
import ScreenLayout from "./screen-layout";

const LivenessCamera = dynamic(() => import("./liveness-camera"), {
  ssr: false,
  loading: () => <VerificationMessage title="Loading camera…" />,
});

type State =
  | { stage: "loading" | "login" | "invalid" | "ineligible" | "verified" | "verifying" }
  | { stage: "camera"; sessionId: string }
  | { stage: "complete"; result: VerifyResult }
  | { stage: "error"; failure: VerifyFailureUi; sessionId?: string };

function notifyApp(type: string, payload: object = {}) {
  const bridge = (window as Window & { ReactNativeWebView?: { postMessage(message: string): void } })
    .ReactNativeWebView;
  bridge?.postMessage(JSON.stringify({ type, payload }));
  return Boolean(bridge);
}

export function VerificationMessage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <ScreenLayout>
      <div className="mx-auto w-full max-w-md space-y-4 rounded-[28px] bg-white p-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {children}
      </div>
    </ScreenLayout>
  );
}

const actionClass = "inline-flex rounded-full bg-purple px-5 py-3 text-sm font-semibold text-white";

function VerificationSession({ token }: { token?: string }) {
  const router = useRouter();
  const [state, setState] = useState<State>({ stage: "loading" });
  const [attempt, setAttempt] = useState(0);
  const verifying = useRef(false);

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
          notifyApp(result.kind === "verified" ? "ALREADY_VERIFIED" : "INELIGIBLE");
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
      setState({ stage: "complete", result });
      notifyApp("VERIFICATION_COMPLETE", result);
    } catch (error) {
      const failure = getVerifyFailureUi(error);
      setState({ stage: "error", failure, sessionId });
      notifyApp("VERIFICATION_FAILED", { error: { message: failure.message, error_code: failure.errorCode } });
    } finally {
      verifying.current = false;
    }
  }

  switch (state.stage) {
    case "loading":
      return <VerificationMessage title="Starting verification…" />;
    case "login":
      return (
        <VerificationMessage title="Log in to verify your identity">
          <p className="text-muted">Use your account or open your verification link from the app.</p>
          <Link className={actionClass} href="/login?next=/creators/verify">Log in</Link>
        </VerificationMessage>
      );
    case "invalid":
      return (
        <VerificationMessage title="Invalid verification link">
          <p className="text-muted">Open a fresh link from the app or contact support.</p>
          <Link className={actionClass} href="/support">Contact support</Link>
        </VerificationMessage>
      );
    case "ineligible":
      return (
        <VerificationMessage title="This account is ineligible for creator verification">
          <Link className={actionClass} href="/support">Contact support</Link>
        </VerificationMessage>
      );
    case "verified":
      return (
        <VerificationMessage title="You’re already verified">
          <Link className={actionClass} href="/creators" onClick={() => notifyApp("CLOSE")}>Back to creators</Link>
        </VerificationMessage>
      );
    case "camera": {
      const { sessionId } = state;
      return <LivenessCamera
        key={sessionId}
        token={token}
        sessionId={sessionId}
        onAnalysisComplete={() => verify(sessionId)}
        onCancel={() => {
          if (!notifyApp("CLOSE")) router.replace("/creators");
        }}
        onError={(error) => {
          const message = (error as { error?: { message?: string } })?.error?.message;
          const failure = getVerifyFailureUi(new Error(message || "The camera check could not be completed."));
          setState({ stage: "error", failure });
          notifyApp("VERIFICATION_FAILED", { error: { message: failure.message } });
        }}
      />;
    }
    case "verifying":
      return <VerificationMessage title="Checking the verification result…" />;
    case "complete":
      return (
        <VerificationMessage title={state.result.passed ? "Verification complete" : "Verification was unsuccessful"}>
          <p className="text-muted">{state.result.message}</p>
          {state.result.passed ? (
            <Link className={actionClass} href="/creators" onClick={() => notifyApp("CLOSE")}>Done</Link>
          ) : (
            <button className={actionClass} type="button" onClick={retrySession}>Try again</button>
          )}
        </VerificationMessage>
      );
    case "error": {
      const { failure, sessionId } = state;
      return (
        <VerificationMessage title={failure.title}>
          <p role="alert" className="text-muted">{failure.message}</p>
          {failure.retry === "none" ? (
            <Link className={actionClass} href="/support">Contact support</Link>
          ) : (
            <button className={actionClass} type="button" onClick={() => {
              if (failure.retry === "retry_verify" && sessionId) void verify(sessionId);
              else retrySession();
            }}>Try again</button>
          )}
        </VerificationMessage>
      );
    }
  }
}

export function VerificationFlow() {
  useEffect(() => {
    document.documentElement.classList.add("creator-verification-flow");
    return () => document.documentElement.classList.remove("creator-verification-flow");
  }, []);

  const token = useSearchParams().get("token")?.trim() || undefined;
  return <VerificationSession key={token ?? ""} token={token} />;
}
