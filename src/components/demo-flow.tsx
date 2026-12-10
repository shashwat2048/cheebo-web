"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheeboLogo } from "@/components/cheebo-logo";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";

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
    photo: creatorPhoto,
    alt: "Smiling creator on a private call",
    card: "bg-lime",
    heading: "● Private call  •  01:24",
    copy: "Capture restricted on supported Android devices.",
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

const action = "w-full rounded-2xl p-4 text-left text-[15px] leading-[1.45] font-bold transition";

/** The three-screen product demo from the Figma "Product demo" frames. */
export function DemoFlow() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const last = index === steps.length - 1;

  return (
    <main className="mx-auto flex w-full max-w-[390px] flex-1 flex-col gap-4 bg-cream px-6 pt-7 pb-6">
      <Link href="/" className="self-start">
        <CheeboLogo transparent />
      </Link>
      <p className="text-xs leading-[1.45] font-bold text-purple uppercase">
        Demo {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
      </p>
      <h1 aria-live="polite" className="text-[38px] leading-[1.08] font-extrabold tracking-[-0.03em]">
        {step.title}
      </h1>
      <div className="relative aspect-[342/365] overflow-hidden rounded-3xl">
        <Image
          key={index}
          src={step.photo}
          alt={step.alt}
          fill
          sizes="342px"
          preload={index === 0}
          className="object-cover object-[50%_20%]"
        />
      </div>
      <div className={`rounded-3xl p-5 ${step.card}`}>
        <p className="text-lg leading-[1.45] font-bold whitespace-pre-wrap">{step.heading}</p>
        <p className="mt-2 text-[15px] leading-[1.45] text-muted">{step.copy}</p>
      </div>
      <button
        type="button"
        onClick={() => setIndex(last ? 0 : index + 1)}
        className={`${action} bg-purple text-white hover:bg-purple-hover`}
      >
        {last ? "Replay demo" : "Next demo"}
      </button>
      <Link href="/" className={`${action} bg-lavender hover:bg-purple hover:text-white`}>
        Back to Cheebo home
      </Link>
    </main>
  );
}
