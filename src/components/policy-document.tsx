import type { Metadata } from "next";
import { BandHero } from "@/components/page-sections";
import { type Policy, type PolicyBlock, type PolicySection, policies, type PolicySlug } from "@/constants/policies";

export function policyMetadata(slug: PolicySlug): Metadata {
  const { title, lede } = policies[slug];
  return { title, description: lede };
}

/** Policy text with any email address turned into a mailto link. */
function Linked({ text }: { text: string }) {
  return text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/).map((part, index) =>
    index % 2 ? (
      <a key={index} href={`mailto:${part}`} className="font-semibold text-purple hover:text-purple-hover">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") return <p><Linked text={block} /></p>;
  return (
    <div>
      {block.intro && <p><Linked text={block.intro} /></p>}
      <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-purple">
        {block.items.map((item) => <li key={item}><Linked text={item} /></li>)}
      </ul>
    </div>
  );
}

const headings = { 2: "h2", 3: "h3", 4: "h4" } as const;

function Section({
  section,
  level,
  top,
  number,
  divided = false,
}: {
  section: PolicySection;
  level: 2 | 3 | 4;
  top: boolean;
  number?: number;
  divided?: boolean;
}) {
  const Heading = headings[level];
  return (
    <section
      id={section.id}
      className={`scroll-mt-24 ${divided ? "border-b border-[#e4dfd9] pb-6" : ""}`}
    >
      <Heading
        className={
          top
            ? "text-[23px] leading-[1.2] font-bold tracking-[-0.01em] lg:text-[28px]"
            : "text-lg leading-[1.3] font-bold"
        }
      >
        {number !== undefined && `${String(number).padStart(2, "0")} / `}
        {section.title}
      </Heading>
      {section.content && (
        <div className="mt-3 space-y-3 text-base leading-[1.55] text-muted lg:text-lg lg:leading-[1.55]">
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

/**
 * headingLevel is the level of each top-level section heading. `numbered` adds
 * the "01 / " prefix; `divided` draws the rule under each section.
 */
export function PolicySections({
  policy,
  headingLevel = 2,
  numbered = false,
  divided = numbered,
}: {
  policy: Policy;
  headingLevel?: 2 | 3;
  numbered?: boolean;
  divided?: boolean;
}) {
  return (
    <div className={divided ? "space-y-8" : "space-y-10"}>
      {policy.sections.map((section, i) => (
        <Section
          key={section.id}
          section={section}
          level={headingLevel}
          top
          number={numbered ? i + 1 : undefined}
          divided={divided}
        />
      ))}
    </div>
  );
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
        <div className="mx-auto max-w-6xl px-5 py-5 lg:py-20">
          <div className="max-w-[900px]">{children}</div>
        </div>
      </section>
    </main>
  );
}

/** Hero wording per policy page. Guidelines has its own headline and un-numbered sections. */
const policyHeroes: Record<PolicySlug, { label: string; title?: string; lede?: string; numbered: boolean }> = {
  privacy: { label: "Legal / Privacy", numbered: true },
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
      <PolicySections policy={policy} numbered={hero.numbered} divided />
    </LegalLayout>
  );
}
