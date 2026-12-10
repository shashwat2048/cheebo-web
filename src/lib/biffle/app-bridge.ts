// Messages for the mobile app that hosts the verification page in a WebView.
export const APP_EVENTS = {
  VERIFICATION_COMPLETE: "VERIFICATION_COMPLETE",
  VERIFICATION_FAILED: "VERIFICATION_FAILED",
  ALREADY_VERIFIED: "ALREADY_VERIFIED",
  INELIGIBLE: "INELIGIBLE",
  CLOSE: "CLOSE",
} as const;

export type AppEvent = (typeof APP_EVENTS)[keyof typeof APP_EVENTS];

type AppWindow = Window & { ReactNativeWebView?: { postMessage(message: string): void } };

/** Returns false in a normal browser, where there is no app to receive it. */
export function postToApp(type: AppEvent, payload: object = {}) {
  const bridge = (window as AppWindow).ReactNativeWebView;
  bridge?.postMessage(JSON.stringify({ type, payload }));
  return Boolean(bridge);
}

/** Tells the app the user is done; in a browser there is no app, so go to `fallback`. */
export function leaveVerification(type: AppEvent, payload: object | undefined, fallback: string) {
  if (!postToApp(type, payload)) window.location.assign(fallback);
}
