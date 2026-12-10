import { after, type NextRequest, NextResponse } from "next/server";
import { API_PATHS } from "@/constants/api";
import { requestBiffleResponse } from "@/lib/biffle";
import { postVerifyEvent } from "@/lib/biffle/verification-analytics";
import { sendFemaleVerificationConversion } from "@/lib/meta-conversion-bridge";

/** A conversion is only reported for a verification this recent. */
const freshForMs = 15 * 60 * 1000;

type Status = {
  isVerified?: boolean;
  score?: number | null;
  gender?: string | null;
  genderConfidence?: number | null;
  verifiedAt?: string | null;
};

const text = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value).slice(0, 128) : null;

/**
 * Reports a female creator verification to the Meta Conversions API bridge.
 * The browser asks; the result comes from the backend's own verification
 * status for the caller's token, so a conversion cannot be invented.
 */
export async function POST(request: NextRequest) {
  const accepted = new NextResponse(null, { status: 202, headers: { "Cache-Control": "no-store" } });
  if (!process.env.META_CONVERSION_BRIDGE_URL?.trim()) return accepted;
  if (request.headers.get("Sec-Fetch-Site") === "cross-site") return new NextResponse(null, { status: 403 });
  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return new NextResponse(null, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return new NextResponse(null, { status: 400 });

  after(async () => {
    try {
      const response = await requestBiffleResponse(API_PATHS.verificationStatus, { authorization, service: "verification" });
      if (!response.ok) return;
      const status: Status = (await response.json())?.data ?? {};
      const verifiedAt = Date.parse(status.verifiedAt ?? "");
      if (!status.isVerified || !(Date.now() - verifiedAt < freshForMs)) return;
      const result = {
        passed: true,
        score: Number(status.score),
        gender: status.gender ?? null,
        genderConfidence: Number(status.genderConfidence),
        message: "Verified",
      };
      if (postVerifyEvent(result).eventName !== "female_verification_complete") return;
      await sendFemaleVerificationConversion({
        result,
        sessionId: text(body.sessionId) ?? "",
        userId: text(body.userId),
        deviceId: text(body.deviceId),
      });
    } catch {
      // Best effort: attribution never affects the person verifying.
    }
  });
  return accepted;
}
