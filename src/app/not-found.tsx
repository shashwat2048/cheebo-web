import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ButtonLink, Pill } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center bg-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-[18px] px-5 py-16 lg:py-28">
          <Pill>Error 404</Pill>
          <h1 className="text-[38px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[62px]">
            This page <span className="text-purple">left the room.</span>
          </h1>
          <p className="max-w-xl text-base leading-[1.45] text-muted lg:text-xl lg:leading-[1.45]">
            The link doesn&apos;t match a Cheebo page. It may have moved, or the address may be mistyped.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg">Back to home</ButtonLink>
            <ButtonLink href="/explore" tone="white" size="lg">Explore creators</ButtonLink>
            <ButtonLink href="/help" tone="white" size="lg">Get help</ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
