import type { Metadata } from "next";
import { AppPreview, AppPreviewCheck, FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";
import { PolicySections } from "@/components/policy-document";
import { policies } from "@/constants/policies";

export const metadata: Metadata = {
  title: "Safety",
  description: "Cheebo is designed with privacy in mind. In-call screenshots and screen recording are restricted on supported Android devices.",
};

const cta = { href: "/legal/guidelines", label: "Read community guidelines" };

export default function SafetyPage() {
  const policy = policies.safety;

  return (
    <main>
      <SplitHero
        label="Privacy comes first"
        title={<>Good vibes need <span className="text-purple">safe spaces.</span></>}
        copy="Cheebo is designed with privacy in mind. In-call screenshots and screen recording are restricted on supported Android devices."
        cta={cta}
        preview={
          <AppPreview subtitle="Privacy controls">
            <AppPreviewCheck>In-call screen capture restrictions</AppPreviewCheck>
            <AppPreviewCheck>Choose when to connect</AppPreviewCheck>
            <AppPreviewCheck>Report unwanted behaviour</AppPreviewCheck>
          </AppPreview>
        }
      />

      <NumberedCards
        title="Your comfort comes first."
        cards={[
          {
            title: "Screen capture restrictions",
            copy: "Supported Android devices restrict in-call screenshots and screen recording.",
            className: "bg-lavender",
          },
          {
            title: "Respect boundaries",
            copy: "Never share personal information you aren't comfortable sharing.",
            className: "bg-lime",
          },
          {
            title: "Speak up",
            copy: "Use available reporting and blocking tools to flag unwanted behaviour.",
            className: "bg-pink",
          },
        ]}
      />

      <GoodToKnow>Capture restrictions cannot prevent recording with an external device.</GoodToKnow>

      <section aria-labelledby="safety-policy" className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-5 lg:py-20">
          <div className="max-w-[900px]">
            <h2
              id="safety-policy"
              className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[46px]"
            >
              {policy.title}
            </h2>
            <p className="mt-4 text-base leading-[1.45] text-muted lg:text-xl lg:leading-[1.45]">{policy.lede}</p>
            <p className="mt-2 text-sm text-muted lg:text-base">Last updated {policy.lastUpdated}</p>
            <div className="mt-8">
              <PolicySections policy={policy} headingLevel={3} divided />
            </div>
          </div>
        </div>
      </section>

      <FinalCta cta={cta} />
    </main>
  );
}
