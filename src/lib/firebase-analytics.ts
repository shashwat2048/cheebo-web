import type { Analytics } from "firebase/analytics";
import type { VerifyResult } from "./biffle/verification";

const appName = "cheebo-analytics";

// Read each variable by name so Next.js inlines it into the client bundle.
function firebaseConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim();
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim();
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim();
  const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim();
  if (!apiKey || !appId || !projectId || !measurementId) return null;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || `${projectId}.firebaseapp.com`;
  return { apiKey, appId, projectId, measurementId, authDomain };
}

/** Drop the query and hash so the verification token never reaches Google. */
function withoutQuery(href: string) {
  try {
    const url = new URL(href);
    return `${url.origin}${url.pathname}`;
  } catch {
    return undefined;
  }
}

let ready: Promise<Analytics | null> | undefined;

function loadAnalytics() {
  if (ready) return ready;
  const config = firebaseConfig();
  if (!config) return (ready = Promise.resolve(null));

  ready = (async () => {
    const { getApps, initializeApp } = await import("firebase/app");
    const { getAnalytics, initializeAnalytics, isSupported } = await import("firebase/analytics");
    if (!(await isSupported())) return null;
    const app = getApps().find((existing) => existing.name === appName) ?? initializeApp(config, appName);
    const pageLocation = withoutQuery(window.location.href);
    const pageReferrer = document.referrer ? withoutQuery(document.referrer) : undefined;
    try {
      return initializeAnalytics(app, {
        config: {
          send_page_view: false,
          ...(pageLocation && { page_location: pageLocation }),
          ...(pageReferrer && { page_referrer: pageReferrer }),
          ...(process.env.NODE_ENV === "development" && { debug_mode: true }),
        },
      });
    } catch (error) {
      if ((error as { code?: string })?.code === "analytics/already-initialized") return getAnalytics(app);
      throw error;
    }
  })().catch(() => null);
  return ready;
}

/** Fire and forget. Does nothing when the Firebase web config is not set. */
export function logFemaleVerification(result: VerifyResult, sessionId: string, userId: string | null) {
  void loadAnalytics().then(async (analytics) => {
    if (!analytics) return;
    const { logEvent, setUserId } = await import("firebase/analytics");
    if (userId) setUserId(analytics, userId);
    // GA4 reserves a numeric session_id, so the liveness session uses another name.
    const params: Record<string, string | number> = { verification_session_id: sessionId, platform: "website" };
    const pageLocation = withoutQuery(window.location.href);
    if (pageLocation) params.page_location = pageLocation;
    if (Number.isFinite(result.score)) params.score = result.score;
    const gender = result.gender?.trim();
    if (gender) params.gender = gender;
    logEvent(analytics, "female_verification_complete", params);
  }).catch(() => {});
}
