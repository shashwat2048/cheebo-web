/** Production Biffle backend ({{HOST}}). Used whenever no API URL env var is set. */
export const BIFFLE_API_BASE_URL = "https://prod.biffle.ai";

/** Biffle analytics events service. Used whenever no events URL env var is set. */
export const BIFFLE_EVENTS_BASE_URL = "https://events.biffle.ai";

function origin(value: string | undefined, fallback: string) {
  return (value?.trim() || fallback).replace(/\/+$/, "");
}

/**
 * Hosts the browser calls directly, as on biffle.ai. Each NEXT_PUBLIC_ variable
 * is read by name so Next.js can inline it into the client bundle.
 */
export const API_HOST = origin(process.env.NEXT_PUBLIC_BIFFLE_API_URL, BIFFLE_API_BASE_URL);
export const VERIFICATION_API_HOST = origin(process.env.NEXT_PUBLIC_BIFFLE_VERIFICATION_API_URL, API_HOST);
export const EVENTS_API_HOST = origin(process.env.NEXT_PUBLIC_BIFFLE_EVENTS_API_URL, BIFFLE_EVENTS_BASE_URL);

/** Paths under {{HOST}}/api/v1/, exactly as the Biffle website calls them. */
export const API_PATHS = {
  requestOtp: "auth/login/otp/request/",
  login: "auth/login/",
  userDetails: "user_center/details/get-user-details/",
  walletBalance: "user_center/details/get-wallet-balance/",
  coinPacks: "creator_center/details/get-coin-pack-details/",
  purchaseCoins: "user_center/actions/purchase-coins/",
  payuVerify: "monetization/payu/verify/",
  agencies: "creator_center/application/get-agencies",
  languages: "creator_center/application/get-languages",
  createApplication: "creator_center/application/create/",
  verificationSession: "creator_center/verification/session/",
  verificationStreamCredentials: "creator_center/verification/stream-credentials/",
  verificationVerify: "creator_center/verification/verify/",
  verificationStatus: "creator_center/verification/status/",
  storeEvent: "user_center/events/store/",
} as const;
