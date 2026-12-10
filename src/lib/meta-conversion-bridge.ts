import type { VerifyResult } from "./biffle/verification";

/**
 * Server only. Reports a female creator verification to the Meta Conversions
 * API bridge, the same payload the Biffle site sends. The bridge credential
 * stays on the server; the bridge holds Meta's real access token.
 */
export async function sendFemaleVerificationConversion({ result, sessionId, userId, deviceId }: {
  result: VerifyResult;
  sessionId: string;
  userId?: string | null;
  deviceId?: string | null;
}) {
  const configured = process.env.META_CONVERSION_BRIDGE_URL?.trim();
  if (!configured) return;
  let url: URL;
  try {
    url = new URL(configured);
  } catch {
    return;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return;
  const token = process.env.META_CONVERSION_BRIDGE_ACCESS_TOKEN?.trim();
  if (token) url.searchParams.set("access_token", token);

  const externalId = userId?.trim() ? Number(userId.trim()) : NaN;
  const customData: Record<string, unknown> = {
    content_name: "Creator Verification",
    content_category: "verification",
    session_id: sessionId,
    passed: result.passed,
    score: result.score,
    gender: result.gender,
    gender_confidence: result.genderConfidence,
    message: result.message,
    platform: "website",
  };
  if (deviceId?.trim()) customData.device_id = deviceId.trim();

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      data: [{
        event_name: "female_verification_complete",
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        // The bridge hashes external_id before calling the Graph API.
        user_data: Number.isFinite(externalId) ? { external_id: externalId } : {},
        custom_data: customData,
      }],
    }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
  });
}
