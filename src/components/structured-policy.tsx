import type { PolicyBlock, PolicySection } from "@/constants/policies";
import { Pill } from "@/components/ui";

/*
 * Policy text laid out for scanning rather than reading top to bottom. Shared by
 * the legal pages:
 *  - a lavender introduction and "On this page" jump links (long documents only)
 *  - plain sections as numbered cards in a grid
 *  - sections with a few sub-topics as a card row (swipeable on phones)
 *  - sections with many sub-topics as tap-to-expand rows
 */

/** Text with any email address turned into a mailto link. */
export function Linked({ text, linkClassName = "text-purple hover:text-purple-hover" }: { text: string; linkClassName?: string }) {
  return text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/).map((part, index) =>
    index % 2 ? (
      <a key={index} href={`mailto:${part}`} className={`font-semibold break-words ${linkClassName}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** A list with purple dots. Dots, not ticks: many of these items are prohibitions or legal clauses. */
function BulletList({ items, linkClassName }: { items: readonly string[]; linkClassName?: string }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-purple" />
          <span className="min-w-0">
            <Linked text={item} linkClassName={linkClassName} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Paragraphs and lists of one section. `strong` is the colour of a list's lead-in line. */
function Blocks({
  blocks = [],
  strong = "text-ink",
  linkClassName,
}: {
  blocks?: readonly PolicyBlock[];
  strong?: string;
  linkClassName?: string;
}) {
  return blocks.map((block, index) =>
    typeof block === "string" ? (
      <p key={index}>
        <Linked text={block} linkClassName={linkClassName} />
      </p>
    ) : (
      <div key={index} className="flex flex-col gap-3">
        {block.intro && (
          <p className={`font-semibold ${strong}`}>
            <Linked text={block.intro} linkClassName={linkClassName} />
          </p>
        )}
        <BulletList items={block.items} linkClassName={linkClassName} />
      </div>
    ),
  );
}

const number = (n: number) => String(n).padStart(2, "0");

/** `n` is the section number shown in the pill; undefined for documents that number their own headings. */
type Numbered = { section: PolicySection; n?: number };
type Level = 2 | 3;
const headingTags = { 2: "h2", 3: "h3", 4: "h4" } as const;

/** A section with no sub-topics: one card. The contact section is dark, as on the Safety page. */
function CardSection({ section, n, level, className = "" }: Numbered & { level: Level; className?: string }) {
  const Heading = headingTags[level];
  const dark = section.id === "contact";
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className={`flex scroll-mt-24 flex-col gap-4 rounded-3xl p-6 lg:p-8 ${dark ? "bg-ink text-white" : "bg-cream"} ${className}`}
    >
      {n !== undefined && <Pill tone="white">{number(n)}</Pill>}
      <Heading id={`${section.id}-title`} className="text-[22px] leading-[1.2] font-extrabold tracking-[-0.01em] lg:text-[26px]">
        {section.title}
      </Heading>
      <div className={`flex flex-col text-base leading-[1.55] ${dark ? "gap-1.5 text-[#dad1e5]" : "gap-4 text-muted"}`}>
        <Blocks
          blocks={section.content}
          strong={dark ? "text-white" : "text-ink"}
          linkClassName={dark ? "text-lime hover:text-white" : undefined}
        />
      </div>
    </section>
  );
}

/** A section with sub-topics: a header, then cards (up to three) or expandable rows (more). */
function TopicSection({ section, n, level }: Numbered & { level: Level }) {
  const Heading = headingTags[level];
  const SubHeading = headingTags[(level + 1) as 3 | 4];
  const subsections = section.subsections ?? [];

  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      <div className="flex max-w-[760px] flex-col gap-3">
        {n !== undefined && <Pill>{number(n)}</Pill>}
        <Heading id={`${section.id}-title`} className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] lg:text-[34px]">
          {section.title}
        </Heading>
        {section.content && section.content.length > 0 && (
          <div className="flex flex-col gap-3 text-base leading-[1.5] text-muted lg:text-lg">
            <Blocks blocks={section.content} />
          </div>
        )}
      </div>

      {subsections.length <= 3 ? (
        // Phones: a swipeable row with the next card peeking in. Tablet and up: a grid.
        <ul className={`-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:gap-4 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden ${subsections.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {subsections.map((sub) => (
            <li key={sub.id} id={sub.id} className="flex w-[82%] shrink-0 snap-start flex-col gap-4 rounded-3xl bg-cream p-6 md:w-auto">
              <SubHeading className="text-lg leading-[1.25] font-extrabold">{sub.title}</SubHeading>
              <div className="flex flex-col gap-3 text-[15px] leading-[1.55] text-muted">
                <Blocks blocks={sub.content} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 grid gap-3 lg:grid-cols-2 lg:items-start">
          {subsections.map((sub) => (
            <details key={sub.id} id={sub.id} className="group scroll-mt-24 rounded-2xl bg-cream p-[18px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <SubHeading className="text-base leading-[1.4] font-bold lg:text-lg">{sub.title}</SubHeading>
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xl leading-none font-medium text-purple transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="mt-3 flex flex-col gap-3 text-[15px] leading-[1.55] text-muted">
                <Blocks blocks={sub.content} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}

/** Runs of plain sections share a grid; a section with sub-topics stands on its own. */
function group(sections: readonly Numbered[]) {
  const groups: Numbered[][] = [];
  for (const item of sections) {
    const last = groups.at(-1);
    if (!item.section.subsections && last && !last[0].section.subsections) last.push(item);
    else groups.push([item]);
  }
  return groups;
}

export function StructuredPolicy({
  sections: all,
  columns = 2,
  headingLevel = 2,
  numbered = true,
  introId = "introduction",
}: {
  sections: readonly PolicySection[];
  /** Widest grid for plain sections. Three suits short sections. */
  columns?: 2 | 3;
  headingLevel?: Level;
  /** Show the "01" pills. Off for documents whose headings carry their own numbers. */
  numbered?: boolean;
  /** Id of the opening section to show as the lavender lead-in. */
  introId?: string;
}) {
  const intro = all[0]?.id === introId ? all[0] : undefined;
  const sections = (intro ? all.slice(1) : all).map((section, i) => ({ section, n: numbered ? i + 1 : undefined }));
  const showJumpLinks = sections.length >= 6;

  return (
    <div className="flex flex-col gap-10 lg:gap-16">
      {(intro || showJumpLinks) && (
        <div className="flex flex-col gap-6">
          {intro && (
            <div className="flex flex-col gap-3 rounded-3xl bg-lavender p-6 text-[17px] leading-[1.5] font-medium lg:p-8 lg:text-xl">
              <Blocks blocks={intro.content} />
            </div>
          )}
          {showJumpLinks && (
            <nav aria-label="On this page">
              <p className="text-xs leading-[1.45] font-bold tracking-wide text-muted uppercase">On this page</p>
              {/* Phones: one row that scrolls sideways. Tablet and up: wraps. */}
              <ul className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
                {sections.map(({ section }) => (
                  <li key={section.id} className="shrink-0">
                    <a
                      href={`#${section.id}`}
                      className="inline-block rounded-full border border-[#e4dfd9] bg-white px-4 py-2 text-sm leading-[1.45] font-semibold whitespace-nowrap transition-colors hover:border-purple hover:text-purple"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      )}

      {group(sections).map((items) =>
        items[0].section.subsections ? (
          <TopicSection key={items[0].section.id} {...items[0]} level={headingLevel} />
        ) : (
          <div
            key={items[0].section.id}
            className={`grid gap-4 ${items.length > 1 ? `md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}` : ""}`}
          >
            {items.map((item, i) => (
              <CardSection
                key={item.section.id}
                {...item}
                level={headingLevel}
                // In a two-column grid, a leftover last card takes the full row.
                className={columns === 2 && items.length % 2 === 1 && i === items.length - 1 ? "md:col-span-2" : ""}
              />
            ))}
          </div>
        ),
      )}
    </div>
  );
}
