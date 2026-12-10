import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  AudioFeatureVisual,
  ChatFeatureVisual,
  FeaturesHeroVisual,
  LiveFeatureVisual,
  VideoFeatureVisual,
} from "@/components/feature-visuals";
import { SafetyPreview } from "@/components/mockups";
import { FinalCta, GoodToKnow, Marker, ShowcaseHero } from "@/components/page-sections";
import { ButtonLink, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Features: video calls, voice calls, chat and live",
  description: "Video, audio, chat or live. Choose the way you feel most comfortable connecting with creators.",
};

const cta = { href: "/download", label: "Get Cheebo" };

const features: { id: string; label: string; title: string; copy: string; points: string[]; visual: ReactNode }[] = [
  {
    id: "video",
    label: "Video",
    title: "Video calls",
    copy: "Talk face to face, one on one, with a creator you choose.",
    points: ["A private call, just the two of you", "Mic and camera controls while you talk", "Screen capture restricted on supported devices"],
    visual: <VideoFeatureVisual />,
  },
  {
    id: "audio",
    label: "Audio",
    title: "Audio calls",
    copy: "Keep it simple and connect by voice.",
    points: ["Just your voice, no camera pressure", "One on one with a creator you choose", "Easy when you'd rather talk than type"],
    visual: <AudioFeatureVisual />,
  },
  {
    id: "chat",
    label: "Chat",
    title: "Chat",
    copy: "Send a message when a call isn't right.",
    points: ["Start with a simple hello", "Reply in your own time", "Keep the conversation going"],
    visual: <ChatFeatureVisual />,
  },
  {
    id: "live",
    label: "Live",
    title: "Live streams",
    copy: "Be part of a creator's shared moment.",
    points: ["See creators who are live in the app", "Join a stream with a tap", "Chat and react along with everyone"],
    visual: <LiveFeatureVisual />,
  },
];

function FeatureRows() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-12 lg:gap-24 lg:py-20">
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[46px]">
          Four ways to make it personal.
        </h2>
        {features.map((feature, i) => (
          <article
            key={feature.id}
            id={feature.id}
            aria-labelledby={`${feature.id}-title`}
            className="grid scroll-mt-24 items-center gap-6 lg:grid-cols-2 lg:gap-16"
          >
            <div className={`flex flex-col items-start gap-4 ${i % 2 === 1 ? "lg:order-last" : ""}`}>
              <Pill>
                {String(i + 1).padStart(2, "0")} / {feature.label}
              </Pill>
              <h3 id={`${feature.id}-title`} className="text-[30px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[42px]">
                {feature.title}
              </h3>
              <p className="text-lg leading-[1.5] text-muted lg:text-xl lg:leading-[1.5]">{feature.copy}</p>
              <ul className="flex flex-col gap-3 text-base leading-[1.45] font-medium">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lavender text-[11px] font-extrabold text-purple">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            {feature.visual}
          </article>
        ))}
      </div>
    </section>
  );
}

function PrivacyBand() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start gap-5">
          <Pill tone="lime">Privacy first</Pill>
          <h2 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-[48px]">
            Your moments. <span className="text-lime">Not someone else&apos;s screenshots.</span>
          </h2>
          <p className="max-w-lg text-base leading-[1.5] text-white/80 lg:text-xl lg:leading-[1.5]">
            In-call screenshots and screen recording are restricted on supported devices.
          </p>
          <ButtonLink href="/safety" size="lg" tone="lime">
            Explore our safety centre
          </ButtonLink>
        </div>
        <SafetyPreview />
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <main>
      <ShowcaseHero
        label="More ways to say hello"
        title={
          <>
            Your conversation.{" "}
            <span className="text-purple">
              Your <Marker>way.</Marker>
            </span>
          </>
        }
        copy="Video, audio, chat or live. Choose the way you feel most comfortable connecting with creators."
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
        visual={<FeaturesHeroVisual />}
      >
        <nav aria-label="Features on this page">
          <ul className="flex flex-wrap gap-2 text-sm leading-[1.45] font-bold">
            {features.map((feature) => (
              <li key={feature.id}>
                <Link
                  href={`#${feature.id}`}
                  className="flex items-center gap-1.5 rounded-full bg-white px-4 py-3 ring-1 ring-ink/5 transition hover:bg-lavender hover:text-purple"
                >
                  {feature.title}
                  <span aria-hidden="true" className="text-purple">↓</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </ShowcaseHero>

      <FeatureRows />
      <PrivacyBand />

      <GoodToKnow>Calls and chats are available in the app; pricing and availability may vary.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
