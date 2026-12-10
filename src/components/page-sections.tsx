import type { ReactNode } from "react";
import { ButtonLink, Pill } from "@/components/ui";

/*
 * Building blocks shared by the inner marketing pages (Explore, Features, Live,
 * Pricing, Help, Contact, legal). Sizes follow the Figma 1440 / 390 frames:
 * 80px section padding on desktop, 20px on mobile.
 */

const container = "mx-auto max-w-6xl px-5 py-5 lg:py-20";

/** icon renders before the label, e.g. a store logo. */
export type Cta = { href: string; label: string; icon?: ReactNode };

/** Cream hero with copy on the left and a product preview on the right. */
export function SplitHero({
  label,
  title,
  copy,
  cta,
  preview,
}: {
  label: string;
  title: ReactNode;
  copy: ReactNode;
  cta: Cta;
  preview: ReactNode;
}) {
  return (
    <section className="bg-cream">
      <div className={`${container} grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10`}>
        <div className="flex flex-col items-start gap-6 lg:gap-5">
          <Pill>{label}</Pill>
          <h1 className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[48px] xl:text-[56px]">
            {title}
          </h1>
          <p className="text-base leading-[1.45] text-muted lg:text-xl lg:leading-[1.45]">{copy}</p>
          <ButtonLink href={cta.href} size="lg">
            {cta.icon}
            {cta.label}
          </ButtonLink>
        </div>
        {preview}
      </div>
    </section>
  );
}

/** Lime marker stroke under a word or two of a headline. The headline needs the `isolate` class. */
export function Marker({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] -rotate-1 rounded-full bg-lime"
      />
    </span>
  );
}

/** Small white chips with a purple tick, for a row of highlights under a hero. */
export function TickChips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[13px] leading-[1.45] font-semibold">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-ink/5">
          <span aria-hidden="true" className="text-purple">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Cream hero for the main product pages: label, headline, copy and actions on the left,
 * an app visual on the right. Children sit under the actions (highlights, jump links).
 */
export function ShowcaseHero({
  label,
  title,
  copy,
  actions,
  visual,
  children,
}: {
  label: string;
  title: ReactNode;
  copy: ReactNode;
  actions: ReactNode;
  visual: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <Pill>{label}</Pill>
          <h1 className="isolate text-[40px] leading-[1.06] font-extrabold tracking-[-0.03em] text-balance lg:text-[48px] xl:text-[56px]">
            {title}
          </h1>
          <p className="max-w-xl text-lg leading-[1.5] text-muted lg:text-xl lg:leading-[1.5]">{copy}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">{actions}</div>
          {children}
        </div>
        {visual}
      </div>
    </section>
  );
}

/** Lavender hero band used by Help, Contact and the legal pages. */
export function BandHero({
  label,
  title,
  copy,
  children,
}: {
  label: string;
  title: ReactNode;
  copy: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-lavender">
      <div className={`${container} flex flex-col items-start gap-[18px]`}>
        <Pill tone="white">{label}</Pill>
        <h1 className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[62px]">
          {title}
        </h1>
        <div className="max-w-[900px] text-base leading-[1.45] text-muted lg:text-xl lg:leading-[1.45]">
          {copy}
        </div>
        {children}
      </div>
    </section>
  );
}

export type NumberedCard = {
  title: string;
  copy: ReactNode;
  className: string;
  media?: ReactNode;
};

/** White section with a headline and numbered colour cards. */
export function NumberedCards({
  title,
  cards,
  columns = 3,
  tone = "white",
  after,
}: {
  title: string;
  cards: readonly NumberedCard[];
  columns?: 3 | 4;
  tone?: "white" | "cream";
  after?: ReactNode;
}) {
  return (
    <section className={tone === "cream" ? "bg-cream" : "bg-white"}>
      <div className={`${container} flex flex-col gap-6`}>
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[46px]">
          {title}
        </h2>
        <ol
          className={`grid gap-6 md:gap-4 ${columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}
        >
          {cards.map((card, i) => (
            <li key={card.title} className={`flex flex-col gap-3.5 rounded-3xl p-6 ${card.className}`}>
              <Pill tone="white">{String(i + 1).padStart(2, "0")}</Pill>
              <h3 className="text-2xl leading-[1.1] font-extrabold">{card.title}</h3>
              <p className="text-base leading-[1.45] text-muted">{card.copy}</p>
              {card.media && <div className="mt-auto">{card.media}</div>}
            </li>
          ))}
        </ol>
        {after}
      </div>
    </section>
  );
}

/** Lime "Good to know." band. */
export function GoodToKnow({ children }: { children: ReactNode }) {
  return (
    <section className="bg-lime">
      <div className={`${container} flex flex-col gap-4`}>
        <h2 className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[38px]">
          Good to know.
        </h2>
        <p className="text-[15px] leading-[1.45] lg:text-lg lg:leading-[1.45]">{children}</p>
      </div>
    </section>
  );
}

/** Closing call to action. Lavender with a purple button, or purple with a white one. */
export function FinalCta({
  title = "Your next hello starts here.",
  cta,
  tone = "lavender",
}: {
  title?: string;
  cta: Cta;
  tone?: "lavender" | "purple";
}) {
  const purple = tone === "purple";
  return (
    <section className={purple ? "bg-purple text-white" : "bg-lavender"}>
      <div className={`${container} flex flex-col items-start gap-4`}>
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[44px]">
          {title}
        </h2>
        <ButtonLink href={cta.href} size="lg" tone={purple ? "white" : "primary"}>
          {cta.icon}
          {cta.label}
        </ButtonLink>
      </div>
    </section>
  );
}

/** Lavender panel that mimics the app: a "cheebo." top bar, then rows. */
export function AppPreview({
  subtitle,
  children,
  decorative = true,
}: {
  subtitle: string;
  children: ReactNode;
  /** Set to false when the panel holds a real link or other content people should reach. */
  decorative?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3.5 rounded-[30px] bg-lavender p-6" aria-hidden={decorative || undefined}>
      <div className="flex flex-col gap-2 rounded-[18px] bg-white p-4">
        <p className="text-[30px] leading-[1.1] font-extrabold text-purple">cheebo.</p>
        <p className="text-base leading-[1.45] font-bold">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export function AppPreviewRow({
  title,
  caption,
  className = "bg-white",
  children,
}: {
  title: string;
  caption?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-col ${caption ? "gap-2 rounded-[18px] p-4" : "gap-1.5 rounded-2xl p-[15px]"} ${className}`}>
      <p className="text-lg leading-[1.45] font-bold">{title}</p>
      {caption && <p className="text-xs leading-[1.45] text-muted">{caption}</p>}
      {children}
    </div>
  );
}

/** White row with a tick, for the "Privacy controls" style previews. */
export function AppPreviewCheck({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl bg-white p-[15px] text-[15px] leading-[1.45] font-bold">
      <span aria-hidden="true">✓ </span>
      {children}
    </p>
  );
}
