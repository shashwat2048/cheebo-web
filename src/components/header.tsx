"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheeboLogo } from "@/components/cheebo-logo";
import { getAuthToken } from "@/lib/biffle/session";
import { clearLinkrunnerUser } from "@/lib/linkrunner";
import { signOut } from "@/lib/session-actions";
import { mobileNav, nav } from "@/lib/site";

const subscribeToNothing = () => () => {};

/**
 * Whether a login token is stored. The header is prerendered signed-out, so the
 * cookie is only read in the browser; it is re-read on every navigation.
 */
function useSignedIn() {
  return useSyncExternalStore(subscribeToNothing, () => Boolean(getAuthToken()), () => false);
}

export function Header() {
  const pathname = usePathname();
  const signedIn = useSignedIn();
  const account = signedIn ? { href: "/coins", label: "Buy coins" } : { href: "/login", label: "Log in" };
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountMenu = useRef<HTMLDivElement>(null);

  // The account dropdown closes on a click or tap anywhere outside it.
  useEffect(() => {
    if (!accountOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!accountMenu.current?.contains(event.target as Node)) setAccountOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [accountOpen]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-ink/5 bg-cream/90 backdrop-blur-md lg:static lg:border-b-0 lg:bg-cream lg:backdrop-blur-none"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setAccountOpen(false);
        if (!open) return;
        closeMenu();
        menuButton.current?.focus();
      }}
    >
      <div className="mx-auto flex h-[77px] max-w-6xl items-center justify-between gap-6 px-5 lg:h-24">
        <Link href="/" className="shrink-0" onNavigate={closeMenu}>
          <CheeboLogo transparent />
        </Link>
        <nav className="hidden items-center gap-7 text-[17px] leading-[1.45] font-bold text-ink lg:flex">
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
        </nav>
        <div className="flex items-center gap-2 lg:gap-5">
          {!signedIn && (
            <Link
              href="/login"
              aria-current={pathname === "/login" ? "page" : undefined}
              className="hidden text-[17px] leading-[1.45] font-bold hover:text-purple lg:inline"
            >
              Log in
            </Link>
          )}
          <Link
            href="/download"
            onNavigate={closeMenu}
            className="hidden rounded-full bg-purple px-5 py-3 text-[15px] leading-[1.45] font-bold text-white transition hover:bg-purple-hover sm:inline-flex lg:px-6 lg:py-[17px]"
          >
            Get the app
          </Link>
          {signedIn && (
            <div ref={accountMenu} className="relative hidden lg:block">
              <button
                type="button"
                aria-label="Account menu"
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen((value) => !value)}
                className="grid size-14 place-items-center rounded-full bg-ink text-white transition hover:bg-purple"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>
              {accountOpen && (
                <div className="absolute top-full right-0 z-50 mt-3 w-56 rounded-3xl bg-white p-2 text-[15px] leading-[1.45] font-bold shadow-[0_11px_30px_rgba(28,15,56,0.15)]">
                  <p className="px-4 pt-3 pb-2 text-xs text-muted uppercase">Account</p>
                  <Link
                    href="/coins"
                    onNavigate={() => setAccountOpen(false)}
                    className="block rounded-2xl px-4 py-3 hover:bg-lavender"
                  >
                    Buy coins
                  </Link>
                  <form action={signOut} onSubmit={clearLinkrunnerUser}>
                    <button type="submit" className="block w-full rounded-2xl px-4 py-3 text-left hover:bg-pink">
                      Log out
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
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
                href={account.href}
                aria-current={pathname === account.href ? "page" : undefined}
                className="block rounded-2xl bg-lavender p-4 text-[15px] leading-[1.45] font-bold hover:bg-purple hover:text-white"
                onNavigate={closeMenu}
              >
                {account.label}
              </Link>
            </li>
            {signedIn ? (
              <li>
                <form action={signOut} onSubmit={clearLinkrunnerUser}>
                  <button
                    type="submit"
                    className="block w-full rounded-2xl bg-lavender p-4 text-left text-[15px] leading-[1.45] font-bold hover:bg-purple hover:text-white"
                  >
                    Log out
                  </button>
                </form>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
