import type { Metadata } from "next";
import Link from "next/link";
import { CreatorHeroVisual } from "@/components/creator-visuals";
import { FinalCta, GoodToKnow, Marker, NumberedCards, ShowcaseHero, TickChips } from "@/components/page-sections";
import { PlatformStats } from "@/components/platform-stats";
import { ButtonLink, Pill } from "@/components/ui";
import { ChatPreview, LiveStreamPreview, VideoCallPreview } from "@/components/vibe-section";

export const metadata: Metadata = {
  title: "Become a creator",
  description: "Build connections on Cheebo, talk to your audience and earn through eligible interactions.",
};

const cta = { href: "/creators/apply", label: "Apply to become a creator" };

const steps = [
  { title: "Apply", copy: "Share your basic information and creator interests.", dot: "bg-lavender" },
  { title: "Review", copy: "The team checks your application and eligibility.", dot: "bg-lime" },
  { title: "Get started", copy: "Follow your onboarding instructions.", dot: "bg-pink" },
] as const;

/** The three steps: a stack of cards on phones, a row joined by a rail from md up. */
function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-7 px-5 py-12 lg:gap-10 lg:py-20">
        <Pill>How it works</Pill>
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[46px]">
          Apply. Get reviewed. Start connecting.
        </h2>
        <ol className="grid w-full gap-4 md:grid-cols-3 md:gap-5">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-3xl bg-white p-5 md:flex-col md:gap-5 md:p-6">
              <div className="flex items-center gap-3 max-md:items-start">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full text-base font-extrabold ${step.dot}`}>
                  {i + 1}
                </span>
                {/* The rail to the next step, where the steps sit in a row. */}
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="hidden h-0.5 flex-1 rounded-full bg-lavender md:block" />
                )}
              </div>
              <div className="flex flex-col gap-2 pb-1">
                <h3 className="text-2xl leading-[1.1] font-extrabold">{step.title}</h3>
                <p className="text-base leading-[1.45] text-muted">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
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
      </div>
    </section>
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
