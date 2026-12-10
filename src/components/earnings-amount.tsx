"use client";

import { useSyncExternalStore } from "react";

const amounts = ["5K", "10K", "15K", "20K"] as const;
const subscribeToNothing = () => () => {};

// Picked once per page load, so it changes on reload but not on re-render.
let picked: string | undefined;
const pick = () => (picked ??= amounts[Math.floor(Math.random() * amounts.length)]);

/** Illustrative earnings figure. The prerendered page shows a dash until the browser picks one. */
export function EarningsAmount() {
  const amount = useSyncExternalStore(subscribeToNothing, pick, () => "—");
  return <>₹ {amount}</>;
}
