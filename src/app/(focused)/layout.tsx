import Link from "next/link";
import { CheeboLogo } from "@/components/cheebo-logo";
import { Linkrunner } from "@/components/linkrunner";

/** Minimal chrome for sign-in steps: logo, a way back, and a one-line footer. */
export default function FocusedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-cream">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 lg:py-6">
        <Link href="/">
          <CheeboLogo transparent />
        </Link>
        <Link href="/" className="text-[15px] leading-[1.45] text-muted hover:text-ink lg:text-lg">
          <span aria-hidden="true">← </span>Back to Cheebo
        </Link>
      </header>
      <div className="flex flex-1 flex-col lg:justify-center">{children}</div>
      <footer className="mx-auto w-full max-w-6xl px-5 pt-6 pb-8 text-[15px] leading-[1.45] text-muted lg:pb-14">
        © Cheebo · A Sofnics Tech Labs Pvt. Ltd. product ·{" "}
        <Link href="/legal/privacy" className="hover:text-ink">Privacy</Link> ·{" "}
        <Link href="/legal/terms" className="hover:text-ink">Terms</Link>
      </footer>
      <Linkrunner token={process.env.LINKRUNNER_WEB_TOKEN?.trim() || undefined} />
    </div>
  );
}
