import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LiveDot } from "@/components/live-visuals";
import { Pill, SectionHeading } from "@/components/ui";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

const mediaSizes = "(min-width: 64rem) 17rem, (min-width: 48rem) 45vw, calc(100vw - 5.5rem)";

// Bar heights (px) for the voice waveform, from the Figma audio preview.
const waveform = [12, 20, 32, 16, 40, 25, 45, 28, 40, 16, 32, 20, 12];

// Every preview is the same height, so the cards line up along the bottom.
const mediaFrame = "relative h-[176px] overflow-hidden rounded-[18px]";

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.4 2.5h1.8c.8-1.4 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

function VibeCard({
  index,
  label,
  title,
  copy,
  href,
  className,
  children,
}: {
  index: string;
  label: string;
  title: string;
  copy: string;
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <article
      className={`group relative flex flex-col gap-3.5 rounded-3xl p-6 transition duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_24px_48px_-28px_rgba(32,24,42,0.5)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <Pill tone="white">
          {index} / {label}
        </Pill>
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-lg font-bold text-purple transition-transform duration-300 motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      </div>
      <h3 className="text-[25px] leading-[1.08] font-extrabold">
        {/* The link covers the whole card. */}
        <Link href={href} className="after:absolute after:inset-0 after:rounded-3xl">
          {title}
        </Link>
      </h3>
      <p className="text-base leading-[1.45] text-muted">{copy}</p>
      <div className="mt-auto pt-1.5">{children}</div>
    </article>
  );
}

const statusPill = "flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] leading-none font-bold";

export function VideoCallPreview() {
  return (
    <div className={`${mediaFrame} bg-ink`}>
      <Image
        src={videoCallPhoto}
        alt="Person wearing headphones on a video call"
        sizes={mediaSizes}
        fill
        className="object-cover object-[50%_30%]"
      />
      <span className={`${statusPill} absolute top-[9px] left-[9px] bg-ink text-white`}>
        <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
        Private call
      </span>
      <span
        aria-hidden="true"
        className="absolute top-[9px] right-[9px] h-[52px] w-10 overflow-hidden rounded-[10px] bg-plum shadow-[0_8px_18px_-6px_rgba(32,24,42,0.55)] ring-2 ring-white"
      >
        <Image src={creatorPhoto} alt="" fill sizes="3rem" className="object-cover object-[50%_18%]" />
      </span>
      <div className="absolute inset-x-[9px] bottom-[9px] grid grid-cols-3 gap-1.5 rounded-2xl bg-ink p-1.5 text-center text-[10px] leading-none font-semibold text-white">
        <span className="rounded-full bg-white/15 py-2">Mic</span>
        <span className="rounded-full bg-white/15 py-2">Video</span>
        <span className="rounded-full bg-pink py-2 text-ink">End</span>
      </div>
    </div>
  );
}

export function AudioCallPreview() {
  return (
    <div className={`${mediaFrame} flex flex-col items-center bg-white pt-4`}>
      <span className="relative grid size-[64px] place-items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-lavender motion-safe:animate-ping motion-safe:[animation-duration:2.6s]"
        />
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-lavender" />
        <Image
          src={creatorPhoto}
          alt="Creator on a voice call"
          sizes="3.5rem"
          className="relative size-[54px] rounded-full object-cover"
        />
      </span>
      <p className="mt-2 text-xs leading-[1.4] font-bold">On a voice call</p>
      <div className="mt-2.5 flex h-[45px] items-center gap-1" aria-hidden="true">
        {waveform.map((height, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-purple motion-safe:animate-wave"
            style={{ height, animationDelay: `${(i % 5) * -0.26}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export function ChatPreview() {
  return (
    <div className={`${mediaFrame} flex flex-col gap-2 bg-white p-2.5 text-xs leading-[1.35] font-medium`}>
      <p className="w-fit rounded-2xl rounded-bl-md bg-lavender px-3 py-2">Hey! How&apos;s your day?</p>
      <p className="w-fit self-end rounded-2xl rounded-br-md bg-purple px-3 py-2 text-white">Pretty good! ♫</p>
      <span aria-hidden="true" className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-lavender px-3 py-2.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-purple motion-safe:animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </span>
      <div className="mt-auto flex items-center gap-1.5" aria-hidden="true">
        <span className="flex h-8 flex-1 items-center rounded-full bg-cream px-3 text-[11px] font-normal text-muted">
          Say something…
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-purple text-sm font-bold text-white">→</span>
      </div>
    </div>
  );
}

export function LiveStreamPreview({ sizes = mediaSizes }: { sizes?: string }) {
  return (
    <div className={`${mediaFrame} bg-ink`}>
      <Image
        src={liveStreamPhoto}
        alt="Creator smiling at the camera during a live stream"
        sizes={sizes}
        fill
        className="object-cover object-[52%_30%]"
      />
      <span className={`${statusPill} absolute top-[9px] left-[9px] bg-lime font-extrabold tracking-wide text-ink`}>
        <LiveDot />
        LIVE
      </span>
      <span aria-hidden="true" className="absolute right-[18px] bottom-11 text-pink motion-safe:animate-rise">
        <Heart className="size-5" />
      </span>
      <span
        aria-hidden="true"
        className="absolute right-[26px] bottom-11 text-lime motion-safe:animate-rise motion-safe:[animation-delay:1.6s]"
      >
        <Heart className="size-4" />
      </span>
      <div className="absolute inset-x-[9px] bottom-[9px] flex items-center gap-1.5">
        <span className="flex h-9 flex-1 items-center rounded-full bg-ink px-3 text-[11px] leading-none font-medium text-white">
          Join the conversation
        </span>
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-purple">
          <Heart className="size-4" />
        </span>
      </div>
    </div>
  );
}

export function VibeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-12 lg:gap-9 lg:py-20">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <Pill>Find your vibe</Pill>
            <SectionHeading className="isolate">
              A little more{" "}
              <span className="relative inline-block text-purple">
                human.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] -rotate-1 rounded-full bg-lime"
                />
              </span>
            </SectionHeading>
            <p className="text-base leading-[1.45] text-muted lg:text-[19px]">
              Choose how you connect, whenever you&apos;re ready.
            </p>
          </div>
          <Link
            href="/products"
            className="-my-2 inline-flex items-center gap-1.5 self-start py-2 text-[15px] font-bold text-purple hover:text-purple-hover lg:self-auto"
          >
            See all features <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          <VibeCard
            index="01"
            label="Video"
            title="Video calls"
            copy="Face-to-face conversations with creators you choose."
            href="/products#video"
            className="bg-lavender"
          >
            <VideoCallPreview />
          </VibeCard>

          <VibeCard
            index="02"
            label="Audio"
            title="Audio calls"
            copy="Just your voice. No camera pressure."
            href="/products#audio"
            className="bg-lime"
          >
            <AudioCallPreview />
          </VibeCard>

          <VibeCard
            index="03"
            label="Chat"
            title="Chat"
            copy="Start with a hello and keep the conversation going."
            href="/products#chat"
            className="bg-pink"
          >
            <ChatPreview />
          </VibeCard>

          <VibeCard
            index="04"
            label="Live"
            title="Live streams"
            copy="Join creators in the moment and be part of the conversation."
            href="/products#live"
            className="bg-cream"
          >
            <LiveStreamPreview />
          </VibeCard>
        </div>
      </div>
    </section>
  );
}
