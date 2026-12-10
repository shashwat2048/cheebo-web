import type { ReactNode } from "react";
import Link from "next/link";
import { faqs } from "@/lib/site";

const tones = {
  primary: "bg-purple text-white hover:bg-purple-hover",
  dark: "bg-ink text-white hover:bg-purple",
  light: "bg-white text-ink hover:bg-cream",
  ghost: "bg-white/0 text-ink ring-1 ring-ink/10 hover:bg-white",
  white: "bg-white text-ink hover:bg-cream",
} as const;

export function ButtonLink({
  href,
  children,
  tone = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${tones[tone]} ${className}`}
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

export function FaqList() {
  return (
    <div className="divide-y divide-ink/10 rounded-[28px] bg-white">
      {faqs.map((item) => (
        <details key={item.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold">
            {item.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-ink group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{item.a}</p>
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
