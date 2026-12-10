import type { Metadata } from "next";
import { AppPreview, AppPreviewRow, FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";

export const metadata: Metadata = {
  title: { absolute: "About Cheebo" },
  description: "We're building a social experience where conversations take centre stage.",
};

const cta = { href: "/products", label: "Meet Cheebo" };

export default function AboutPage() {
  return (
    <main>
      <SplitHero
        label="The Cheebo story"
        title={<>More human <span className="text-purple">than a feed.</span></>}
        copy="We're building a social experience where conversations take centre stage. Connect with creators, discover people and find moments that feel real."
        cta={cta}
        preview={
          <AppPreview subtitle="Connect your way">
            <AppPreviewRow title="Video call" />
            <AppPreviewRow title="Audio call" className="bg-lime" />
            <AppPreviewRow title="Messages" className="bg-pink" />
            <AppPreviewRow title="Live streams" />
          </AppPreview>
        }
      />

      <NumberedCards
        title="What we believe in."
        cards={[
          { title: "Real connection", copy: "Make space for meaningful conversation.", className: "bg-lavender" },
          { title: "Creator opportunity", copy: "Value creators' time and effort.", className: "bg-lime" },
          { title: "Respect & privacy", copy: "Build a community that respects boundaries.", className: "bg-pink" },
        ]}
      />

      <GoodToKnow>
        Cheebo is built beside Biffle by Sofnics Tech Labs Pvt. Ltd. The creators you already know can be online here too.
      </GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
