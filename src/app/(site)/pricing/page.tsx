import type { Metadata } from "next";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Cheebo coins for eligible calls. See the price before you start.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <Eyebrow>Pricing</Eyebrow>
      <h1 className="mt-4 max-w-2xl text-5xl font-semibold tracking-tight">Pricing for private calls</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        Browsing is free. Eligible private calls use coins, and you’ll see the rate before the call starts.
      </p>
      <div className="mt-8"><ButtonLink href="/coins">View coin packs</ButtonLink></div>
    </main>
  );
}
