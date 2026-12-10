import type { Metadata } from "next";
import { AppPreview, FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";
import { bifflePlayStore, GooglePlayIcon } from "@/components/google-play-link";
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
      <SplitHero
        label="Get the app"
        title={<>One tap closer to <span className="text-purple">your next hello.</span></>}
        copy="Download Cheebo from Google Play. Create a profile, discover creators and start connecting."
        cta={cta}
        preview={
          <AppPreview subtitle="Download the app" decorative={false}>
            <p className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.03em] text-purple">Your next hello.</p>
            <p className="text-lg leading-[1.45] font-bold">Available on Google Play</p>
            <ButtonLink href={cta.href} size="lg" className="self-start">
              <GooglePlayIcon />
              {cta.label}
            </ButtonLink>
            {!cheeboAppUrl && (
              <p className="text-xs leading-[1.45] text-muted">Opens the Biffle listing on Google Play.</p>
            )}
          </AppPreview>
        }
      />

      <NumberedCards
        title="Get started in three steps."
        cards={[
          { title: "Install Cheebo", copy: "Open the Google Play listing.", className: "bg-lavender" },
          { title: "Create your profile", copy: "Follow the in-app setup.", className: "bg-lime" },
          { title: "Find a creator", copy: "Explore calls, chats and live streams.", className: "bg-pink" },
        ]}
      />

      <GoodToKnow>Calls, chats and live streams all happen in the app.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
