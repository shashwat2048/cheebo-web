import Image from "next/image";
import type { ReactNode } from "react";
import creatorPortrait from "../../public/images/marketing/creator-portrait.png";
import liveStream from "../../public/images/marketing/live-stream.png";
import videoCall from "../../public/images/marketing/video-call.png";

const mediaSizes = "(min-width: 80rem) 15rem, (min-width: 48rem) 45vw, calc(100vw - 5rem)";

// Bar heights (px) for the voice waveform, symmetric around the centre.
const waveform = [14, 22, 32, 18, 40, 52, 30, 18, 44, 32, 18, 40, 26, 16, 12];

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
    <article className={`flex flex-col rounded-[28px] p-6 sm:p-7 ${className}`}>
      <span className="self-start rounded-full bg-white px-4 py-2 text-sm font-semibold tracking-tight text-purple uppercase">
        {index} / {label}
      </span>
      <h3 className="mt-5 text-3xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
        {copy}
      </p>
      <div className="mt-auto pt-6">{children}</div>
    </article>
  );
}

function PhotoMedia({
  src,
  alt,
  badge,
  bar,
}: {
  src: typeof videoCall;
  alt: string;
  badge: ReactNode;
  bar: ReactNode;
}) {
  return (
    <div className="relative h-44 overflow-hidden rounded-3xl bg-ink">
      <Image src={src} alt={alt} sizes={mediaSizes} fill className="object-cover" />
      <div className="absolute top-3 left-3">{badge}</div>
      <div className="absolute inset-x-3 bottom-3 rounded-full bg-ink px-4 py-2.5 text-sm text-white">
        {bar}
      </div>
    </div>
  );
}

export function VibeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <span className="inline-block rounded-full bg-lavender px-4 py-2 text-sm font-semibold tracking-tight text-purple uppercase">
          Find your vibe
        </span>
        <h2 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">
          A little more human.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">
          Choose how you connect, whenever you&apos;re ready.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <VibeCard
            index="01"
            label="Video"
            title="Video calls"
            copy="Face-to-face conversations with creators you choose."
            className="bg-lavender"
          >
            <PhotoMedia
              src={videoCall}
              alt="Person wearing headphones on a video call"
              badge={
                <span className="rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white">
                  Private call
                </span>
              }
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
          </VibeCard>

          <VibeCard
            index="02"
            label="Audio"
            title="Audio calls"
            copy="Just your voice. No camera pressure."
            className="bg-lime"
          >
            <div className="flex h-44 flex-col items-center justify-center rounded-3xl bg-white px-4">
              <Image
                src={creatorPortrait}
                alt="Creator on a voice call"
                sizes="3.5rem"
                className="h-14 w-14 rounded-full object-cover object-top"
              />
              <p className="mt-2 text-sm font-semibold">On a voice call</p>
              <div className="mt-3 flex h-14 items-center gap-1.5" aria-hidden="true">
                {waveform.map((height, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-full bg-purple"
                    style={{ height }}
                  />
                ))}
              </div>
            </div>
          </VibeCard>

          <VibeCard
            index="03"
            label="Chat"
            title="Chat"
            copy="Start with a hello and keep the conversation going."
            className="bg-pink"
          >
            <div className="flex h-44 flex-col justify-between gap-2 rounded-3xl bg-white p-3">
              <p className="mr-8 rounded-2xl bg-lavender px-3.5 py-2.5 text-sm">
                Hey! How&apos;s your day?
              </p>
              <p className="ml-8 rounded-2xl bg-purple px-3.5 py-2.5 text-sm text-white">
                Pretty good! ♫
              </p>
              <p className="rounded-full bg-cream px-3.5 py-2 text-xs text-muted">
                Say something…
              </p>
            </div>
          </VibeCard>

          <VibeCard
            index="04"
            label="Live"
            title="Live streams"
            copy="Join creators in the moment and be part of the conversation."
            className="bg-cream"
          >
            <PhotoMedia
              src={liveStream}
              alt="Creator smiling at the camera during a live stream"
              badge={
                <span className="flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-sm font-semibold text-ink">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  LIVE
                </span>
              }
              bar="Join the conversation"
            />
          </VibeCard>
        </div>
      </div>
    </section>
  );
}
