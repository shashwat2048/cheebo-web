import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalLayout } from "@/components/policy-document";
import { legalPages, type LegalSlug } from "@/lib/site";

const labels: Record<LegalSlug, string> = {
  guidelines: "Community / Safety",
  privacy: "Legal / Privacy",
  terms: "Legal / Terms",
  refunds: "Legal / Payments",
  "account-deletion": "Your account / Your choice",
};

export function legalMetadata(slug: LegalSlug, title?: string): Metadata {
  const page = legalPages[slug];
  return { title: title ?? page.title, description: page.lede };
}

/** `heading` sits above the numbered sections; `children` render below them. */
export function LegalDocument({
  slug,
  heading,
  children,
}: {
  slug: LegalSlug;
  heading?: string;
  children?: ReactNode;
}) {
  const page = legalPages[slug];
  const SectionHeading = heading ? "h3" : "h2";

  return (
    <LegalLayout label={labels[slug]} title={page.title} lede={page.lede}>
      {heading && (
        <h2 className="mb-6 text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[36px]">
          {heading}
        </h2>
      )}
      <div className="space-y-8">
        {page.sections.map((section, i) => (
          <section key={section.heading} className="border-b border-[#e4dfd9] pb-6">
            <SectionHeading className="text-[23px] leading-[1.2] font-bold tracking-[-0.01em] lg:text-[28px]">
              {String(i + 1).padStart(2, "0")} / {section.heading}
            </SectionHeading>
            <p className="mt-3 text-base leading-[1.55] text-muted lg:text-lg lg:leading-[1.55]">{section.body}</p>
          </section>
        ))}
      </div>
      {children}
    </LegalLayout>
  );
}
