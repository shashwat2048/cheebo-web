const allowedDestinations = ["/coins", "/creators/verify", "/explore", "/live"];

export function loginDestination(value: string | null) {
  if (!value) return "/coins";
  if (allowedDestinations.includes(value) || /^\/pay(?:\/checkout)?\?pack=\d+$/.test(value)) {
    return value;
  }
  return "/coins";
}

export const pendingLoginKey = "cheebo_pending_login";
