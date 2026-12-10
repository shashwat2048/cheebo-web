import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalLayout } from "@/components/policy-document";
import { StructuredPolicy } from "@/components/structured-policy";
import { legalPages, type LegalSlug } from "@/lib/site";

const labels: Record<LegalSlug, string> = {
  guidelines: "Community / Safety",
  privacy: "Legal / Privacy",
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
  const sections = page.sections.map((section) => ({
    id: section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: section.heading,
    content: [section.body],
  }));

  return (
    <LegalLayout label={labels[slug]} title={page.title} lede={page.lede} current={`/legal/${slug}`}>
      {heading && (
        <h2 className="mb-6 text-[30px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[36px]">
          {heading}
        </h2>
      )}
      <StructuredPolicy sections={sections} columns={3} headingLevel={heading ? 3 : 2} />
      {children && <div className="max-w-[900px]">{children}</div>}
    </LegalLayout>
  );
}
