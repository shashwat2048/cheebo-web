import Image from "next/image";
import homeHero from "../../../public/images/marketing/home-hero.png";
import { CreatorEarningsPreview, SafetyPreview } from "@/components/mockups";
import { ButtonLink, Eyebrow, FaqList, Pill, SectionHeading } from "@/components/ui";
import { homeFaqs } from "@/lib/site";
import { PlatformStats } from "@/components/platform-stats";
import { VibeSection } from "@/components/vibe-section";

const steps = [
  { index: "01", title: "Download Cheebo", copy: "Install the Android app and set up your profile." },
  { index: "02", title: "Find your people", copy: "Browse creators and choose someone you want to talk to." },
  { index: "03", title: "Start connecting", copy: "Call, chat or join a live stream." },
] as const;

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <Eyebrow>Now in conversation</Eyebrow>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Beyond the feed.
            <span className="block">Into the conversation.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">
            One-to-one calls, voice, chat, and live streams with people you
            choose. Closer than a follow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/download">Get the app</ButtonLink>
            <ButtonLink href="/explore" tone="ghost">
              Explore creators
            </ButtonLink>
          </div>
        </div>
        <Image
          src={homeHero}
          alt="Cheebo preview showing a private video call, a chat message, and a live stream"
          sizes="(min-width: 72rem) 31.6rem, (min-width: 64rem) 45vw, calc(100vw - 2.5rem)"
          fetchPriority="high"
          loading="eager"
          className="h-auto w-full"
        />
      </section>

      <PlatformStats />

      <VibeSection />

      <section className="bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-[22px] px-5 py-5 lg:py-20">
          <Pill>Three simple steps</Pill>
          <SectionHeading>From hello to a real connection.</SectionHeading>
          <ol className="grid gap-[22px] md:grid-cols-3 md:gap-4">
            {steps.map((step) => (
              <li key={step.index} className="flex flex-col gap-3.5 rounded-3xl bg-white p-6">
                <Pill tone="white">{step.index}</Pill>
                <h3 className="text-[25px] leading-[1.08] font-extrabold">{step.title}</h3>
                <p className="text-base leading-[1.45] text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-purple text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-5 py-5 lg:grid-cols-[640fr_608fr] lg:gap-8 lg:py-20">
          <div className="flex flex-col items-start gap-5">
            <Pill tone="lime">For creators</Pill>
            <h2 className="text-[40px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[44px] xl:text-[52px]">
              Good at connecting?
              <span className="block">Make it count.</span>
            </h2>
            <p className="text-base leading-[1.45] lg:text-xl lg:leading-[1.45]">
              Turn your conversations into earning opportunities. Connect with
              your audience through calls and live sessions, on your own terms.
            </p>
            <ButtonLink href="/creators/apply" tone="lime" size="lgEven">
              Become a creator <span aria-hidden="true">↗</span>
            </ButtonLink>
            <p className="text-xs leading-[1.45] font-medium">
              Earnings depend on activity and applicable creator terms.
            </p>
          </div>
          <CreatorEarningsPreview />
        </div>
      </section>

      <section className="bg-lime">
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-5 py-5 lg:grid-cols-[640fr_608fr] lg:gap-8 lg:py-20">
          <div className="flex flex-col items-start gap-5">
            <Pill tone="plain">Privacy first</Pill>
            <h2 className="text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[56px]">
              Your moments.
              <span className="block">Not someone else&apos;s screenshots.</span>
            </h2>
            <p className="text-base leading-[1.45] lg:text-[19px]">
              In-call screenshots and screen recording are restricted on
              supported Android devices. Respectful conversations, clear
              boundaries and privacy-conscious design.
            </p>
            <ButtonLink href="/safety" size="lg">
              Explore our safety centre <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
          <SafetyPreview />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-5 lg:py-20">
          <Pill>Good to know</Pill>
          <SectionHeading>Questions? We&apos;ve got you.</SectionHeading>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="bg-lavender">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-[18px] px-5 py-5 lg:py-20">
          <h2 className="text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-[56px]">
            Your next hello is one tap away.
          </h2>
          <ButtonLink href="/download" size="lg">
            Download for Android <span aria-hidden="true">↗</span>
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
