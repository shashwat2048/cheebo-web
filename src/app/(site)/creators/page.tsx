import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, GoodToKnow, NumberedCards, PhonePreview, SplitHero } from "@/components/page-sections";
import { PlatformStats } from "@/components/platform-stats";
import { ButtonLink } from "@/components/ui";
import creatorPhoto from "../../../../public/images/marketing/creator-photo.png";

export const metadata: Metadata = {
  title: "For creators",
  description: "Build connections on Cheebo, talk to your audience and earn through eligible interactions.",
};

const cta = { href: "/creators/apply", label: "Apply to become a creator" };

export default function CreatorsPage() {
  return (
    <main>
      <SplitHero
        label="Make your time count"
        title={<>Good conversations. <span className="text-purple lg:block">Real earning potential.</span></>}
        copy="Build connections on Cheebo, talk to your audience and earn through eligible interactions. Bring your personality. We'll bring the platform."
        cta={cta}
        preview={<PhonePreview src={creatorPhoto} alt="Smiling creator in a lilac top" title="Creator mode  •  Online" />}
      />

      <NumberedCards
        title="Make it yours."
        cards={[
          { title: "Connect one-on-one", copy: "Earn through eligible audio and video interactions.", className: "bg-lavender" },
          { title: "Build your community", copy: "Meet your audience and share your personality.", className: "bg-lime" },
          { title: "Go live", copy: "Bring your community together in real time.", className: "bg-pink" },
        ]}
      />

      <GoodToKnow>No guaranteed earnings. Earnings and eligibility are subject to creator terms.</GoodToKnow>

      <NumberedCards
        tone="cream"
        title="Apply. Get reviewed. Start connecting."
        cards={[
          { title: "Apply", copy: "Share your basic information and creator interests.", className: "bg-lavender" },
          { title: "Review", copy: "The team checks your application and eligibility.", className: "bg-lime" },
          { title: "Get started", copy: "Follow your onboarding instructions.", className: "bg-pink" },
        ]}
        after={
          <div className="flex flex-col items-start gap-4">
            <ButtonLink href="/creators/apply" size="lg">
              Start creator application
            </ButtonLink>
            <p className="text-[15px] leading-[1.45] text-muted">
              Already applied?{" "}
              <Link href="/creators/verify" className="font-bold text-purple hover:text-purple-hover">
                Verify your identity
              </Link>
            </p>
          </div>
        }
      />

      <PlatformStats variant="creators" />
      <FinalCta title="Ready to make it count?" cta={cta} />
    </main>
  );
}
