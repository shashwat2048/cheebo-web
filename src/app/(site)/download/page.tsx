import type { Metadata } from "next";
import { AppPreview, FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";
import { bifflePlayStore, GooglePlayIcon } from "@/components/google-play-link";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Download",
  description: "Download Cheebo on your Android phone. Create a profile, discover creators and start connecting.",
};

export default function DownloadPage() {
  // Until Cheebo has its own store listing, the button opens the Biffle listing and says so.
  const cheeboAppUrl = process.env.CHEEBO_APP_URL;
  const cta = { href: cheeboAppUrl || bifflePlayStore, label: "Get it on Google Play", icon: <GooglePlayIcon /> };

  return (
    <main>
      <SplitHero
        label="Android first"
        title={<>One tap closer to <span className="text-purple">your next hello.</span></>}
        copy="Download Cheebo on your Android phone. Create a profile, discover creators and start connecting."
        cta={cta}
        preview={
          <AppPreview subtitle="Android download" decorative={false}>
            <p className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.03em] text-purple">Your next hello.</p>
            <p className="text-lg leading-[1.45] font-bold">Available on Android</p>
            <ButtonLink href={cta.href} size="lg" className="self-start">
              {cta.icon}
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
          { title: "Install Cheebo", copy: "Open the Android store listing.", className: "bg-lavender" },
          { title: "Create your profile", copy: "Follow the in-app setup.", className: "bg-lime" },
          { title: "Find a creator", copy: "Explore calls, chats and live streams.", className: "bg-pink" },
        ]}
      />

      <GoodToKnow>Cheebo is an Android app. Calls, chats and live streams all happen in the app.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
