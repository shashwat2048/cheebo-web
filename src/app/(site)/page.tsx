import Link from "next/link";
import { HomeHero } from "@/components/home-hero";
import { ClosingVisual, CreatorStudioVisual, PrivacyVisual } from "@/components/home-visuals";
import { Marker, TickChips } from "@/components/page-sections";
import { ButtonLink, FaqList, Pill, SectionHeading } from "@/components/ui";
import { homeFaqs } from "@/lib/site";
import { PlatformStats } from "@/components/platform-stats";
import { StructuredData } from "@/components/structured-data";
import { VibeSection } from "@/components/vibe-section";

const steps = [
  { index: "01", title: "Download Cheebo", copy: "Install the app and set up your profile." },
  { index: "02", title: "Find your people", copy: "Browse creators and choose someone you want to talk to." },
  { index: "03", title: "Start connecting", copy: "Call, chat or join a live stream." },
] as const;

/** The "Cheebo so far" stats block sits right under the hero. Off for now; set to true to bring it back. */
const showStats = false;

export default function Home() {
  return (
    <main>
      <StructuredData />
      <HomeHero />

      {showStats && <PlatformStats />}

      <VibeSection />

      <section className="bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-[22px] px-5 py-5 lg:py-20">
          <Pill>Three simple steps</Pill>
          <SectionHeading>From hello to a real connection.</SectionHeading>
          <ol className="grid gap-[22px] md:grid-cols-3 md:gap-4">
            {steps.map((step) => (
              <li key={step.index} className="flex flex-col gap-3.5 rounded-3xl bg-white p-6">
                <Pill>{step.index}</Pill>
                <h3 className="text-[25px] leading-[1.08] font-extrabold">{step.title}</h3>
                <p className="text-base leading-[1.45] text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-purple text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 lg:grid-cols-[640fr_608fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col items-start gap-5">
            <Pill tone="lime">For creators</Pill>
            <h2 className="text-[40px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[44px] xl:text-[52px]">
              Good at connecting?
              <span className="block text-lime">Make it count.</span>
            </h2>
            <p className="text-base leading-[1.45] text-white/90 lg:text-xl lg:leading-[1.45]">
              Turn your conversations into earning opportunities. Connect with
              your audience through calls and live sessions, on your own terms.
            </p>
            <div className="text-ink">
              <TickChips items={["Audio and video calls", "Live streams", "Your own community"]} />
            </div>
            <div className="flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
              <ButtonLink href="/creators/apply" tone="lime" size="lgEven" className="w-full sm:w-auto">
                Become a creator
              </ButtonLink>
              <Link
                href="/creators#how-it-works"
                className="group inline-flex items-center gap-2 py-3 text-[15px] leading-[1.45] font-bold text-white hover:text-lime"
              >
                See how it works
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
            <p className="text-xs leading-[1.45] font-medium text-white/80">
              Earnings depend on activity and applicable creator terms.
            </p>
          </div>
          <CreatorStudioVisual />
        </div>
      </section>

      <section className="bg-lime">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 lg:grid-cols-[640fr_608fr] lg:gap-12 lg:py-20">
          <div className="flex flex-col items-start gap-5">
            <Pill tone="plain">Privacy first</Pill>
            <h2 className="text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[48px] xl:text-[56px]">
              Your moments.
              <span className="block text-purple">Not someone else&apos;s screenshots.</span>
            </h2>
            <p className="text-base leading-[1.45] lg:text-[19px]">
              In-call screenshots and screen recording are restricted on
              supported devices. Respectful conversations, clear
              boundaries and privacy-conscious design.
            </p>
            <TickChips items={["In-call screen capture restrictions", "Choose when to connect", "Report unwanted behaviour"]} />
            <ButtonLink href="/safety" size="lg" className="w-full sm:w-auto">
              Explore our safety centre
            </ButtonLink>
          </div>
          <PrivacyVisual />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-5 lg:py-20">
          <Pill>Good to know</Pill>
          <SectionHeading>Questions? We&apos;ve got you.</SectionHeading>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-lavender">
        <span
          aria-hidden="true"
          className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-lime/60 blur-3xl lg:right-[6%] lg:size-96"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-32 -left-16 -z-10 size-72 rounded-full bg-pink/80 blur-3xl lg:left-[30%] lg:size-80"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:py-20">
          <ClosingVisual />
          <div className="flex flex-col items-start gap-6 lg:order-first">
            <h2 className="isolate text-[34px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">
              Your next hello is one tap <Marker>away.</Marker>
            </h2>
            <ButtonLink href="/download" size="lg" className="w-full text-center sm:w-auto">
              Get it on Google Play
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
