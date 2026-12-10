import type { Metadata } from "next";
import { Suspense } from "react";
import { getBiffleToken } from "@/lib/biffle";
import { signOut } from "@/lib/session-actions";
import { CoinCatalog } from "@/components/coins/coin-catalog";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Coins",
  description: "Cheebo coins are the balance for eligible conversations.",
};

async function SignOut() {
  if (!await getBiffleToken()) return null;
  return (
    <form action={signOut} className="mt-6">
      <button type="submit" className="text-sm font-semibold text-purple">Log out</button>
    </form>
  );
}

export default function CoinsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <Eyebrow>Coins</Eyebrow>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">Cheebo coins</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        Coins are how eligible private time is paid for. Your balance stays on
        the account. It is not cash, and it does not move to another person.
      </p>
      <CoinCatalog webCheckoutEnabled={process.env.BIFFLE_PAYU_ENABLED === "true"} />
      <Suspense><SignOut /></Suspense>
    </main>
  );
}
