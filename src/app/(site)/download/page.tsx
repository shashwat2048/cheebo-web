import type { Metadata } from "next";
import { bifflePlayStore } from "@/components/google-play-link";
import { FinalCta, GoodToKnow, Marker, ShowcaseHero, StepsSection, TickChips } from "@/components/page-sections";
import { DownloadHeroVisual } from "@/components/page-visuals";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Download the app",
  description: "Download Cheebo from Google Play. Create a profile, discover creators and start connecting.",
};

export default function DownloadPage() {
  // Until Cheebo has its own store listing, the button opens the Biffle listing and says so.
  const cheeboAppUrl = process.env.CHEEBO_APP_URL;
  const cta = { href: cheeboAppUrl || bifflePlayStore, label: "Get it on Google Play" };

  return (
    <main>
      <ShowcaseHero
        label="Get the app"
        title={
          <>
            One tap closer to{" "}
            <span className="text-purple">
              your next <Marker>hello.</Marker>
            </span>
          </>
        }
        copy="Download Cheebo from Google Play. Create a profile, discover creators and start connecting."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="/demo" size="lg" tone="ghost">
              Take the tour
            </ButtonLink>
          </>
        }
        visual={
          <DownloadHeroVisual
            href={cta.href}
            label={cta.label}
            note={cheeboAppUrl ? undefined : "Opens the Biffle listing on Google Play."}
          />
        }
      >
        <TickChips items={["Video and audio calls", "Chat", "Live streams"]} />
      </ShowcaseHero>

      <StepsSection
        tone="white"
        label="Get started"
        title="Get started in three steps."
        steps={[
          { title: "Install Cheebo", copy: "Open the Google Play listing." },
          { title: "Create your profile", copy: "Follow the in-app setup." },
          { title: "Find a creator", copy: "Explore calls, chats and live streams." },
        ]}
      />

      <GoodToKnow>Calls, chats and live streams all happen in the app.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
