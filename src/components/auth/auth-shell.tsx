import Image from "next/image";
import type { ReactNode } from "react";
import { Pill } from "@/components/ui";
import liveStreamPhoto from "../../../public/images/marketing/live-stream-photo.png";

/** Card on the left, photo panel on the right (desktop only), from the Figma login frames. */
export function AuthShell({
  label,
  title,
  copy,
  children,
}: {
  label: string;
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[0.78fr_1fr] lg:pt-6">
      <section className="flex flex-col items-start gap-5 rounded-[30px] bg-white p-6 lg:p-6">
        <Pill>{label}</Pill>
        <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">
          {title}
        </h1>
        <p className="text-lg leading-[1.45] text-muted">{copy}</p>
        {children}
      </section>
      <aside className="hidden flex-col gap-2.5 rounded-[30px] bg-lavender p-7 lg:flex" aria-hidden="true">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
          <Image src={liveStreamPhoto} alt="" fill sizes="36rem" className="object-cover" />
        </div>
        <div className="rounded-3xl bg-white p-6">
          <p className="text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em]">Your next hello.</p>
          <p className="mt-3 text-lg leading-[1.45] text-muted">Connect with the people you love.</p>
        </div>
      </aside>
    </main>
  );
}
