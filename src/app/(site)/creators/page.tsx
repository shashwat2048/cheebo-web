import type { Metadata } from "next";
import { CreatorPortrait, EarningsCard } from "@/components/mockups";
import { PlatformStats } from "@/components/platform-stats";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "For creators",
  description: "Set up your Cheebo profile, go available or go live, and get paid for eligible interactions.",
};

const steps = [
  { n: "01", title: "Apply", copy: "Send your contact details and preferred language for review." },
  { n: "02", title: "Verify", copy: "Follow the instructions from the app to complete your camera check." },
  { n: "03", title: "Go available", copy: "Open for calls, or go live when you want a room." },
];

export default function CreatorsPage() {
  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <Eyebrow>For creators</Eyebrow>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
              Be yourself. Make it count.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/75">
              Turn conversations into earning opportunities. Set up your
              profile, go available or go live, and get paid for eligible
              interactions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/creators/apply" tone="white">
                Apply as a creator
              </ButtonLink>
              <ButtonLink href="/creators/verify" tone="white" className="ring-1 ring-white/50">Verify your identity</ButtonLink>
            </div>
            <p className="mt-4 text-xs text-white/60">
              Earnings and eligibility are subject to creator terms.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-[1fr_0.85fr]">
            <CreatorPortrait />
            <div className="self-end">
              <EarningsCard />
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-5 py-16 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.n} className="rounded-[28px] bg-white p-6">
            <p className="text-sm font-semibold text-purple">{step.n}</p>
            <h2 className="mt-3 text-2xl font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{step.copy}</p>
          </article>
        ))}
      </section>
      <PlatformStats variant="creators" />
    </main>
  );
}
