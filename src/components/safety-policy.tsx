import type { Policy, PolicyBlock, PolicySection } from "@/constants/policies";
import { Pill } from "@/components/ui";

/*
 * The safety policy laid out for scanning instead of reading top to bottom:
 * jump links, then each section as a numbered header over a grid of cards.
 */

function paragraphs(blocks: PolicyBlock[] = []) {
  return blocks.filter((block): block is string => typeof block === "string");
}

function lists(blocks: PolicyBlock[] = []) {
  return blocks.filter((block): block is Exclude<PolicyBlock, string> => typeof block !== "string");
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-muted">
          <span
            aria-hidden="true"
            className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full bg-purple text-[10px] font-bold text-white"
          >
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionHeader({ number, section }: { number: number; section: PolicySection }) {
  return (
    <div className="flex max-w-[760px] flex-col gap-3">
      <Pill>{String(number).padStart(2, "0")}</Pill>
      <h3 id={`${section.id}-title`} className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] lg:text-[34px]">
        {section.title}
      </h3>
      {paragraphs(section.content).map((text) => (
        <p key={text} className="text-base leading-[1.45] text-muted lg:text-lg">
          {text}
        </p>
      ))}
    </div>
  );
}

/** Sections whose cards get a warmer tint, to stand out from the rest. */
const highlighted = new Set(["emergency"]);

function CardSection({ number, section }: { number: number; section: PolicySection }) {
  const tint = highlighted.has(section.id) ? "bg-pink" : "bg-cream";
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      <SectionHeader number={number} section={section} />
      {/* Phones: a swipeable row with the next card peeking in. Tablet and up: a grid. */}
      <ul className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {section.subsections?.map((sub) => (
          <li key={sub.id} id={sub.id} className={`flex w-[82%] shrink-0 snap-start flex-col gap-4 rounded-3xl p-6 md:w-auto ${tint}`}>
            <h4 className="text-lg leading-[1.25] font-extrabold">{sub.title}</h4>
            {lists(sub.content).map((list, i) => (
              <CheckList key={i} items={list.items} />
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Label: value" rows; values that are email addresses become mail links. */
function ContactSection({ number, section }: { number: number; section: PolicySection }) {
  const list = lists(section.content)[0];
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      <div className="rounded-[30px] bg-ink p-6 text-white lg:p-10">
        <div className="flex flex-col gap-3">
          <Pill tone="white">{String(number).padStart(2, "0")}</Pill>
          <h3
            id={`${section.id}-title`}
            className="text-[26px] leading-[1.15] font-extrabold tracking-[-0.02em] lg:text-[34px]"
          >
            {section.title}
          </h3>
          {list?.intro && <p className="text-base leading-[1.45] text-[#dad1e5] lg:text-lg">{list.intro}</p>}
        </div>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list?.items.map((item) => {
            const split = item.indexOf(": ");
            const label = split === -1 ? item : item.slice(0, split);
            const value = split === -1 ? "" : item.slice(split + 2);
            return (
              <div key={item} className="flex flex-col gap-1 rounded-2xl bg-white/[0.07] p-4">
                <dt className="text-xs leading-[1.45] font-bold tracking-wide text-lime uppercase">{label}</dt>
                <dd className="text-[15px] leading-[1.45] font-medium break-words">
                  {value.includes("@") ? (
                    <a href={`mailto:${value}`} className="underline-offset-4 hover:underline">
                      {value}
                    </a>
                  ) : (
                    value.charAt(0).toUpperCase() + value.slice(1)
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

export function SafetyPolicy({ policy }: { policy: Policy }) {
  // The first section is a plain introduction; the rest are numbered.
  const [intro, ...sections] = policy.sections;

  return (
    <div className="flex flex-col gap-14 lg:gap-20">
      <div className="flex flex-col gap-6">
        <p className="rounded-3xl bg-lavender p-6 text-lg leading-[1.5] font-medium lg:p-8 lg:text-xl">
          {paragraphs(intro.content).join(" ")}
        </p>
        <nav aria-label="On this page">
          <p className="text-xs leading-[1.45] font-bold tracking-wide text-muted uppercase">On this page</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-block rounded-full border border-[#e4dfd9] bg-white px-4 py-2 text-sm leading-[1.45] font-semibold transition-colors hover:border-purple hover:text-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {sections.map((section, i) =>
        section.subsections ? (
          <CardSection key={section.id} number={i + 1} section={section} />
        ) : (
          <ContactSection key={section.id} number={i + 1} section={section} />
        ),
      )}
    </div>
  );
}
