import { cookies } from "next/headers";
import { BIFFLE_API_BASE_URL } from "@/constants/api";
import { authTokenCookie } from "@/lib/biffle/session";

/**
 * Server-side calls to {{HOST}}: server-rendered pages (explore, live,
 * fbredirect, platform stats) and the Meta conversion check. Everything a
 * visitor does — login, coins, creator applications, verification — is
 * called from the browser, as on biffle.ai, so the backend sees the
 * visitor's own IP address.
 */

/** Cookie the earlier server proxy used; cleared on sign-out. */
export const legacySessionCookie = "cheebo_session";

export async function getBiffleToken() {
  return (await cookies()).get(authTokenCookie)?.value || undefined;
}

export class BiffleError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export type BiffleService = "api" | "verification";

function serviceOrigin(service: BiffleService) {
  const api = process.env.BIFFLE_API_URL?.trim() || process.env.NEXT_PUBLIC_BIFFLE_API_URL?.trim() || BIFFLE_API_BASE_URL;
  if (service === "verification") {
    return process.env.BIFFLE_VERIFICATION_API_URL?.trim() ||
      process.env.NEXT_PUBLIC_BIFFLE_VERIFICATION_API_URL?.trim() || api;
  }
  return api;
}

export function requestBiffleResponse(
  path: string,
  { authorization, body, service = "api" }: {
    authorization?: string | null;
    body?: string;
    service?: BiffleService;
  } = {},
) {
  return fetch(new URL(`/api/v1/${path}`, serviceOrigin(service)), {
    method: body ? "POST" : "GET",
    headers: {
      Accept: "application/json",
      ...(body && { "Content-Type": "application/json" }),
      ...(authorization && { Authorization: authorization }),
    },
    body,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  });
}

export async function biffleRequest<T>(
  path: string,
  { token, body }: { token?: string; body?: object } = {},
): Promise<T> {
  const response = await requestBiffleResponse(path, {
    authorization: token ? `Bearer ${token}` : undefined,
    body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data || data.success === false) {
    const message = response.status < 500 && typeof data?.message === "string"
      ? data.message
      : "";
    throw new BiffleError(response.status, message);
  }
  return data as T;
}
