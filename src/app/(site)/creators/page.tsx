import type { Metadata } from "next";
import Link from "next/link";
import { CreatorHeroVisual } from "@/components/creator-visuals";
import { FinalCta, GoodToKnow, Marker, NumberedCards, ShowcaseHero, StepsSection, TickChips } from "@/components/page-sections";
import { PlatformStats } from "@/components/platform-stats";
import { ButtonLink } from "@/components/ui";
import { ChatPreview, LiveStreamPreview, VideoCallPreview } from "@/components/vibe-section";

export const metadata: Metadata = {
  title: "Become a creator",
  description: "Build connections on Cheebo, talk to your audience and earn through eligible interactions.",
};

const cta = { href: "/creators/apply", label: "Apply to become a creator" };

const steps = [
  { title: "Apply", copy: "Share your basic information and creator interests." },
  { title: "Review", copy: "The team checks your application and eligibility." },
  { title: "Get started", copy: "Follow your onboarding instructions." },
] as const;

function HowItWorks() {
  return (
    <StepsSection id="how-it-works" label="How it works" title="Apply. Get reviewed. Start connecting." steps={steps}>
      <div className="flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
        <ButtonLink href="/creators/apply" size="lg" className="w-full sm:w-auto">
          Start creator application
        </ButtonLink>
        <p className="text-[15px] leading-[1.45] text-muted">
          Already applied?{" "}
          <Link href="/creators/verify" className="-my-3 inline-block py-3 font-bold text-purple hover:text-purple-hover">
            Verify your identity
          </Link>
        </p>
      </div>
    </StepsSection>
  );
}

export default function CreatorsPage() {
  return (
    <main>
      <ShowcaseHero
        label="Make your time count"
        title={
          <>
            Good conversations.{" "}
            <span className="text-purple">
              Real earning <Marker>potential.</Marker>
            </span>
          </>
        }
        copy="Build connections on Cheebo, talk to your audience and earn through eligible interactions. Bring your personality. We'll bring the platform."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="#how-it-works" size="lg" tone="ghost">
              How it works
            </ButtonLink>
          </>
        }
        visual={<CreatorHeroVisual />}
      >
        <TickChips items={["Audio and video calls", "Live streams", "Your own community"]} />
      </ShowcaseHero>

      <NumberedCards
        title="Make it yours."
        cards={[
          {
            title: "Connect one-on-one",
            copy: "Earn through eligible audio and video interactions.",
            className: "bg-lavender",
            media: <VideoCallPreview />,
          },
          {
            title: "Build your community",
            copy: "Meet your audience and share your personality.",
            className: "bg-lime",
            media: <ChatPreview />,
          },
          {
            title: "Go live",
            copy: "Bring your community together in real time.",
            className: "bg-pink",
            media: <LiveStreamPreview sizes="(min-width: 48rem) 20rem, calc(100vw - 5.5rem)" />,
          },
        ]}
      />

      <GoodToKnow>No guaranteed earnings. Earnings and eligibility are subject to creator terms.</GoodToKnow>

      <HowItWorks />

      <PlatformStats variant="creators" />
      <FinalCta title="Ready to make it count?" cta={cta} tone="purple" />
    </main>
  );
}
