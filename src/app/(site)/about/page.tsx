import type { Metadata } from "next";
import { HeartIcon, ShieldIcon, StarIcon } from "@/components/icons";
import { FinalCta, GoodToKnow, Marker, NumberedCards, ShowcaseHero } from "@/components/page-sections";
import { AboutHeroVisual } from "@/components/page-visuals";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "About Cheebo" },
  description: "We're building a social experience where conversations take centre stage.",
};

const cta = { href: "/products", label: "Meet Cheebo" };

export default function AboutPage() {
  return (
    <main>
      <ShowcaseHero
        label="The Cheebo story"
        title={
          <>
            More human{" "}
            <span className="text-purple">
              than a <Marker>feed.</Marker>
            </span>
          </>
        }
        copy="We're building a social experience where conversations take centre stage. Connect with creators, discover people and find moments that feel real."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="/creators" size="lg" tone="ghost">
              For creators
            </ButtonLink>
          </>
        }
        visual={<AboutHeroVisual />}
      />

      <NumberedCards
        title="What we believe in."
        cards={[
          {
            title: "Real connection",
            copy: "Make space for meaningful conversation.",
            className: "bg-lavender",
            icon: <HeartIcon />,
          },
          {
            title: "Creator opportunity",
            copy: "Value creators' time and effort.",
            className: "bg-lime",
            icon: <StarIcon />,
          },
          {
            title: "Respect & privacy",
            copy: "Build a community that respects boundaries.",
            className: "bg-pink",
            icon: <ShieldIcon />,
          },
        ]}
      />

      <GoodToKnow>
        Cheebo is built beside Biffle by Sofnics Tech Labs Pvt. Ltd. The creators you already know can be online here too.
      </GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
