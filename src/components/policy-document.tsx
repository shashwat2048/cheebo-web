import type { Metadata } from "next";
import { BandHero } from "@/components/page-sections";
import { StructuredPolicy } from "@/components/structured-policy";
import { policies, type PolicySlug } from "@/constants/policies";

export function policyMetadata(slug: PolicySlug): Metadata {
  const { title, lede } = policies[slug];
  return { title, description: lede };
}

/** Lavender hero + white content column, shared by every legal page. */
export function LegalLayout({
  label,
  title,
  lede,
  lastUpdated,
  children,
}: {
  label: string;
  title: string;
  lede: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <BandHero
        label={label}
        title={title}
        copy={
          <>
            <p>{lede}</p>
            {lastUpdated && <p className="mt-2 text-sm lg:text-base">Last updated {lastUpdated}</p>}
          </>
        }
      />
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 lg:py-20">{children}</div>
      </section>
    </main>
  );
}

/** Hero wording per policy page. Guidelines has its own headline and un-numbered sections. */
const policyHeroes: Record<
  PolicySlug,
  { label: string; title?: string; lede?: string; numbered: boolean; introId?: string }
> = {
  privacy: { label: "Legal / Privacy", numbered: true },
  terms: { label: "Legal / Terms", numbered: true },
  // Refund sections carry their own "1.", "1.1" numbering.
  refunds: { label: "Legal / Payments", numbered: false, introId: "cheebo-refund-policy" },
  guidelines: {
    label: "Community / Safety",
    title: "Keep the good vibes going.",
    lede: "Respect is the foundation of every conversation on Cheebo.",
    numbered: false,
  },
  safety: { label: "Community / Safety", numbered: false },
};

export function PolicyDocument({ slug }: { slug: PolicySlug }) {
  const policy = policies[slug];
  const hero = policyHeroes[slug];
  return (
    <LegalLayout
      label={hero.label}
      title={hero.title ?? policy.title}
      lede={hero.lede ?? policy.lede}
      lastUpdated={policy.lastUpdated}
    >
      <StructuredPolicy sections={policy.sections} numbered={hero.numbered} introId={hero.introId} />
    </LegalLayout>
  );
}
