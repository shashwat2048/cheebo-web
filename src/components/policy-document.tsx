import type { Metadata } from "next";
import Link from "next/link";
import { ClockIcon } from "@/components/icons";
import { BandHero } from "@/components/page-sections";
import { ButtonLink } from "@/components/ui";
import { StructuredPolicy } from "@/components/structured-policy";
import { policies, type PolicySlug } from "@/constants/policies";

export function policyMetadata(slug: PolicySlug): Metadata {
  const { title, lede } = policies[slug];
  return { title, description: lede };
}

/** The policy pages, in the order the footer lists them. */
const legalLinks = [
  { href: "/legal/terms", label: "Terms of service" },
  { href: "/legal/privacy", label: "Privacy policy" },
  { href: "/legal/guidelines", label: "Community guidelines" },
  { href: "/legal/refunds", label: "Refund policy" },
  { href: "/legal/account-deletion", label: "Delete account" },
] as const;

/** Chips that move between the policy pages; the current one is filled. Scrolls sideways on phones. */
function LegalNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Policies" className="w-full max-lg:-mx-5 max-lg:w-[calc(100%+2.5rem)]">
      <ul className="flex gap-2 overflow-x-auto text-sm leading-[1.45] font-bold whitespace-nowrap max-lg:px-5 lg:flex-wrap">
        {legalLinks.map((link) => {
          const active = link.href === current;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full px-4 py-3 transition ${active ? "bg-ink text-white" : "bg-white text-ink hover:text-purple"}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Lavender hero + white content column, shared by every legal page. `current` is this page's path. */
export function LegalLayout({
  label,
  title,
  lede,
  lastUpdated,
  current,
  children,
}: {
  label: string;
  title: string;
  lede: string;
  lastUpdated?: string;
  current?: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <BandHero label={label} title={title} copy={<p>{lede}</p>}>
        {lastUpdated && (
          <p className="flex items-center gap-2 rounded-full bg-white/70 py-2 pr-4 pl-2.5 text-sm leading-[1.45] font-semibold">
            <ClockIcon className="size-[18px] text-purple" />
            Last updated {lastUpdated}
          </p>
        )}
        <LegalNav current={current} />
      </BandHero>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 lg:py-20">
          {children}
          <div className="mt-10 flex flex-col items-start gap-4 rounded-3xl bg-lime p-6 sm:flex-row sm:items-center sm:justify-between lg:mt-16 lg:p-8">
            <div>
              <h2 className="text-[26px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[32px]">
                Questions about this page?
              </h2>
              <p className="mt-2 text-base leading-[1.45]">The team is happy to help.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/support" size="lg">
                Contact support
              </ButtonLink>
              <ButtonLink href="/help" size="lg" tone="white">
                Help centre
              </ButtonLink>
            </div>
          </div>
        </div>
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
      current={slug === "safety" ? undefined : `/legal/${slug}`}
    >
      <StructuredPolicy sections={policy.sections} numbered={hero.numbered} introId={hero.introId} />
    </LegalLayout>
  );
}
