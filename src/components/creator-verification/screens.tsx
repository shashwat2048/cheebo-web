"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { APP_EVENTS, leaveVerification } from "@/lib/biffle/app-bridge";
import type { VerifyResult } from "@/lib/biffle/verification";
import { LIVENESS_SCORE_MIN } from "@/lib/biffle/verification-analytics";
import ScreenLayout, { CREATOR_VERIFICATION_CONTENT_CLASS } from "./screen-layout";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2";
const buttonBase =
  "flex w-full min-h-[44px] touch-manipulation items-center justify-center rounded-xl px-6 py-3.5 text-base font-semibold transition-colors active:scale-[0.98] " +
  focusRing;
const primaryButton = `${buttonBase} bg-purple text-white shadow-md shadow-purple/25 hover:bg-purple-hover`;
const outlineButton = `${buttonBase} border-2 border-purple bg-white text-purple hover:bg-lavender/40`;
const quietButton = `w-full min-h-[44px] touch-manipulation rounded-xl px-6 py-2 text-sm font-medium text-muted underline-offset-2 hover:underline ${focusRing}`;

type IconName = "check" | "caution" | "error" | "duplicate" | "link";

const iconTone: Record<IconName, string> = {
  check: "text-green-600",
  caution: "text-amber-500",
  error: "text-red-500",
  duplicate: "text-red-500",
  link: "text-muted",
};

function StatusIcon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`verification-pop size-[4.5rem] shrink-0 sm:size-20 ${iconTone[name]}`}
    >
      {name === "duplicate" ? (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="m17 8 5 5M22 8l-5 5" />
        </>
      ) : name === "link" ? (
        <>
          <path d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 0 1 4 8" />
          <path d="M8 12h4M2 2l20 20" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="10" />
          {name === "check" ? <path d="m9 12 2 2 4-4" /> : null}
          {name === "caution" ? <path d="M12 8v4M12 16h.01" /> : null}
          {name === "error" ? <path d="m15 9-6 6M9 9l6 6" /> : null}
        </>
      )}
    </svg>
  );
}

function ResultScreen({
  icon,
  title,
  message,
  alert,
  details,
  children,
}: {
  icon: IconName;
  title?: string;
  message: string;
  alert?: boolean;
  details?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <ScreenLayout>
      <div className={`${CREATOR_VERIFICATION_CONTENT_CLASS} flex flex-col items-center gap-6 text-center sm:gap-8`}>
        <StatusIcon name={icon} />
        <div className="w-full space-y-3">
          {title ? <h1 className="text-xl font-bold leading-tight text-ink sm:text-2xl">{title}</h1> : null}
          <p role={alert ? "alert" : undefined} className="text-pretty text-sm leading-relaxed text-muted sm:text-base">
            {message}
          </p>
          {details}
        </div>
        {children ? <div className="flex w-full max-w-xs flex-col gap-3">{children}</div> : null}
      </div>
    </ScreenLayout>
  );
}

function ProgressScreen({ label, spinner }: { label: string; spinner?: boolean }) {
  return (
    <ScreenLayout>
      <div
        role="status"
        className={`${CREATOR_VERIFICATION_CONTENT_CLASS} flex flex-col items-center gap-6 sm:gap-8`}
      >
        {spinner ? (
          <div
            className="size-12 animate-spin rounded-full border-4 border-lavender border-t-purple sm:size-14"
            aria-hidden
          />
        ) : (
          <div
            className="size-14 animate-pulse rounded-full bg-purple shadow-lg shadow-purple/30 sm:size-16"
            aria-hidden
          />
        )}
        <p className="text-center text-base font-medium leading-snug text-muted">{label}</p>
      </div>
    </ScreenLayout>
  );
}

export function LoadingScreen() {
  return <ProgressScreen label="Setting up your verification..." />;
}

export function VerifyingScreen() {
  return <ProgressScreen label="Analyzing results..." spinner />;
}

function CloseButton({ event = APP_EVENTS.CLOSE }: { event?: typeof APP_EVENTS.CLOSE | typeof APP_EVENTS.ALREADY_VERIFIED }) {
  return (
    <button type="button" className={primaryButton} onClick={() => leaveVerification(event, undefined, "/creators")}>
      Close
    </button>
  );
}

/** Opened in a browser with no app link and no web session. */
export function LoginScreen() {
  return (
    <ResultScreen
      icon="link"
      title="Log in to verify your identity"
      message="Open this page from the app using your verification link, or log in to your Cheebo account to continue here."
    >
      <Link className={primaryButton} href="/login?next=/creators/verify">Log in</Link>
    </ResultScreen>
  );
}

export function InvalidTokenScreen() {
  return (
    <ResultScreen
      icon="link"
      title="Invalid verification link"
      message="Open this page from the app using a valid link, or request a new verification link from support."
    >
      <Link className={outlineButton} href="/support">Contact support</Link>
      <CloseButton />
    </ResultScreen>
  );
}

export function IneligibleScreen() {
  return (
    <ResultScreen
      icon="caution"
      title="Not Available"
      message="Creator verification is currently available for female creators only."
    >
      <CloseButton />
    </ResultScreen>
  );
}

export function AlreadyVerifiedScreen() {
  return (
    <ResultScreen icon="check" title="Already Verified" message="Your creator account is already verified.">
      <CloseButton event={APP_EVENTS.ALREADY_VERIFIED} />
    </ResultScreen>
  );
}

/**
 * Hard block after a duplicate-face verify response. There is no retry: a new
 * liveness session gets the same answer and still costs a Rekognition check.
 */
export function DuplicateFaceScreen() {
  return (
    <ResultScreen
      icon="duplicate"
      title="Face already registered"
      message="This face is already registered to another account. If you think this is a mistake, contact support."
      alert
    >
      <Link className={outlineButton} href="/support">Contact support</Link>
      <CloseButton />
      <button type="button" className={quietButton} onClick={() => leaveVerification(APP_EVENTS.CLOSE, undefined, "/")}>
        Back to home
      </button>
    </ResultScreen>
  );
}

export function ErrorScreen({ title, message, onRetry }: { title?: string; message: string; onRetry?: () => void }) {
  return (
    <ResultScreen icon="error" title={title} message={message} alert>
      {onRetry ? (
        <button type="button" className={outlineButton} onClick={onRetry}>Try Again</button>
      ) : null}
      <CloseButton />
    </ResultScreen>
  );
}

function detected(gender: string | null | undefined, expected: "male" | "female") {
  return typeof gender === "string" && gender.trim().toLowerCase() === expected;
}

function outcome(result: VerifyResult): { icon: IconName; title: string; message: string } {
  const score = Number(result.score);
  if (!Number.isFinite(score) || score < LIVENESS_SCORE_MIN) {
    return {
      icon: "caution",
      title: `Liveness score below ${LIVENESS_SCORE_MIN}`,
      message:
        "Your liveness score is below what we need for creator verification. Please try again later in better lighting, with your face clearly visible and centered.",
    };
  }
  if (detected(result.gender, "male")) {
    return {
      icon: "caution",
      title: "Not eligible to become a creator",
      message:
        "Creator verification on Cheebo is available for female creators only. You cannot become a creator through this flow.",
    };
  }
  if (detected(result.gender, "female")) {
    return {
      icon: "check",
      title: "Verification complete",
      message: "You have been verified as a creator on Cheebo - Kindly restart the app to continue.",
    };
  }
  return {
    icon: "caution",
    title: "Verification complete",
    message:
      "We couldn't confirm creator eligibility from this check. Try again or contact support if you need help.",
  };
}

export function ResultSummaryScreen({ result }: { result: VerifyResult }) {
  const { icon, title, message } = outcome(result);
  const score = Number(result.score);
  const gender = typeof result.gender === "string" ? result.gender.trim() : "";

  return (
    <ResultScreen
      icon={icon}
      title={title}
      message={message}
      details={
        <dl className="space-y-2 rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-left text-sm text-muted shadow-sm sm:px-5 sm:py-4">
          <div className="flex gap-1.5">
            <dt className="font-semibold text-ink">Liveness Score:</dt>
            <dd>{Number.isFinite(score) ? score.toFixed(2) : "—"}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold text-ink">Gender detected:</dt>
            <dd>{gender || "—"}</dd>
          </div>
        </dl>
      }
    >
      <button
        type="button"
        className={primaryButton}
        onClick={() => leaveVerification(APP_EVENTS.VERIFICATION_COMPLETE, result, "/creators")}
      >
        Done
      </button>
    </ResultScreen>
  );
}
