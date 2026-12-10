import Link from "next/link";
import { CheeboLogo } from "@/components/cheebo-logo";
import { footer } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-5 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <CheeboLogo />
            <p className="text-lg leading-[1.45] font-medium text-white">
              Good conversations. Real connections.
            </p>
            <p className="max-w-xs text-[15px] leading-[1.6] text-[#b9afc4]">
              Video calls, voice, chat, and live streams with people you choose —
              not another feed to scroll.
            </p>
          </div>

          {/* Link columns */}
          {footer.map((column, i) => (
            <nav
              key={column.title}
              aria-labelledby={`footer-heading-${i}`}
              // On the two-column mobile grid, the last column spans the full row.
              className={i === footer.length - 1 ? "col-span-2 sm:col-span-1" : undefined}
            >
              <h2
                id={`footer-heading-${i}`}
                className="text-base leading-[1.45] font-semibold text-white"
              >
                {column.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3 text-[15px] leading-[1.45] font-medium text-[#dad1e5]">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-sm transition-colors hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-[1.45] text-[#b9afc4] sm:flex-row sm:items-center sm:justify-between">
          <p>© Cheebo. All rights reserved.</p>
          <p>Made for meaningful connections.</p>
        </div>
      </div>
    </footer>
  );
}
