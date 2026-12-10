import type { Metadata } from "next";
import { FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, pay-as-you-talk pricing. Cheebo coins for eligible calls, and you see the rate before you start.",
};

const cta = { href: "/coins", label: "View coin packs" };

function CoinsPreview() {
  return (
    <div className="rounded-[30px] bg-lavender p-6" aria-hidden="true">
      <div className="flex min-h-[260px] flex-col rounded-3xl bg-white p-6 lg:min-h-[390px]">
        <p className="text-xs leading-[1.45] font-bold text-purple lg:text-sm">CHEEBO COINS</p>
        <p className="mt-5 text-[34px] leading-[1.15] font-extrabold tracking-[-0.03em] lg:text-[44px]">
          Your conversations.
          <span className="block text-purple">Your choice.</span>
        </p>
        <p className="mt-auto pt-8 text-[15px] leading-[1.45] text-muted">
          Choose a coin pack. See the total before paying.
        </p>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <main>
      <SplitHero
        label="Pay as you talk"
        title="Simple, pay-as-you-talk pricing."
        copy="Choose how you connect and see applicable coin rates in the app before starting."
        cta={cta}
        preview={<CoinsPreview />}
      />

      <NumberedCards
        title="Choose how you connect."
        cards={[
          { title: "Chat", copy: "Any coin rate is shown in the app before you start.", className: "bg-lavender" },
          { title: "Audio call", copy: "Coins per minute · see the rate in the app before you start.", className: "bg-pink" },
          { title: "Video call", copy: "Coins per minute · see the rate in the app before you start.", className: "bg-lime" },
        ]}
      />

      <GoodToKnow>
        Browsing is free. Eligible private calls use coins, and you&apos;ll see the rate before
        the call starts.
      </GoodToKnow>
      <FinalCta title="Ready for your next hello?" cta={cta} tone="purple" />
    </main>
  );
}
