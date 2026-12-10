import { cookies } from "next/headers";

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

export function requestBiffleResponse(
  path: string,
  { authorization, body, verification }: {
    authorization?: string | null;
    body?: string;
    verification?: boolean;
  } = {},
) {
  const defaultOrigin = process.env.BIFFLE_API_URL || "https://prod.biffle.ai";
  const origin = verification
    ? process.env.BIFFLE_VERIFICATION_API_URL || defaultOrigin
    : defaultOrigin;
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
