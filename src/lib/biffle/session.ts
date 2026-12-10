/**
 * The login token, kept where both the browser (for {{HOST}} calls) and
 * server components (explore, live) can read it.
 */
export const authTokenCookie = "cheebo_token";
const thirtyDays = 60 * 60 * 24 * 30;

/** Seconds until the JWT's exp claim, or thirty days when it has none. */
function lifetime(token: string) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    const seconds = Math.floor(Number(payload.exp) - Date.now() / 1000);
    return Number.isFinite(seconds) && seconds > 0 ? seconds : thirtyDays;
  } catch {
    return thirtyDays;
  }
}

export function getAuthToken() {
  if (typeof document === "undefined") return undefined;
  const entry = document.cookie.split("; ").find((part) => part.startsWith(`${authTokenCookie}=`));
  const value = entry && decodeURIComponent(entry.slice(authTokenCookie.length + 1));
  return value || undefined;
}

export function saveAuthToken(token: string) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${authTokenCookie}=${encodeURIComponent(token)}; Path=/; Max-Age=${lifetime(token)}; SameSite=Lax${secure}`;
}

export function clearAuthToken() {
  document.cookie = `${authTokenCookie}=; Path=/; Max-Age=0; SameSite=Lax`;
}
