import Image from "next/image";
import type { ReactNode } from "react";
import { LiveDot } from "@/components/live-visuals";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

/*
 * Illustrative app visuals for the Features page. Each exported visual is one picture to
 * assistive tech (role="img" with a label); everything inside it is decoration, and the
 * page copy carries the meaning. Motion is small, and off for visitors who ask for less.
 */

// Bar heights as a share of the waveform's height; neighbours move out of step.
const waveform = [25, 45, 70, 40, 90, 60, 100, 65, 90, 40, 70, 45, 25];

function Waveform({ className = "h-9 gap-1", bar = "w-1" }: { className?: string; bar?: string }) {
  return (
    <span className={`flex items-center ${className}`}>
      {waveform.map((height, i) => (
        <span
          key={i}
          className={`rounded-full bg-purple motion-safe:animate-wave ${bar}`}
          style={{ height: `${height}%`, animationDelay: `${(i % 5) * -0.26}s` }}
        />
      ))}
    </span>
  );
}

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.4 2.5h1.8c.8-1.4 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

function LiveBadge() {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1.5 text-[11px] leading-none font-extrabold tracking-wide text-ink">
      <LiveDot />
      LIVE
    </span>
  );
}

function TypingDots() {
  return (
    <span className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-lavender px-3 py-2.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-purple motion-safe:animate-pulse"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </span>
  );
}

/** A private video call: the creator, your own camera in the corner, and the call controls. */
function VideoCallTile({ className = "", sizes, large = false }: { className?: string; sizes: string; large?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-plum ${large ? "rounded-[26px]" : "rounded-[22px]"} ${className}`}>
      <Image src={creatorPhoto} alt="" fill sizes={sizes} className="object-cover object-[30%_18%]" />
      <span
        className={`absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-ink leading-none font-bold text-white ${large ? "px-3 py-2 text-xs" : "px-2 py-1.5 text-[10px] sm:px-2.5 sm:text-[11px]"}`}
      >
        <span className="size-1.5 rounded-full bg-lime" />
        Private call
      </span>
      <span
        className={`absolute top-2.5 right-2.5 overflow-hidden rounded-xl bg-plum shadow-[0_8px_18px_-6px_rgba(32,24,42,0.55)] ring-2 ring-white ${large ? "h-24 w-[72px]" : "h-14 w-10 sm:h-16 sm:w-12"}`}
      >
        <Image src={videoCallPhoto} alt="" fill sizes="5rem" className="object-cover" />
      </span>
      <div className={`absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-ink text-white ${large ? "p-3.5" : "p-2.5"}`}>
        <p className={`font-bold ${large ? "text-base" : "text-[13px]"}`}>
          Mira <span className="font-medium text-white/70 tabular-nums">· 01:24</span>
        </p>
        <div className={`mt-2 grid grid-cols-3 gap-1.5 text-center font-semibold ${large ? "text-xs" : "text-[10px]"}`}>
          <span className="rounded-full bg-white/15 py-1.5">Mic</span>
          <span className="rounded-full bg-white/15 py-1.5">Video</span>
          <span className="rounded-full bg-pink py-1.5 text-ink">End</span>
        </div>
      </div>
    </div>
  );
}

function Blobs() {
  return (
    <>
      <span className="absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-lime/70 blur-3xl" />
      <span className="absolute -bottom-20 -left-10 -z-10 size-64 rounded-full bg-pink blur-3xl" />
    </>
  );
}

/** Hero: the four ways to connect, side by side. */
export function FeaturesHeroVisual() {
  return (
    <div
      role="img"
      aria-label="Cheebo app preview with a private video call, a voice call, a live stream and a chat"
      className="relative isolate overflow-hidden rounded-[36px] bg-lavender p-4 sm:p-6"
    >
      <Blobs />
      <div className="mx-auto grid max-w-[30rem] grid-cols-[1.15fr_1fr] gap-3 lg:max-w-none">
        <VideoCallTile
          className="row-span-2 min-h-[300px] shadow-[0_30px_60px_-30px_rgba(32,24,42,0.55)] lg:min-h-[350px]"
          sizes="(min-width: 64rem) 16rem, 14rem"
        />

        <div className="flex flex-col items-center justify-center gap-2 rounded-[22px] bg-white px-3 py-4">
          <Image src={creatorPhoto} alt="" sizes="3rem" className="size-11 rounded-full object-cover" />
          <p className="text-xs leading-none font-bold">On a voice call</p>
          <Waveform className="h-8 gap-[3px] sm:gap-1" />
        </div>

        <div className="relative min-h-[140px] overflow-hidden rounded-[22px] bg-plum">
          <Image src={liveStreamPhoto} alt="" fill sizes="14rem" className="object-cover object-[52%_30%]" />
          <span className="absolute top-2.5 left-2.5">
            <LiveBadge />
          </span>
          <span className="absolute right-4 bottom-3 text-pink motion-safe:animate-rise">
            <Heart className="size-5" />
          </span>
          <span className="absolute right-2.5 bottom-2.5 grid size-8 place-items-center rounded-full bg-white text-purple">
            <Heart className="size-4" />
          </span>
        </div>

        <div className="col-span-2 flex flex-col gap-2 rounded-[22px] bg-white p-3.5 text-[13px] leading-[1.35] font-medium">
          <p className="flex items-center gap-2 text-[11px] leading-none font-extrabold tracking-[0.06em] text-purple">
            <Image src={creatorPhoto} alt="" sizes="2rem" className="size-6 rounded-full object-cover" />
            MIRA · CHAT
          </p>
          <p className="w-fit rounded-2xl rounded-bl-md bg-lavender px-3 py-2">Hey! How&apos;s your day?</p>
          <p className="w-fit self-end rounded-2xl rounded-br-md bg-purple px-3 py-2 text-white">Pretty good! ♫</p>
        </div>
      </div>
    </div>
  );
}

/** Coloured panel that holds one feature's visual in the feature rows. */
function FeaturePanel({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative isolate flex items-center justify-center overflow-hidden rounded-[30px] p-5 sm:p-8 lg:min-h-[420px] ${className}`}
    >
      {children}
    </div>
  );
}

const floatingChip =
  "flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2 text-[13px] leading-none font-bold shadow-[0_16px_34px_-16px_rgba(32,24,42,0.4)]";

export function VideoFeatureVisual() {
  return (
    <FeaturePanel label="A private video call in the Cheebo app, with screen capture restricted" className="bg-lavender">
      <div className="relative w-full max-w-[380px] pb-5">
        <VideoCallTile
          large
          className="h-[320px] shadow-[0_30px_60px_-30px_rgba(32,24,42,0.55)] lg:h-[350px]"
          sizes="(min-width: 64rem) 24rem, calc(100vw - 5rem)"
        />
        <p className={`absolute bottom-0 left-4 motion-safe:animate-float ${floatingChip}`}>
          <span className="grid size-6 place-items-center rounded-full bg-lime">
            <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 6.4 5 8.8l4.5-5.4" />
            </svg>
          </span>
          Screen capture restricted
        </p>
      </div>
    </FeaturePanel>
  );
}

export function AudioFeatureVisual() {
  return (
    <FeaturePanel label="A voice call in the Cheebo app" className="bg-lime">
      <div className="flex w-full max-w-[340px] flex-col items-center rounded-[26px] bg-white px-6 pt-8 pb-6 shadow-[0_30px_60px_-34px_rgba(32,24,42,0.45)]">
        <span className="relative grid size-24 place-items-center">
          <span className="absolute inset-0 rounded-full bg-lavender motion-safe:animate-ping motion-safe:[animation-duration:2.6s]" />
          <span className="absolute inset-0 rounded-full bg-lavender" />
          <Image src={creatorPhoto} alt="" sizes="6rem" className="relative size-20 rounded-full object-cover" />
        </span>
        <p className="mt-4 text-xl leading-[1.2] font-extrabold">Mira</p>
        <p className="mt-1 text-sm leading-[1.4] text-muted">
          On a voice call <span className="tabular-nums">· 01:24</span>
        </p>
        <Waveform className="mt-5 h-12 gap-1.5" bar="w-1.5" />
        <div className="mt-6 grid w-full grid-cols-3 gap-2 text-center text-xs font-semibold">
          <span className="rounded-full bg-cream py-2.5">Mute</span>
          <span className="rounded-full bg-cream py-2.5">Speaker</span>
          <span className="rounded-full bg-pink py-2.5">End</span>
        </div>
      </div>
    </FeaturePanel>
  );
}

export function ChatFeatureVisual() {
  return (
    <FeaturePanel label="A chat with a creator in the Cheebo app" className="bg-pink">
      <div className="flex w-full max-w-[360px] flex-col gap-3 rounded-[26px] bg-white p-4 text-sm leading-[1.35] font-medium shadow-[0_30px_60px_-34px_rgba(32,24,42,0.45)]">
        <div className="flex items-center gap-3 border-b border-ink/5 pb-3">
          <Image src={creatorPhoto} alt="" sizes="3rem" className="size-10 rounded-full object-cover" />
          <div>
            <p className="text-base leading-[1.2] font-extrabold">Mira</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
              <span className="size-1.5 rounded-full bg-[#7bbf2a]" />
              Online
            </p>
          </div>
        </div>
        <p className="w-fit rounded-2xl rounded-bl-md bg-lavender px-3.5 py-2.5">Hey! How&apos;s your day?</p>
        <p className="w-fit self-end rounded-2xl rounded-br-md bg-purple px-3.5 py-2.5 text-white">Pretty good! ♫</p>
        <p className="w-fit rounded-2xl rounded-bl-md bg-lavender px-3.5 py-2.5">What are you listening to?</p>
        <TypingDots />
        <div className="mt-1 flex items-center gap-2">
          <span className="flex h-11 flex-1 items-center rounded-full bg-cream px-4 text-[13px] font-normal text-muted">
            Say something…
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-purple text-white">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </div>
    </FeaturePanel>
  );
}

const risingHearts = [
  { right: "right-5", delay: "0s", color: "text-pink", size: "size-6" },
  { right: "right-9", delay: "1.2s", color: "text-lime", size: "size-5" },
  { right: "right-4", delay: "2.4s", color: "text-white", size: "size-4" },
];

export function LiveFeatureVisual() {
  return (
    <FeaturePanel label="A creator's live stream in the Cheebo app, with chat and reactions" className="bg-cream">
      <div className="relative h-[290px] w-full max-w-[380px] overflow-hidden rounded-[26px] bg-plum shadow-[0_30px_60px_-30px_rgba(32,24,42,0.55)] lg:h-[350px]">
        <Image
          src={liveStreamPhoto}
          alt=""
          fill
          sizes="(min-width: 64rem) 24rem, calc(100vw - 5rem)"
          className="object-cover object-[52%_30%]"
        />
        <span className="absolute top-3 left-3">
          <LiveBadge />
        </span>
        {risingHearts.map((heart) => (
          <span
            key={heart.delay}
            className={`absolute bottom-20 motion-safe:animate-rise ${heart.right} ${heart.color}`}
            style={{ animationDelay: heart.delay }}
          >
            <Heart className={heart.size} />
          </span>
        ))}
        <div className="absolute inset-x-3 bottom-[68px] flex flex-col items-start gap-1.5 text-xs leading-[1.3] font-medium text-white">
          <span className="rounded-full bg-ink/70 px-3 py-1.5">Hello! 👋</span>
          <span className="rounded-full bg-ink/70 px-3 py-1.5">Love this ♫</span>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
          <span className="flex h-11 flex-1 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-white">
            Join the conversation
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-purple">
            <Heart className="size-5" />
          </span>
        </div>
      </div>
    </FeaturePanel>
  );
}
