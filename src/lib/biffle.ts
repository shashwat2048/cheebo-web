import { cookies } from "next/headers";
import { BIFFLE_API_BASE_URL, BIFFLE_EVENTS_BASE_URL } from "@/constants/api";

export const sessionCookie = "cheebo_session";
export const cookieOptions = {
  path: "/",
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
} as const;

export async function getBiffleToken() {
  return (await cookies()).get(sessionCookie)?.value;
}

export class BiffleError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export type BiffleService = "api" | "verification" | "events";

function serviceOrigin(service: BiffleService) {
  const api = process.env.BIFFLE_API_URL?.trim() || BIFFLE_API_BASE_URL;
  if (service === "verification") return process.env.BIFFLE_VERIFICATION_API_URL?.trim() || api;
  if (service === "events") return process.env.BIFFLE_EVENTS_API_URL?.trim() || BIFFLE_EVENTS_BASE_URL;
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
  const origin = serviceOrigin(service);
  return fetch(new URL(`/api/v1/${path}`, origin), {
    method: body ? "POST" : "GET",
    headers: {
      Accept: "application/json",
      ...(body && { "Content-Type": "application/json" }),
      ...(authorization && { Authorization: authorization }),
    },
    body,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8_000),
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
