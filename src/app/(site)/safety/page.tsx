import type { Metadata } from "next";
import { PolicySections } from "@/components/policy-document";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { policies } from "@/constants/policies";

export const metadata: Metadata = {
  title: "Safety",
  description: "Private by design. Your moments, your boundaries.",
};

const points = [
  {
    title: "Private by design",
    copy: "A call is between the people on it. It does not become a post, a clip, or a recommendation.",
  },
  {
    title: "Leave whenever you want",
    copy: "End the call, block the account, or report it. You do not have to explain yourself first.",
  },
  {
    title: "Creators hold the line",
    copy: "Creators can decline, mute, or end a session. Payment does not override a boundary.",
  },
  {
    title: "Reports go to a person",
    copy: "Safety reports are reviewed. Repeat harm is removed from the product.",
  },
];

export default function SafetyPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Eyebrow>Safety</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
          Private by design.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
          Your moments. Your boundaries. The product is built so a conversation
          can stay a conversation.
        </p>
      </section>
      <section className="bg-lime">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:grid-cols-2">
          {points.map((point) => (
            <article key={point.title} className="rounded-[28px] bg-white p-6">
              <h2 className="text-2xl font-semibold">{point.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{point.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="safety-policy" className="mx-auto max-w-3xl px-5 py-16">
        <h2 id="safety-policy" className="text-4xl font-semibold tracking-tight">{policies.safety.title}</h2>
        <p className="mt-4 text-lg leading-8 text-muted">{policies.safety.lede}</p>
        <p className="mt-3 text-sm text-muted">Last updated {policies.safety.lastUpdated}</p>
        <div className="mt-10">
          <PolicySections policy={policies.safety} headingLevel={3} />
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">Need a hand now?</h2>
        <ButtonLink href="/support" tone="dark">
          Contact support
        </ButtonLink>
      </section>
    </main>
  );
}
