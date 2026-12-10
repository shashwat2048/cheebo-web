import type { Metadata } from "next";
import { type Policy, type PolicyBlock, type PolicySection, policies, type PolicySlug } from "@/constants/policies";

export function policyMetadata(slug: PolicySlug): Metadata {
  const { title, lede } = policies[slug];
  return { title, description: lede };
}

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  return (
    <div>
      {block.intro && <p>{block.intro}</p>}
      <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-purple">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

const headings = { 2: "h2", 3: "h3", 4: "h4" } as const;

function Section({ section, level, top }: { section: PolicySection; level: 2 | 3 | 4; top: boolean }) {
  const Heading = headings[level];
  return (
    <section id={section.id} className="scroll-mt-24">
      <Heading className={top ? "text-2xl font-semibold" : "text-lg font-semibold"}>
        {section.title}
      </Heading>
      {section.content && (
        <div className="mt-2 space-y-3 text-base leading-7 text-muted">
          {section.content.map((block, index) => <Block key={index} block={block} />)}
        </div>
      )}
      {section.subsections && (
        <div className="mt-6 space-y-6">
          {section.subsections.map((sub) => <Section key={sub.id} section={sub} level={level === 2 ? 3 : 4} top={false} />)}
        </div>
      )}
    </section>
  );
}

/** headingLevel is the level of each top-level section heading. */
export function PolicySections({ policy, headingLevel = 2 }: { policy: Policy; headingLevel?: 2 | 3 }) {
  return (
    <div className="space-y-10">
      {policy.sections.map((section) => (
        <Section key={section.id} section={section} level={headingLevel} top />
      ))}
    </div>
  );
}

export function PolicyDocument({ slug }: { slug: PolicySlug }) {
  const policy = policies[slug];
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-5xl font-semibold tracking-tight">{policy.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{policy.lede}</p>
      <p className="mt-3 text-sm text-muted">Last updated {policy.lastUpdated}</p>
      <div className="mt-10">
        <PolicySections policy={policy} />
      </div>
    </main>
  );
}
