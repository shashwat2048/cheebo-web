import type { Metadata } from "next";
import { AppPreview, AppPreviewRow, FinalCta, GoodToKnow, NumberedCards, SplitHero } from "@/components/page-sections";
import { AudioCallPreview, ChatPreview, LiveStreamPreview, VideoCallPreview } from "@/components/vibe-section";

export const metadata: Metadata = {
  title: "Features",
  description: "Video, audio, chat or live. Choose the way you feel most comfortable connecting with creators.",
};

const cta = { href: "/download", label: "Get Cheebo" };

export default function FeaturesPage() {
  return (
    <main>
      <SplitHero
        label="More ways to say hello"
        title={<>Your conversation. <span className="text-purple">Your way.</span></>}
        copy="Video, audio, chat or live. Choose the way you feel most comfortable connecting with creators."
        cta={cta}
        preview={
          <AppPreview subtitle="Connect your way">
            <AppPreviewRow title="Video call" />
            <AppPreviewRow title="Audio call" className="bg-lime" />
            <AppPreviewRow title="Messages" className="bg-pink" />
            <AppPreviewRow title="Live streams" className="bg-cream">
              <LiveStreamPreview sizes="(min-width: 64rem) 34rem, calc(100vw - 7rem)" />
            </AppPreviewRow>
          </AppPreview>
        }
      />

      <NumberedCards
        title="Four ways to make it personal."
        columns={4}
        cards={[
          { title: "Video calls", copy: "Talk face to face, one on one.", className: "bg-lavender", media: <VideoCallPreview /> },
          { title: "Audio calls", copy: "Keep it simple and connect by voice.", className: "bg-lime", media: <AudioCallPreview /> },
          { title: "Chat", copy: "Send a message when a call isn't right.", className: "bg-pink", media: <ChatPreview /> },
          { title: "Live streams", copy: "Be part of a creator's shared moment.", className: "bg-cream", media: <LiveStreamPreview /> },
        ]}
      />

      <GoodToKnow>Calls and chats are available in the app; pricing and availability may vary.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
