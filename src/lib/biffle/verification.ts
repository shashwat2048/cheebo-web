import { BiffleApiError, biffleRequest, readBiffleResponse } from "./client";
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

export async function createVerificationSession(token?: string, signal?: AbortSignal) {
  const response = await biffleRequest("verification-session", { body: {}, token, signal });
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
  const response = await biffleRequest("verification-stream", { body: { sessionId }, token });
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

export async function verifyLiveness(
  sessionId: string,
  token?: string,
  context?: VerificationAnalyticsContext,
) {
  const deviceId = context?.deviceInfo.device_id;
  const analytics = context && { userId: context.userId, deviceId: deviceId == null ? null : String(deviceId) };
  const response = await biffleRequest("verification-result", { body: { sessionId, analytics }, token });
  return parseVerifyResponse(response.status, await readBiffleResponse(response));
}

/** Fire and forget: analytics never interrupts verification. */
export function sendVerificationEvent(
  token: string | undefined,
  context: VerificationAnalyticsContext,
  event: { eventName: VerificationEventName; sessionId: string; extraParams?: Record<string, unknown> },
) {
  try {
    void biffleRequest("verification-event", {
      body: buildVerificationEventBody(context, event),
      token,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics is best effort.
  }
}
