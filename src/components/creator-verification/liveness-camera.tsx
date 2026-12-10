import "@aws-amplify/ui-react/styles.css";
import "@aws-amplify/ui-react-liveness/styles.css";

import { createTheme, ThemeProvider } from "@aws-amplify/ui-react";
import { FaceLivenessDetectorCore } from "@aws-amplify/ui-react-liveness";
import { useCallback, useEffect, useRef, useState } from "react";
import CreatorVerificationScreenLayout from "./screen-layout";
import { useLivenessStartScreenLayout } from "./use-liveness-start-screen-layout";
import { fetchRekognitionStreamCredentials } from "@/lib/biffle/verification";

// The verification stylesheet sets the branded colors for this theme.
const professionalLivenessTheme = createTheme({
  name: "cheebo-liveness",
  primaryColor: "neutral",
});

const livenessDisplayText = {
  hintHoldFaceForFreshnessText:
    "Hold still. The screen will show brief lighting — this is normal and helps verify it’s really you.",
  startScreenBeginCheckText: "Start verification",
  hintConnectingText: "Connecting securely…",
  hintVerifyingText: "Verifying…",
  hintCheckCompleteText: "Complete",
} as const;

const awsRegion = process.env.NEXT_PUBLIC_AWS_REGION || "us-east-1";

type CameraGateState = "probing" | "ready" | "blocked";

function CameraProbeSkeleton() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16">
      <div
        className="size-10 animate-pulse rounded-full bg-lavender"
        aria-hidden
      />
      <p className="text-sm text-muted">Checking camera access…</p>
    </div>
  );
}

function CameraAccessBlockedPanel({
  onCheckAgain,
}: {
  onCheckAgain: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-6 px-2 py-6 text-center">
      <div className="space-y-3">
        <h1 className="text-xl font-bold leading-tight text-ink sm:text-2xl">
          Camera access is blocked
        </h1>
        <p className="text-pretty text-sm leading-relaxed text-muted sm:text-base">
          To continue, this page needs your camera. Follow the instructions below to allow camera access in your browser settings.
        </p>
        <div className="space-y-2 rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-left text-sm text-muted shadow-sm sm:px-5 sm:py-4">
          <p>
            <span className="font-semibold text-ink">Chrome / Edge / Android:</span>{" "}
            tap the lock or site icon beside the URL → Permissions / Site settings →
            Camera → Allow.
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onCheckAgain}
          className="w-full max-w-xs min-h-[44px] touch-manipulation rounded-xl bg-purple px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-purple/25 transition-colors hover:bg-purple-hover active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 sm:w-auto sm:min-w-[12rem]"
        >
          Check again
        </button>
        <button
          type="button"
          onClick={() => {
            window.location.reload();
          }}
          className="w-full max-w-xs min-h-[44px] touch-manipulation rounded-xl border border-ink/20 bg-white px-6 py-3.5 text-base font-semibold text-ink shadow-sm transition-colors hover:bg-cream active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 sm:w-auto sm:min-w-[12rem]"
        >
          Reload page
        </button>
      </div>
    </div>
  );
}

type CameraSource = "permissions_api" | "get_user_media_fallback" | "liveness_component";

export type CreatorVerificationLivenessViewProps = {
  token?: string;
  sessionId: string;
  onAnalysisComplete: () => Promise<void>;
  onCancel: () => void;
  onError: (error: unknown) => void;
  onEvent?: (
    eventName: "camera_permission_granted" | "camera_permission_denied" | "selfie_clicked",
    extraParams: Record<string, unknown>,
  ) => void;
};

/**
 * Loaded only when the user reaches the liveness stage (separate chunk — avoids
 * loading TensorFlow / wasm with the initial verification page).
 */
export default function CreatorVerificationLivenessView({
  token,
  sessionId,
  onAnalysisComplete,
  onCancel,
  onError,
  onEvent,
}: CreatorVerificationLivenessViewProps) {
  const livenessRootRef = useRef<HTMLDivElement>(null);
  // Each outcome is reported once; a denial never follows a grant.
  const reported = useRef({ granted: false, denied: false, selfie: false });
  const onEventRef = useRef(onEvent);
  useEffect(() => {
    onEventRef.current = onEvent;
  });

  const reportCamera = useCallback((outcome: "granted" | "denied", source: CameraSource) => {
    const sent = reported.current;
    if (sent.granted || (outcome === "denied" && sent.denied)) return;
    sent[outcome] = true;
    onEventRef.current?.(
      outcome === "granted" ? "camera_permission_granted" : "camera_permission_denied",
      { source },
    );
  }, []);

  const [cameraGate, setCameraGate] = useState<CameraGateState>("probing");
  const [permissionProbeNonce, setPermissionProbeNonce] = useState(0);

  useLivenessStartScreenLayout(livenessRootRef, cameraGate === "ready");

  // Inner scroller owns overflow so the start-screen CTA can stay reachable.
  useEffect(() => {
    const previous = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = previous;
    };
  }, []);

  const handleRetryCameraAccess = useCallback(() => {
    setCameraGate("probing");
    setPermissionProbeNonce((n) => n + 1);
  }, []);

  // Amplify exposes no permission callback — use Permissions API, with getUserMedia fallback
  // (may prompt twice on some browsers; needed when permissions query is unsupported).
  // Browsers ignore repeat permission prompts until the user changes settings — blocked UI guides that.
  useEffect(() => {
    let cancelled = false;
    let permissionStatus: PermissionStatus | null = null;
    let onPermissionChange: (() => void) | null = null;


    const removePermissionListener = () => {
      if (permissionStatus && onPermissionChange) {
        permissionStatus.removeEventListener("change", onPermissionChange);
      }
      onPermissionChange = null;
    };

    async function tryGetUserMediaPermissionOutcome(): Promise<
      "granted" | "denied" | "unknown"
    > {
      if (!navigator.mediaDevices?.getUserMedia) return "unknown";
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((track) => track.stop());
        return "granted";
      } catch (e: unknown) {
        const name =
          e !== null &&
          typeof e === "object" &&
          "name" in e &&
          typeof (e as { name?: string }).name === "string"
            ? (e as { name: string }).name
            : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          return "denied";
        }
        return "unknown";
      }
    }

    async function run() {
      try {
        if (!navigator.permissions?.query) {
          const outcome = await tryGetUserMediaPermissionOutcome();
          if (cancelled) return;
          if (outcome === "granted") {
            reportCamera("granted", "get_user_media_fallback");
            setCameraGate("ready");
          } else if (outcome === "denied") {
            reportCamera("denied", "get_user_media_fallback");
            setCameraGate("blocked");
          } else {
            setCameraGate("ready");
          }
          return;
        }
        permissionStatus = await navigator.permissions.query({
          name: "camera" as PermissionName,
        });
        if (cancelled) return;
        if (permissionStatus.state === "granted") {
          reportCamera("granted", "permissions_api");
          setCameraGate("ready");
          return;
        }
        if (permissionStatus.state === "denied") {
          reportCamera("denied", "permissions_api");
          setCameraGate("blocked");
          return;
        }
        setCameraGate("ready");
        onPermissionChange = () => {
          if (!permissionStatus || cancelled) return;
          if (permissionStatus.state === "granted") {
            removePermissionListener();
            reportCamera("granted", "permissions_api");
            setCameraGate("ready");
          } else if (permissionStatus.state === "denied") {
            removePermissionListener();
            reportCamera("denied", "permissions_api");
            setCameraGate("blocked");
          }
        };
        permissionStatus.addEventListener("change", onPermissionChange);
      } catch {
        if (cancelled) return;
        const outcome = await tryGetUserMediaPermissionOutcome();
        if (cancelled) return;
        if (outcome === "granted") {
          reportCamera("granted", "get_user_media_fallback");
          setCameraGate("ready");
        } else if (outcome === "denied") {
          reportCamera("denied", "get_user_media_fallback");
          setCameraGate("blocked");
        } else {
          setCameraGate("ready");
        }
      }
    }

    void run();

    return () => {
      cancelled = true;
      removePermissionListener();
    };
  }, [permissionProbeNonce, reportCamera]);

  const isCameraAccessLivenessError = (livenessError: unknown): boolean =>
    typeof livenessError === "object" &&
    livenessError !== null &&
    "state" in livenessError &&
    (livenessError as { state: string }).state === "CAMERA_ACCESS_ERROR";

  // Biffle JWT is not Cognito — FaceLivenessDetector's default fetchAuthSession() has no creds.
  // Core + credentialProvider: backend returns STS keys for Rekognition streaming.
  const credentialProvider = useCallback(async () => {
    const c = await fetchRekognitionStreamCredentials(token, sessionId);
    return {
      accessKeyId: c.accessKeyId,
      secretAccessKey: c.secretAccessKey,
      sessionToken: c.sessionToken,
      ...(c.expiration ? { expiration: c.expiration } : {}),
    };
  }, [token, sessionId]);

  return (
    <ThemeProvider theme={professionalLivenessTheme}>
      <CreatorVerificationScreenLayout variant="fill">
        <div
          ref={livenessRootRef}
          className="mx-auto flex w-full max-w-lg flex-1 flex-col min-h-[65dvh] sm:max-w-xl lg:max-w-2xl"
        >
          {cameraGate === "probing" ? (
            <CameraProbeSkeleton />
          ) : cameraGate === "blocked" ? (
            <CameraAccessBlockedPanel onCheckAgain={handleRetryCameraAccess} />
          ) : (
            <FaceLivenessDetectorCore
              displayText={livenessDisplayText}
              sessionId={sessionId}
              region={awsRegion}
              config={{ credentialProvider }}
              onAnalysisComplete={async () => {
                if (!reported.current.selfie) {
                  reported.current.selfie = true;
                  onEventRef.current?.("selfie_clicked", { liveness_complete: true });
                }
                await onAnalysisComplete();
              }}
              onUserCancel={onCancel}
              onError={(
                livenessError: { state?: string; error?: { message?: string } }
              ) => {
                if (isCameraAccessLivenessError(livenessError)) {
                  reportCamera("denied", "liveness_component");
                  setCameraGate("blocked");
                  return;
                }
                onError({
                  error: {
                    message:
                      livenessError.error?.message ?? "Liveness check failed",
                  },
                });
              }}
              disableStartScreen={false}
            />
          )}
        </div>
      </CreatorVerificationScreenLayout>
    </ThemeProvider>
  );
}
