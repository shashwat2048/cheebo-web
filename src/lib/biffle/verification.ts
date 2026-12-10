import { API_PATHS, EVENTS_API_HOST, VERIFICATION_API_HOST } from "@/constants/api";
import { BiffleApiError, biffleRequest, readBiffleResponse } from "./client";
import { getAuthToken } from "./session";
import { parseVerifyResponse } from "./verification-errors";
import {
  buildVerificationEventBody,
  type VerificationAnalyticsContext,
  type VerificationEventName,
} from "./verification-analytics";

export type VerifyResult = {
  passed: boolean;
  score: number;
  gender: string | null;
  genderConfidence: number;
  message: string;
};

/** The token from the app's verification link, else the signed-in user's. */
function verificationToken(token?: string) {
  const resolved = token || getAuthToken();
  if (!resolved) throw new BiffleApiError("Log in to continue.", 401);
  return resolved;
}

function verificationRequest(path: string, token: string | undefined, body?: object, signal?: AbortSignal) {
  return biffleRequest(path, { body, token: verificationToken(token), signal, host: VERIFICATION_API_HOST });
}

export async function createVerificationSession(token?: string, signal?: AbortSignal) {
  const response = await verificationRequest(API_PATHS.verificationSession, token, {}, signal);
  const result = await readBiffleResponse(response);
  const message = result?.error_message ?? result?.message ?? result?.success_message;
  if (typeof message === "string" && message.includes("Males cannot")) {
    return { kind: "ineligible" } as const;
  }
  if (!response.ok || result?.success === false) {
    throw new BiffleApiError(message || "Could not start verification.", response.status);
  }
  if (result?.data?.alreadyVerified === true) return { kind: "verified" } as const;
  const sessionId = result?.data?.sessionId;
  if (typeof sessionId !== "string" || !sessionId) {
    throw new Error("Verification is unavailable. Please try again.");
  }
  return { kind: "session", sessionId } as const;
}

export async function fetchRekognitionStreamCredentials(token: string | undefined, sessionId: string) {
  const response = await verificationRequest(API_PATHS.verificationStreamCredentials, token, { sessionId });
  const result = await readBiffleResponse(response);
  if (!response.ok || result?.success === false) {
    throw new Error(result?.error_message || "Could not connect to the verification service.");
  }
  const raw = result?.data ?? result;
  const accessKeyId = raw?.accessKeyId ?? raw?.access_key_id;
  const secretAccessKey = raw?.secretAccessKey ?? raw?.secret_access_key;
  const sessionToken = raw?.sessionToken ?? raw?.session_token;
  if (![accessKeyId, secretAccessKey, sessionToken].every((value) => typeof value === "string" && value)) {
    throw new Error("The verification service did not return camera credentials.");
  }
  const expiry = raw.expiration ?? raw.expires_at ?? raw.Expiration;
  const expiration = typeof expiry === "number" ? new Date(expiry * 1000) :
    typeof expiry === "string" ? new Date(expiry) : undefined;
  return {
    accessKeyId: accessKeyId as string,
    secretAccessKey: secretAccessKey as string,
    sessionToken: sessionToken as string,
    expiration: expiration && Number.isFinite(expiration.getTime()) ? expiration : undefined,
  };
}

export async function verifyLiveness(sessionId: string, token?: string) {
  const response = await verificationRequest(API_PATHS.verificationVerify, token, { sessionId });
  return parseVerifyResponse(response.status, await readBiffleResponse(response));
}

/**
 * Asks this site's server to report a female verification to the Meta
 * Conversions API bridge. The server confirms it against the verification
 * status before sending, and keeps the bridge credential private.
 */
export function reportFemaleVerification(token: string | undefined, sessionId: string, context: VerificationAnalyticsContext) {
  const resolved = token || getAuthToken();
  if (!resolved) return;
  const deviceId = context.deviceInfo.device_id;
  void fetch("/api/meta-conversion", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${resolved}` },
    body: JSON.stringify({ sessionId, userId: context.userId, deviceId: deviceId == null ? null : String(deviceId) }),
    keepalive: true,
  }).catch(() => {});
}

/** Fire and forget: analytics never interrupts verification. */
export function sendVerificationEvent(
  token: string | undefined,
  context: VerificationAnalyticsContext,
  event: { eventName: VerificationEventName; sessionId: string; extraParams?: Record<string, unknown> },
) {
  try {
    const resolved = token || getAuthToken();
    if (!resolved) return;
    void biffleRequest(API_PATHS.storeEvent, {
      body: buildVerificationEventBody(context, event),
      token: resolved,
      host: EVENTS_API_HOST,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics is best effort.
  }
}
