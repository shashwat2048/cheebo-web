import { after, NextRequest, NextResponse } from "next/server";
import { type BiffleService, cookieOptions, requestBiffleResponse, sessionCookie } from "@/lib/biffle";
import { parseVerifyResponse } from "@/lib/biffle/verification-errors";
import { postVerifyEvent, verificationEventNames } from "@/lib/biffle/verification-analytics";
import { sendFemaleVerificationConversion } from "@/lib/meta-conversion-bridge";

type Endpoint = {
  path: string;
  method: "GET" | "POST";
  auth?: "session" | "verification";
  service?: BiffleService;
};

const endpoints: Record<string, Endpoint> = {
  agencies: { path: "creator_center/application/get-agencies", method: "GET" },
  languages: { path: "creator_center/application/get-languages", method: "GET" },
  apply: { path: "creator_center/application/create/", method: "POST" },
  "request-code": { path: "auth/login/otp/request/", method: "POST" },
  login: { path: "auth/login/", method: "POST" },
  "verification-session": { path: "creator_center/verification/session/", method: "POST", auth: "verification" },
  "verification-stream": { path: "creator_center/verification/stream-credentials/", method: "POST", auth: "verification" },
  "verification-result": { path: "creator_center/verification/verify/", method: "POST", auth: "verification" },
  "verification-status": { path: "creator_center/verification/status/", method: "GET", auth: "verification" },
  "verification-event": { path: "user_center/events/store/", method: "POST", auth: "verification", service: "events" },
  "user-details": { path: "user_center/details/get-user-details/", method: "GET", auth: "session" },
  "coin-packs": { path: "creator_center/details/get-coin-pack-details/", method: "GET", auth: "session" },
  wallet: { path: "user_center/details/get-wallet-balance/", method: "GET", auth: "session" },
  "purchase-coins": { path: "user_center/actions/purchase-coins/", method: "POST", auth: "session" },
  "payment-result": { path: "monetization/payu/verify/", method: "POST", auth: "session" },
};

const noStore = { "Cache-Control": "private, no-store" };

function respond(payload: unknown, status: number) {
  return NextResponse.json(payload, { status, headers: noStore });
}

async function forward(request: NextRequest, context: RouteContext<"/api/biffle/[operation]">) {
  const { operation } = await context.params;
  if (!Object.hasOwn(endpoints, operation)) return respond({ message: "Not found." }, 404);

  if ((operation === "purchase-coins" || operation === "payment-result") &&
      process.env.BIFFLE_PAYU_ENABLED !== "true") {
    return respond({ message: "Web checkout is unavailable. You can buy coins in the app." }, 503);
  }
  const endpoint = endpoints[operation];
  if (request.method !== endpoint.method) {
    return new NextResponse(null, { status: 405, headers: { ...noStore, Allow: endpoint.method } });
  }

  const { auth } = endpoint;
  const session = request.cookies.get(sessionCookie)?.value;
  const suppliedToken = auth === "verification" ? request.headers.get("Authorization") : null;
  const authorization = suppliedToken || (auth && session ? `Bearer ${session}` : null);
  if (auth && !authorization) return respond({ message: "Log in to continue." }, 401);

  let body: string | undefined;
  let analytics: Record<string, unknown> | undefined;
  if (endpoint.method === "POST") {
    if (request.headers.get("Sec-Fetch-Site") === "cross-site") {
      return respond({ message: "This request must come from Cheebo." }, 403);
    }
    if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
      return respond({ message: "A JSON request is required." }, 415);
    }
    const submitted = await request.json().catch(() => null);
    if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
      return respond({ message: "Invalid request." }, 400);
    }
    if (operation === "verification-event" &&
        !verificationEventNames.includes(submitted.event_name)) {
      return respond({ message: "Unknown event." }, 400);
    }
    if (operation === "verification-result") {
      // Used here for the conversion report; the backend only receives the session.
      const { analytics: context, ...rest } = submitted;
      if (context && typeof context === "object" && !Array.isArray(context)) analytics = context;
      body = JSON.stringify(rest);
    } else {
      body = JSON.stringify(submitted);
    }
  }

  try {
    const upstream = await requestBiffleResponse(endpoint.path, {
      authorization,
      body,
      service: endpoint.service ?? (auth === "verification" ? "verification" : "api"),
    });
    const payload = await upstream.json().catch(() => null);
    if (upstream.status === 204) return respond({ success: true }, 200);
    if (!payload) return respond({ message: "The service is unavailable. Please try again." }, 502);
    if (operation === "verification-result") reportConversion(upstream.status, payload, body, analytics);
    if (operation === "apply" && upstream.ok && payload.success === true) {
      const response = respond({ success: true }, upstream.status);
      response.cookies.set("cheebo_application_received", "1", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/creators/status",
        maxAge: 600,
      });
      return response;
    }
    if (operation !== "login" || !upstream.ok || payload.success === false) {
      return respond(payload, upstream.status);
    }

    const token = payload.token ?? payload.data?.token;
    if (typeof token !== "string" || !token) {
      return respond({ message: "The service did not return a login session." }, 502);
    }
    const response = respond({ success: true }, 200);
    response.cookies.set(sessionCookie, token, cookieOptions);
    return response;
  } catch {
    return respond({ message: "Could not reach the service. Please try again." }, 502);
  }
}

/** After a female verification passes the score bar, report it to the Meta bridge. */
function reportConversion(
  status: number,
  payload: unknown,
  body: string | undefined,
  analytics: Record<string, unknown> | undefined,
) {
  let result;
  try {
    result = parseVerifyResponse(status, payload);
  } catch {
    return;
  }
  if (postVerifyEvent(result).eventName !== "female_verification_complete") return;
  const sessionId = String(JSON.parse(body ?? "{}").sessionId ?? "");
  const text = (value: unknown) => typeof value === "string" || typeof value === "number" ? String(value) : null;
  after(() => sendFemaleVerificationConversion({
    result,
    sessionId,
    userId: text(analytics?.userId),
    deviceId: text(analytics?.deviceId),
  }).catch(() => {}));
}

export const GET = forward;
export const POST = forward;
