import Link from "next/link";
import { footer } from "@/lib/site";

function Column({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/80 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-lavender">
            cheebo.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
            Beyond the feed. Into the conversation.
          </p>
        </div>
        <Column title="Product" links={footer.product} />
        <Column title="Company" links={footer.company} />
        <Column title="Legal" links={footer.legal} />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/60">
          © 2026 Cheebo. Conversations, not a feed.
        </p>
      </div>
    </footer>
  );
}
