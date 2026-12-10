import type { Metadata } from "next";
import { ChatIcon, PhoneIcon, VideoIcon } from "@/components/icons";
import {
  FinalCta,
  GoodToKnow,
  Marker,
  NumberedCards,
  ShowcaseHero,
  StepsSection,
  TickChips,
} from "@/components/page-sections";
import { CoinsHeroVisual } from "@/components/page-visuals";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing and coins",
  description: "Simple, pay-as-you-talk pricing. Cheebo coins for eligible calls, and you see the rate before you start.",
};

const cta = { href: "/coins", label: "View coin packs" };

export default function PricingPage() {
  return (
    <main>
      <ShowcaseHero
        label="Pay as you talk"
        title={
          <>
            Simple, <span className="text-purple">pay-as-you-talk</span> <Marker>pricing.</Marker>
          </>
        }
        copy="Choose how you connect and see applicable coin rates in the app before starting."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="#how-coins-work" size="lg" tone="ghost">
              How coins work
            </ButtonLink>
          </>
        }
        visual={<CoinsHeroVisual />}
      >
        <TickChips items={["Browsing is free", "Rate shown before you start", "Total shown before you pay"]} />
      </ShowcaseHero>

      <NumberedCards
        title="Choose how you connect."
        cards={[
          {
            title: "Chat",
            copy: "Any coin rate is shown in the app before you start.",
            className: "bg-lavender",
            icon: <ChatIcon />,
          },
          {
            title: "Audio call",
            copy: "Coins per minute · see the rate in the app before you start.",
            className: "bg-pink",
            icon: <PhoneIcon />,
          },
          {
            title: "Video call",
            copy: "Coins per minute · see the rate in the app before you start.",
            className: "bg-lime",
            icon: <VideoIcon />,
          },
        ]}
      />

      <StepsSection
        id="how-coins-work"
        label="How coins work"
        title="Pick a pack. Check the rate. Start talking."
        steps={[
          { title: "Choose a coin pack", copy: "See the total before paying." },
          { title: "Check the rate", copy: "The coin rate is shown in the app before you start." },
          { title: "Start talking", copy: "Eligible private calls use coins. Browsing is free." },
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
