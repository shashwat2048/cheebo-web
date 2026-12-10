import type { Metadata } from "next";
import { FlagIcon, LockIcon, ShieldIcon } from "@/components/icons";
import { FinalCta, GoodToKnow, Marker, NumberedCards, ShowcaseHero } from "@/components/page-sections";
import { SafetyHeroVisual } from "@/components/page-visuals";
import { ButtonLink } from "@/components/ui";
import { SafetyPolicy } from "@/components/safety-policy";
import { policies } from "@/constants/policies";

export const metadata: Metadata = {
  title: "Safety and privacy",
  description: "Cheebo is designed with privacy in mind. In-call screenshots and screen recording are restricted on supported devices.",
};

const cta = { href: "/legal/guidelines", label: "Read community guidelines" };

export default function SafetyPage() {
  const policy = policies.safety;

  return (
    <main>
      <ShowcaseHero
        label="Privacy comes first"
        title={
          <>
            Good vibes need{" "}
            <span className="text-purple">
              safe <Marker>spaces.</Marker>
            </span>
          </>
        }
        copy="Cheebo is designed with privacy in mind. In-call screenshots and screen recording are restricted on supported devices."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="#safety-policy" size="lg" tone="ghost">
              Read the safety policy
            </ButtonLink>
          </>
        }
        visual={
          <SafetyHeroVisual
            points={["In-call screen capture restrictions", "Choose when to connect", "Report unwanted behaviour"]}
          />
        }
      />

      <NumberedCards
        title="Your comfort comes first."
        cards={[
          {
            title: "Screen capture restrictions",
            copy: "Supported devices restrict in-call screenshots and screen recording.",
            className: "bg-lavender",
            icon: <LockIcon />,
          },
          {
            title: "Respect boundaries",
            copy: "Never share personal information you aren't comfortable sharing.",
            className: "bg-lime",
            icon: <ShieldIcon />,
          },
          {
            title: "Speak up",
            copy: "Use available reporting and blocking tools to flag unwanted behaviour.",
            className: "bg-pink",
            icon: <FlagIcon />,
          },
        ]}
      />

      <GoodToKnow>Capture restrictions cannot prevent recording with an external device.</GoodToKnow>

      <section aria-labelledby="safety-policy" className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 lg:py-20">
          <div className="max-w-[900px]">
            <h2
              id="safety-policy"
              className="scroll-mt-28 text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[46px]"
            >
              {policy.title}
            </h2>
            <p className="mt-4 text-base leading-[1.45] text-muted lg:text-xl lg:leading-[1.45]">{policy.lede}</p>
            <p className="mt-2 text-sm text-muted lg:text-base">Last updated {policy.lastUpdated}</p>
          </div>
          <div className="mt-8 lg:mt-10">
            <SafetyPolicy policy={policy} />
          </div>
        </div>
      </section>

      <FinalCta cta={cta} />
    </main>
  );
}
