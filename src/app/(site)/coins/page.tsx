import type { Metadata } from "next";
import { Suspense } from "react";
import { getBiffleToken } from "@/lib/biffle";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { CoinCatalog } from "@/components/coins/coin-catalog";
import { Pill } from "@/components/ui";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Coins",
  description: "Cheebo coins are the balance for eligible conversations.",
};

async function SignOut() {
  if (!await getBiffleToken()) return null;
  return <SignOutButton />;
}

export default function CoinsPage() {
  const webCheckoutEnabled = process.env.BIFFLE_PAYU_ENABLED === "true";

  return (
    <main className="mx-auto max-w-6xl px-5 py-5 lg:py-16">
      <Pill>{webCheckoutEnabled ? "Step 01 / 03" : "Coins"}</Pill>
      <h1 className="mt-5 text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">{webCheckoutEnabled ? "Choose a coin pack." : "Cheebo coins"}</h1>
      <p className="mt-5 max-w-xl text-base leading-[1.45] text-muted lg:text-lg lg:leading-[1.45]">
        Coins are how eligible private time is paid for. Your balance stays on
        the account. It is not cash, and it does not move to another person.
      </p>
      <CoinCatalog webCheckoutEnabled={webCheckoutEnabled} />
      <Suspense><SignOut /></Suspense>
    </main>
  );
}
