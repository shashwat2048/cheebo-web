"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { CheeboLogo } from "@/components/cheebo-logo";
import { mobileNav, nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-ink/5 bg-cream/90 backdrop-blur-md"
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape") return;
        closeMenu();
        menuButton.current?.focus();
      }}
    >
      <div className="mx-auto flex h-[77px] max-w-6xl items-center justify-between gap-6 px-5 lg:h-20">
        <Link href="/" className="shrink-0" onNavigate={closeMenu}>
          <CheeboLogo transparent />
        </Link>
        <nav className="hidden items-center gap-[18px] text-[15px] leading-[1.45] font-bold text-ink lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active ? "text-purple" : "hover:text-purple"}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className={pathname === "/login" ? "text-purple" : "hover:text-purple"}
          >
            Log in
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/download"
            onNavigate={closeMenu}
            className="hidden rounded-full bg-purple px-5 py-3 text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover sm:inline-flex lg:px-6"
          >
            Get the app <span aria-hidden="true">&nbsp;↗</span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-lavender p-2.5 text-xs leading-[1.45] font-bold text-ink lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden="true">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="max-h-[calc(100dvh-77px)] overflow-y-auto border-t border-ink/5 bg-cream p-6 lg:hidden">
          <p className="px-1 pb-3 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em]">
            Where to?
          </p>
          <ul className="flex flex-col gap-3">
            {mobileNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block rounded-2xl bg-lavender p-4 text-[15px] leading-[1.45] font-bold hover:bg-purple hover:text-white"
                  onNavigate={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/login"
                aria-current={pathname === "/login" ? "page" : undefined}
                className="block rounded-2xl bg-lavender p-4 text-[15px] leading-[1.45] font-bold hover:bg-purple hover:text-white"
                onNavigate={closeMenu}
              >
                Log in
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
