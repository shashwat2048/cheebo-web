export type BiffleEnvelope<T> = {
  data: T;
  success?: boolean;
  message?: string;
  error_message?: string;
  error_code?: string;
};

export class BiffleApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = "BiffleApiError";
  }
}

export async function readBiffleResponse(response: Response) {
  return response.json().catch(() => null);
}

export function biffleRequest(
  operation: string,
  { body, token, signal, keepalive }: {
    body?: object;
    token?: string;
    signal?: AbortSignal;
    keepalive?: boolean;
  } = {},
) {
  const headers = new Headers();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (body) headers.set("Content-Type", "application/json");
  return fetch(`/api/biffle/${operation}`, {
    method: body ? "POST" : "GET",
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal,
    keepalive,
  });
}

export async function biffleApi<T>(
  operation: string,
  options?: Parameters<typeof biffleRequest>[1],
): Promise<T> {
  const response = await biffleRequest(operation, options);
  const result = await readBiffleResponse(response);
  if (!response.ok || !result || result.success === false) {
    throw new BiffleApiError(
      result?.error_message || result?.message || "The service is unavailable. Please try again.",
      response.status,
    );
  }
  return result;
}
