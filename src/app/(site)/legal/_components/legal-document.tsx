import type { Metadata } from "next";
import { legalPages, type LegalSlug } from "@/lib/site";

export function legalMetadata(slug: LegalSlug): Metadata {
  const { title, lede } = legalPages[slug];
  return { title, description: lede };
}

export function LegalDocument({ slug }: { slug: LegalSlug }) {
  const page = legalPages[slug];

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-5xl font-semibold tracking-tight">{page.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{page.lede}</p>
      <div className="mt-10 space-y-8">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            <p className="mt-2 text-base leading-7 text-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
