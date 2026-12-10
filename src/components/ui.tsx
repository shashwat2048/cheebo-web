import type { ReactNode } from "react";
import Link from "next/link";
import { faqs } from "@/lib/site";

const tones = {
  primary: "bg-purple text-white hover:bg-purple-hover",
  dark: "bg-ink text-white hover:bg-plum",
  light: "bg-white text-ink hover:bg-cream",
  ghost: "bg-white/0 text-ink ring-1 ring-ink/10 hover:bg-white",
  white: "bg-white text-ink hover:bg-cream",
  lime: "bg-lime text-ink hover:bg-white",
} as const;

const sizes = {
  md: "px-5 py-3 text-sm font-semibold",
  lg: "px-6 py-[17px] text-[15px] leading-[1.45] font-bold",
  lgEven: "p-[18px] text-[15px] leading-[1.45] font-bold",
} as const;

export function ButtonLink({
  href,
  children,
  tone = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition ${sizes[size]} ${tones[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] text-purple uppercase">
      {children}
    </p>
  );
}

/** Text input / select style from the Figma form fields. */
export const fieldClass =
  "h-14 w-full rounded-[14px] border border-[#e4dfd9] bg-cream px-4 text-[15px] leading-[1.45] placeholder:text-muted focus:border-purple focus:outline-none disabled:opacity-60";

/** Select version of the field: native arrow replaced by a chevron that sits inside the padding. */
export const selectClass = `${fieldClass} field-select`;

export const fieldLabelClass = "text-[15px] leading-[1.45] font-bold";

/** The Figma primary button (56px tall purple pill), for <button> and plain <a>. Links use ButtonLink size="lg". */
export const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-purple px-6 py-[17px] text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover disabled:opacity-50";

const pillTones = {
  lavender: "bg-lavender text-purple",
  white: "bg-white text-purple",
  lime: "bg-lime text-ink",
  plain: "bg-white text-ink",
} as const;

/** Small uppercase label used above section headings and inside cards. */
export function Pill({
  children,
  tone = "lavender",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof pillTones;
  className?: string;
}) {
  return (
    <span
      className={`inline-block self-start rounded-full p-2.5 text-xs leading-[1.45] font-bold uppercase ${pillTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/** Section headline: 36px on mobile, 52px on desktop. */
export function SectionHeading({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className={`text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function FaqList({
  items = faqs,
}: {
  items?: readonly { q: string; a: string }[];
}) {
  return (
    <div className="flex flex-col gap-5">
      {items.map((item) => (
        <details key={item.q} className="group rounded-2xl bg-cream p-[18px]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg leading-[1.45] font-bold">
            {item.q}
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xl leading-none font-medium text-purple transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-base leading-[1.45] text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

const portraitColors = ["var(--pink)", "var(--lavender)", "var(--lime)", "var(--cream)"];

export function Portrait({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const color = portraitColors[name.charCodeAt(0) % portraitColors.length] ?? "var(--lavender)";
  return (
    <div
      className={`grid place-items-center font-semibold text-ink ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, var(--white), ${color} 42%, color-mix(in srgb, ${color}, var(--purple) 30%))`,
      }}
      aria-hidden="true"
    >
      <span className="text-3xl">{name.slice(0, 1)}</span>
    </div>
  );
}
