import { NextRequest, NextResponse } from "next/server";
import { cookieOptions, requestBiffleResponse, sessionCookie } from "@/lib/biffle";

const endpoints = {
  agencies: { path: "creator_center/application/get-agencies", method: "GET" },
  languages: { path: "creator_center/application/get-languages", method: "GET" },
  apply: { path: "creator_center/application/create/", method: "POST" },
  "request-code": { path: "auth/login/otp/request/", method: "POST" },
  login: { path: "auth/login/", method: "POST" },
  "verification-session": { path: "creator_center/verification/session/", method: "POST", auth: "verification" },
  "verification-stream": { path: "creator_center/verification/stream-credentials/", method: "POST", auth: "verification" },
  "verification-result": { path: "creator_center/verification/verify/", method: "POST", auth: "verification" },
  "verification-status": { path: "creator_center/verification/status/", method: "GET", auth: "verification" },
  "coin-packs": { path: "creator_center/details/get-coin-pack-details/", method: "GET", auth: "session" },
  wallet: { path: "user_center/details/get-wallet-balance/", method: "GET", auth: "session" },
  "purchase-coins": { path: "user_center/actions/purchase-coins/", method: "POST", auth: "session" },
  "payment-result": { path: "monetization/payu/verify/", method: "POST", auth: "session" },
} as const;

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
  const endpoint = endpoints[operation as keyof typeof endpoints];
  if (request.method !== endpoint.method) {
    return new NextResponse(null, { status: 405, headers: { ...noStore, Allow: endpoint.method } });
  }

  const auth = "auth" in endpoint ? endpoint.auth : undefined;
  const session = request.cookies.get(sessionCookie)?.value;
  const suppliedToken = auth === "verification" ? request.headers.get("Authorization") : null;
  const authorization = suppliedToken || (auth && session ? `Bearer ${session}` : null);
  if (auth && !authorization) return respond({ message: "Log in to continue." }, 401);

  let body: string | undefined;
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
    body = JSON.stringify(submitted);
  }

  try {
    const upstream = await requestBiffleResponse(endpoint.path, {
      authorization,
      body,
      verification: auth === "verification",
    });
    const payload = await upstream.json().catch(() => null);
    if (upstream.status === 204) return respond({ success: true }, 200);
    if (!payload) return respond({ message: "The service is unavailable. Please try again." }, 502);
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

export const GET = forward;
export const POST = forward;
