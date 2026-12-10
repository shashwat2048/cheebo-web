import { API_HOST } from "@/constants/api";

export type BiffleEnvelope<T> = {
  data: T;
  success?: boolean;
  message?: string;
  error_message?: string;
  error_code?: string;
};

export class BiffleApiError extends Error {
  constructor(message: string, readonly status: number, readonly code: string | null = null) {
    super(message);
    this.name = "BiffleApiError";
  }
}

type RequestOptions = {
  body?: object;
  token?: string | null;
  signal?: AbortSignal;
  keepalive?: boolean;
  /** Defaults to API_HOST ({{HOST}}). */
  host?: string;
};

/** Calls {{HOST}}/api/v1/{path} from the browser, the way the Biffle website does. */
export function biffleRequest(path: string, { body, token, signal, keepalive, host = API_HOST }: RequestOptions = {}) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  return fetch(`${host}/api/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    credentials: "omit",
    signal,
    keepalive,
  });
}

export async function readBiffleResponse(response: Response) {
  return response.json().catch(() => null);
}

/**
 * The message to show for a failed call. The backend answers with
 * error_message/message, or with DRF field errors such as
 * {"phone_number": ["Invalid phone number."]}.
 */
export function biffleErrorMessage(result: unknown, fallback = "Something went wrong. Please try again.") {
  if (!result || typeof result !== "object") return fallback;
  const record = result as Record<string, unknown>;
  for (const key of ["error_message", "message", "detail"]) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  for (const value of Object.values(record)) {
    const first = Array.isArray(value) ? value[0] : undefined;
    if (typeof first === "string" && first.trim()) return first.trim();
  }
  return fallback;
}

export async function biffleApi<T>(path: string, options?: RequestOptions): Promise<T> {
  let response: Response;
  try {
    response = await biffleRequest(path, options);
  } catch (error) {
    if (options?.signal?.aborted) throw error;
    throw new BiffleApiError("Network error. Check your connection and try again.", 0);
  }
  const result = await readBiffleResponse(response);
  if (!response.ok || !result || result.success === false) {
    throw new BiffleApiError(
      biffleErrorMessage(result, response.status >= 500 ? "The service is unavailable. Please try again." : undefined),
      response.status,
      typeof result?.error_code === "string" ? result.error_code : null,
    );
  }
  return result as T;
}
