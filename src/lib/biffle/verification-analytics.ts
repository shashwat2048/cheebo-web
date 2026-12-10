import type { VerifyResult } from "./verification";

/** Analytics fields the app appends to the verification link, beside `token`. */
export type VerificationAnalyticsContext = {
  userId: string | null;
  userProperties: Record<string, unknown>;
  deviceInfo: Record<string, unknown>;
  appInfo: Record<string, unknown>;
};

/** Creator verification events sent to the events store. */
export const verificationEventNames = [
  "camera_permission_granted",
  "camera_permission_denied",
  "selfie_clicked",
  "verification_failed",
  "female_verification_complete",
  "male_verification_complete",
] as const;

export type VerificationEventName = (typeof verificationEventNames)[number];

export type VerificationEventBody = {
  event_name: VerificationEventName;
  event_timestamp: number;
  event_params: Record<string, unknown>;
  user_properties: Record<string, unknown>;
  device_info: Record<string, unknown>;
  app_info: Record<string, unknown>;
  user_id?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function jsonObjectParam(params: URLSearchParams, key: string) {
  const raw = params.get(key)?.trim();
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return isRecord(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function readVerificationAnalyticsContext(
  params: URLSearchParams,
): VerificationAnalyticsContext {
  return {
    userId: params.get("user_id")?.trim() || null,
    userProperties: jsonObjectParam(params, "user_properties"),
    deviceInfo: jsonObjectParam(params, "device_info"),
    appInfo: jsonObjectParam(params, "app_info"),
  };
}

const webDeviceKey = "cheebo_web_device_id";

function webDeviceId() {
  try {
    const stored = localStorage.getItem(webDeviceKey);
    if (stored) return stored;
    const created = `web-${crypto.randomUUID()}`;
    localStorage.setItem(webDeviceKey, created);
    return created;
  } catch {
    return "web-unknown";
  }
}

/**
 * The events store rejects an event without these fields. The app sends them
 * on the verification link; a person who logged in on the website has none,
 * so their events are labelled as coming from the web instead of being dropped.
 */
function webClientInfo() {
  const deviceId = webDeviceId();
  return {
    device: {
      platform: "web",
      os_version: navigator.platform || "unknown",
      device_model: "browser",
      device_id: deviceId,
      device_name: "browser",
    },
    app: { app_version: "web", app_build: "web", firebase_instance_id: deviceId },
  };
}

export function buildVerificationEventBody(
  context: VerificationAnalyticsContext,
  { eventName, sessionId, extraParams }: {
    eventName: VerificationEventName;
    sessionId: string;
    extraParams?: Record<string, unknown>;
  },
): VerificationEventBody {
  const web = webClientInfo();
  return {
    event_name: eventName,
    event_timestamp: Date.now(),
    // session_id is set last so extra params cannot replace it.
    event_params: { ...extraParams, session_id: sessionId },
    user_properties: context.userProperties,
    device_info: { ...web.device, ...context.deviceInfo },
    app_info: { ...web.app, ...context.appInfo },
    ...(context.userId && { user_id: context.userId }),
  };
}

/** Lowest liveness score that counts; the result screen quotes it. */
export const LIVENESS_SCORE_MIN = 90;

function detectedGender(gender: string | null | undefined) {
  return typeof gender === "string" ? gender.trim().toLowerCase() : "";
}

export function verifyResultParams(result: VerifyResult) {
  return {
    passed: result.passed,
    score: result.score,
    gender: result.gender,
    genderConfidence: result.genderConfidence,
    message: result.message,
  };
}

/**
 * Which event a successful verify response reports:
 * a score below 90 fails as low_liveness_score; otherwise female or male
 * completes, and any other gender value fails as gender_uncertain_or_other.
 */
export function postVerifyEvent(result: VerifyResult): {
  eventName: "female_verification_complete" | "male_verification_complete" | "verification_failed";
  extraParams: Record<string, unknown>;
} {
  const base = verifyResultParams(result);
  const score = Number(result.score);
  if (!Number.isFinite(score) || score < LIVENESS_SCORE_MIN) {
    return { eventName: "verification_failed", extraParams: { ...base, failure_reason: "low_liveness_score" } };
  }
  const gender = detectedGender(result.gender);
  if (gender === "female") return { eventName: "female_verification_complete", extraParams: base };
  if (gender === "male") return { eventName: "male_verification_complete", extraParams: base };
  return { eventName: "verification_failed", extraParams: { ...base, failure_reason: "gender_uncertain_or_other" } };
}
