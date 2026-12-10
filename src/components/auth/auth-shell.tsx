import Image from "next/image";
import type { ReactNode } from "react";
import { LockIcon } from "@/components/icons";
import { Marker } from "@/components/page-sections";
import { Pill } from "@/components/ui";
import creatorPhoto from "../../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../../public/images/marketing/video-call-photo.png";

const steps = [1, 2] as const;

/** Two short bars showing which of the two sign-in steps this is. */
function StepBars({ step }: { step: (typeof steps)[number] }) {
  return (
    <p className="flex shrink-0 items-center gap-2 text-[13px] leading-none font-semibold whitespace-nowrap text-muted">
      <span>
        Step {step} of {steps.length}
      </span>
      <span aria-hidden="true" className="flex gap-1">
        {steps.map((item) => (
          <span key={item} className={`h-1.5 w-6 rounded-full ${item <= step ? "bg-purple" : "bg-lavender"}`} />
        ))}
      </span>
    </p>
  );
}

const faces = [
  { src: creatorPhoto, position: "object-[50%_18%]" },
  { src: videoCallPhoto, position: "object-[50%_30%]" },
  { src: liveStreamPhoto, position: "object-[52%_30%]" },
];

/** The brand panel: a slim strip under the card on phones, a photo panel beside it on desktop. */
function AuthVisual() {
  return (
    <aside className="relative isolate flex flex-col gap-3 overflow-hidden rounded-[28px] bg-lavender p-4 lg:rounded-[36px] lg:p-7">
      <span aria-hidden="true" className="absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-lime/70 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 size-64 rounded-full bg-pink blur-3xl" />

      <div aria-hidden="true" className="relative hidden min-h-[300px] flex-1 overflow-hidden rounded-3xl bg-plum lg:block">
        <Image
          src={liveStreamPhoto}
          alt=""
          fill
          sizes="36rem"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[50%_25%]"
        />
        <span className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs leading-none font-bold text-white">
          <span className="size-1.5 rounded-full bg-lime" />
          Online
        </span>
        <span className="absolute right-4 bottom-4 rounded-2xl rounded-br-md bg-lime px-3.5 py-2.5 text-sm leading-[1.3] font-medium text-ink shadow-[0_18px_40px_-18px_rgba(32,24,42,0.45)] motion-safe:animate-float">
          Good to see you again.
        </span>
      </div>

      <div className="flex items-center gap-4 rounded-[20px] bg-white p-4 lg:rounded-3xl lg:p-6">
        <div aria-hidden="true" className="flex shrink-0 -space-x-3 lg:hidden">
          {faces.map((face) => (
            <span key={face.src.src} className="relative size-11 overflow-hidden rounded-full bg-plum ring-2 ring-white">
              <Image src={face.src} alt="" fill sizes="2.75rem" className={`object-cover ${face.position}`} />
            </span>
          ))}
        </div>
        <div className="min-w-0">
          <p className="text-xl leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[36px]">Your next hello.</p>
          <p className="mt-1 text-sm leading-[1.45] text-muted lg:mt-3 lg:text-lg">Connect with the people you love.</p>
        </div>
      </div>
    </aside>
  );
}

/** Sign-in card with the brand panel: stacked on phones, side by side on desktop. */
export function AuthShell({
  label,
  title,
  accent,
  copy,
  step,
  children,
}: {
  label: string;
  title: string;
  /** Last word or two of the headline, shown in purple over the lime marker. */
  accent: string;
  copy: string;
  step: (typeof steps)[number];
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid w-full max-w-[32.5rem] gap-4 px-5 lg:max-w-6xl lg:grid-cols-[0.82fr_1fr] lg:items-stretch lg:gap-10 lg:py-2">
      <section className="flex flex-col items-start gap-5 rounded-[30px] bg-white p-6 shadow-[0_30px_60px_-45px_rgba(32,24,42,0.4)] sm:p-8 lg:justify-center xl:p-10">
        <div className="flex w-full items-center justify-between gap-3">
          <Pill className="whitespace-nowrap">{label}</Pill>
          <StepBars step={step} />
        </div>
        <h1 className="isolate text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[44px] xl:text-[52px]">
          {title}{" "}
          <span className="text-purple">
            <Marker>{accent}</Marker>
          </span>
        </h1>
        <p className="text-lg leading-[1.45] text-muted">{copy}</p>
        {children}
        <p className="flex items-center gap-2 text-[13px] leading-[1.45] text-muted">
          <LockIcon className="size-4 shrink-0 text-purple" />
          No password needed, just a one-time code.
        </p>
      </section>
      <AuthVisual />
    </main>
  );
}
