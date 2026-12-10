"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { CheeboLogo } from "@/components/cheebo-logo";
import { nav } from "@/lib/site";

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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="shrink-0" onNavigate={closeMenu}>
          <CheeboLogo transparent />
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-ink/80 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={active ? "font-semibold text-ink" : "hover:text-ink"}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            onNavigate={closeMenu}
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink/80 hover:text-ink sm:inline"
          >
            Log in
          </Link>
          <Link
            href="/download"
            onNavigate={closeMenu}
            className="rounded-full bg-purple px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-hover"
          >
            Get the app
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1">
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-full bg-ink" />
              <span className="h-0.5 w-3 bg-ink" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/5 bg-cream px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block rounded-2xl px-3 py-3 text-lg font-medium hover:bg-white"
                  onNavigate={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/login"
                className="block rounded-2xl px-3 py-3 text-lg font-medium hover:bg-white"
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
