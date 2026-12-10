import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Pill, SectionHeading } from "@/components/ui";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

const mediaSizes = "(min-width: 64rem) 17rem, (min-width: 48rem) 45vw, calc(100vw - 5.5rem)";

// Bar heights (px) for the voice waveform, from the Figma audio preview.
const waveform = [12, 20, 32, 16, 40, 25, 45, 28, 40, 16, 32, 20, 12];

function VibeCard({
  index,
  label,
  title,
  copy,
  className,
  children,
}: {
  index: string;
  label: string;
  title: string;
  copy: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <article className={`flex flex-col gap-3.5 rounded-3xl p-6 ${className}`}>
      <Pill tone="white">
        {index} / {label}
      </Pill>
      <h3 className="text-[25px] leading-[1.08] font-extrabold">{title}</h3>
      <p className="text-base leading-[1.45] text-muted">{copy}</p>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

function PhotoMedia({
  src,
  alt,
  badge,
  bar,
  sizes = mediaSizes,
}: {
  src: StaticImageData;
  sizes?: string;
  alt: string;
  badge: ReactNode;
  bar: ReactNode;
}) {
  return (
    <div className="relative h-[150px] overflow-hidden rounded-[18px] bg-ink">
      <Image src={src} alt={alt} sizes={sizes} fill className="object-cover" />
      <div className="absolute top-[9px] left-[9px]">{badge}</div>
      <div className="absolute inset-x-[9px] top-[109px] flex h-8 items-center rounded-xl bg-ink px-[9px] text-[10px] leading-[1.4] font-medium text-white">
        {bar}
      </div>
    </div>
  );
}

const statusPill = "flex h-7 items-center rounded-[14px] px-[9px] text-[11px] leading-[1.4] font-bold";

export function VideoCallPreview() {
  return (
    <PhotoMedia
      src={videoCallPhoto}
      alt="Person wearing headphones on a video call"
      badge={<span className={`${statusPill} w-28 bg-ink text-white`}>Private call</span>}
      bar={
        <span className="flex gap-2">
          <span>Mic</span>
          <span aria-hidden="true">·</span>
          <span>Video</span>
          <span aria-hidden="true">·</span>
          <span>End</span>
        </span>
      }
    />
  );
}

export function AudioCallPreview() {
  return (
    <div className="flex h-[150px] flex-col items-center overflow-hidden rounded-[18px] bg-white pt-3">
      <Image
        src={creatorPhoto}
        alt="Creator on a voice call"
        sizes="3.625rem"
        className="size-[58px] rounded-full object-cover"
      />
      <p className="mt-1.5 text-xs leading-[1.4] font-semibold">On a voice call</p>
      <div className="mt-3 flex h-[45px] items-center gap-1" aria-hidden="true">
        {waveform.map((height, i) => (
          <span key={i} className="w-1 rounded-[2px] bg-purple" style={{ height }} />
        ))}
      </div>
    </div>
  );
}

export function ChatPreview() {
  return (
    <div className="flex h-[150px] flex-col overflow-hidden rounded-[18px] bg-white px-[9px] pt-3 text-[11px] leading-[1.4] font-medium">
      <p className="h-[43px] w-[76%] rounded-xl bg-lavender px-2 pt-2">Hey! How&apos;s your day?</p>
      <p className="mt-[9px] h-[43px] w-[67%] self-end rounded-xl bg-purple px-2 pt-[9px] text-white">
        Pretty good! ♫
      </p>
      <p className="mt-[7px] h-7 rounded-[10px] bg-cream px-2 pt-[5px] text-[10px] font-normal text-muted">
        Say something…
      </p>
    </div>
  );
}

export function LiveStreamPreview({ sizes = mediaSizes }: { sizes?: string }) {
  return (
    <PhotoMedia
      src={liveStreamPhoto}
      alt="Creator smiling at the camera during a live stream"
      sizes={sizes}
      badge={<span className={`${statusPill} w-[66px] bg-lime text-ink`}>● LIVE</span>}
      bar="Join the conversation"
    />
  );
}

export function VibeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-5 lg:py-20">
        <Pill>Find your vibe</Pill>
        <SectionHeading>A little more human.</SectionHeading>
        <p className="text-base leading-[1.45] text-muted lg:text-[19px]">
          Choose how you connect, whenever you&apos;re ready.
        </p>

        <div className="grid gap-7 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          <VibeCard
            index="01"
            label="Video"
            title="Video calls"
            copy="Face-to-face conversations with creators you choose."
            className="bg-lavender"
          >
            <VideoCallPreview />
          </VibeCard>

          <VibeCard
            index="02"
            label="Audio"
            title="Audio calls"
            copy="Just your voice. No camera pressure."
            className="bg-lime"
          >
            <AudioCallPreview />
          </VibeCard>

          <VibeCard
            index="03"
            label="Chat"
            title="Chat"
            copy="Start with a hello and keep the conversation going."
            className="bg-pink"
          >
            <ChatPreview />
          </VibeCard>

          <VibeCard
            index="04"
            label="Live"
            title="Live streams"
            copy="Join creators in the moment and be part of the conversation."
            className="bg-cream"
          >
            <LiveStreamPreview />
          </VibeCard>
        </div>
      </div>
    </section>
  );
}
