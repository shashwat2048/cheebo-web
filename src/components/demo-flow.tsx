"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheeboLogo } from "@/components/cheebo-logo";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

const steps = [
  {
    title: "Find your people.",
    photo: creatorPhoto,
    alt: "Smiling creator in a lilac top",
    card: "bg-lavender",
    heading: "Maya  •  Discover creators",
    copy: "Choose someone you want to talk to.",
  },
  {
    title: "Make it personal.",
    photo: videoCallPhoto,
    alt: "Smiling creator wearing headphones on a private call",
    card: "bg-lime",
    heading: "● Private call  •  01:24",
    copy: "Capture restricted on supported devices.",
  },
  {
    title: "Join the moment.",
    photo: liveStreamPhoto,
    alt: "Creator smiling on a live stream",
    card: "bg-pink",
    heading: "● LIVE  •  Creator session",
    copy: "Meet the creator and join the conversation.",
  },
] as const;

const action = "w-full rounded-2xl p-4 text-[15px] leading-[1.45] font-bold transition";
// Prev on the first screen and Next on the last have nowhere to go.
const stepDisabled = "disabled:pointer-events-none disabled:opacity-40";

/**
 * The three-screen product demo from the Figma "Product demo" frames (390px).
 * On desktop the same pieces sit in two columns: copy and actions left, photo right.
 */
export function DemoFlow() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const last = index === steps.length - 1;

  const photo = (
    <div className="relative aspect-[342/365] overflow-hidden rounded-3xl lg:rounded-[30px]">
      <Image
        key={index}
        src={step.photo}
        alt={step.alt}
        fill
        sizes="(min-width: 64rem) 30rem, 342px"
        className="object-cover object-[50%_20%]"
      />
    </div>
  );

  return (
    <main className="mx-auto flex w-full max-w-[390px] flex-1 flex-col bg-cream px-6 pt-7 pb-6 lg:max-w-6xl lg:px-5 lg:pt-6 lg:pb-16">
      <Link href="/" className="self-start">
        <CheeboLogo transparent />
      </Link>
      <div className="mt-4 lg:my-auto lg:grid lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-center lg:gap-16 lg:pt-10">
        <div className="flex flex-col gap-4 lg:max-w-md lg:gap-5">
          <div className="flex items-center gap-3">
            <p className="text-xs leading-[1.45] font-bold text-purple uppercase">
              Demo {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </p>
            <span className="flex gap-1.5" aria-hidden="true">
              {steps.map((item, i) => (
                <span key={item.title} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-purple" : "w-1.5 bg-purple/25"}`} />
              ))}
            </span>
          </div>
          <h1 aria-live="polite" className="text-[38px] leading-[1.08] font-extrabold tracking-[-0.03em] lg:text-[62px]">
            {step.title}
          </h1>
          <div className="lg:hidden">{photo}</div>
          <div className={`rounded-3xl p-5 ${step.card}`}>
            <p className="text-lg leading-[1.45] font-bold whitespace-pre-wrap">{step.heading}</p>
            <p className="mt-2 text-[15px] leading-[1.45] text-muted">{step.copy}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
              className={`${action} bg-lavender text-left hover:bg-purple hover:text-white ${stepDisabled}`}
            >
              <span aria-hidden="true">←&nbsp; </span>Prev
            </button>
            <button
              type="button"
              disabled={last}
              onClick={() => setIndex(index + 1)}
              className={`${action} bg-purple text-right text-white hover:bg-purple-hover ${stepDisabled}`}
            >
              Next<span aria-hidden="true"> &nbsp;→</span>
            </button>
          </div>
          <Link href="/" className={`${action} bg-lavender text-left hover:bg-purple hover:text-white`}>
            Back to Cheebo home
          </Link>
        </div>
        <div className="hidden lg:block">{photo}</div>
      </div>
    </main>
  );
}
