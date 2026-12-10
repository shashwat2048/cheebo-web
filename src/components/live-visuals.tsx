import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

/*
 * Illustrative app visuals for the Live page. Everything here is decorative
 * (aria-hidden) apart from the hero photo's alt text; the page copy carries the meaning.
 */

/** Small pulsing dot, as on a "live" indicator. */
export function LiveDot({ className = "bg-ink" }: { className?: string }) {
  return (
    <span aria-hidden="true" className="relative flex size-2">
      <span className={`absolute inline-flex size-full rounded-full opacity-70 motion-safe:animate-ping ${className}`} />
      <span className={`relative inline-flex size-2 rounded-full ${className}`} />
    </span>
  );
}

function LiveBadge() {
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 text-[11px] leading-none font-extrabold tracking-wide text-ink">
      <LiveDot />
      LIVE
    </span>
  );
}

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.4 2.5h1.8c.8-1.4 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

export function PlayIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function Avatar({ src, className = "size-7" }: { src: StaticImageData; className?: string }) {
  return (
    <Image src={src} alt="" sizes="2.5rem" className={`shrink-0 rounded-full object-cover ring-2 ring-white ${className}`} />
  );
}

const hearts: { left: string; delay: string; color: string; size: string }[] = [
  { left: "0px", delay: "0s", color: "text-pink", size: "size-6" },
  { left: "18px", delay: "1.2s", color: "text-lime", size: "size-5" },
  { left: "6px", delay: "2.4s", color: "text-white", size: "size-4" },
];

/** Hero: a phone on a live stream, with chat, reactions and floating cards around it. */
export function LiveHeroVisual() {
  return (
    <div className="relative isolate overflow-hidden rounded-[36px] bg-lavender px-6 pt-10 pb-12 lg:px-10 lg:pt-12 lg:pb-14">
      {/* Soft colour blobs behind the phone. */}
      <div aria-hidden="true" className="absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-lime/70 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 size-64 rounded-full bg-pink blur-3xl" />

      <div className="relative mx-auto h-[440px] w-[248px] rounded-[34px] bg-ink p-2 shadow-[0_40px_80px_-30px_rgba(32,24,42,0.6)] lg:h-[500px] lg:w-[282px]">
        <div className="relative h-full overflow-hidden rounded-[27px]">
          <Image
            src={liveStreamPhoto}
            alt="Creator smiling on a live stream"
            fill
            sizes="18rem"
            fetchPriority="high"
            loading="eager"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/50 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

          <div aria-hidden="true" className="absolute inset-x-3 top-3 flex items-center justify-between">
            <span className="flex items-center gap-2 rounded-full bg-ink/45 py-1 pr-3 pl-1 text-[11px] leading-none font-bold text-white backdrop-blur-sm">
              <Avatar src={liveStreamPhoto} className="size-6" />
              Creator session
            </span>
            <LiveBadge />
          </div>

          <div aria-hidden="true" className="absolute inset-x-3 bottom-3 flex flex-col gap-2 text-[12px] leading-[1.35] text-white">
            <p className="flex items-center gap-2 self-start rounded-2xl bg-white/15 px-2.5 py-1.5 backdrop-blur-sm">
              <Avatar src={videoCallPhoto} className="size-5" />
              Hi from Pune!
            </p>
            <p className="flex items-center gap-2 self-start rounded-2xl bg-white/15 px-2.5 py-1.5 backdrop-blur-sm">
              <Avatar src={creatorPhoto} className="size-5" />
              Love this song ♫
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="flex-1 rounded-full bg-white/15 px-3 py-2 text-white/70 backdrop-blur-sm">Say something…</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-pink text-purple">
                <Heart className="size-4" />
              </span>
            </div>
          </div>

          {/* Reactions floating up from the heart button. */}
          <div aria-hidden="true" className="absolute right-5 bottom-14 w-8">
            {hearts.map((heart) => (
              <span
                key={heart.delay}
                className={`absolute bottom-0 opacity-0 motion-safe:animate-rise motion-reduce:hidden ${heart.color}`}
                style={{ left: heart.left, animationDelay: heart.delay } as CSSProperties}
              >
                <Heart className={heart.size} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards. */}
      <FloatingCard className="top-[30%] left-3 lg:left-6">
        <span className="flex size-8 items-center justify-center rounded-full bg-purple text-white">
          <PlayIcon className="size-3.5" />
        </span>
        <span>
          <span className="block text-[13px] leading-tight font-extrabold">A creator is live</span>
          <span className="block text-[11px] leading-tight text-muted">Tap to join</span>
        </span>
      </FloatingCard>
      <FloatingCard className="right-3 bottom-[22%] max-sm:hidden lg:right-6" style={{ animationDelay: "1.6s" }}>
        <span className="flex -space-x-2">
          <Avatar src={creatorPhoto} />
          <Avatar src={videoCallPhoto} />
          <Avatar src={liveStreamPhoto} />
        </span>
        <span className="text-[12px] leading-tight font-bold">Chatting along</span>
      </FloatingCard>

      <p aria-hidden="true" className="absolute inset-x-0 bottom-4 text-center text-[11px] font-medium text-muted">
        Illustrative app preview
      </p>
    </div>
  );
}

function FloatingCard({ className, style, children }: { className: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`absolute flex items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-4 shadow-[0_16px_40px_-16px_rgba(32,24,42,0.35)] motion-safe:animate-float ${className}`}
    >
      {children}
    </div>
  );
}

/* ——— Small previews for the "Live feels different." cards ——— */

const tiles = [
  { src: liveStreamPhoto, label: "Music" },
  { src: creatorPhoto, label: "Chill" },
  { src: videoCallPhoto, label: "Talks" },
];

/** A row of live tiles, as when browsing who is on air. */
export function DiscoverPreview() {
  return (
    <div aria-hidden="true" className="grid h-[150px] grid-cols-3 gap-2">
      {tiles.map((tile) => (
        <div key={tile.label} className="relative overflow-hidden rounded-[14px] bg-ink">
          <Image src={tile.src} alt="" fill sizes="8rem" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
          <span className="absolute top-1.5 left-1.5 rounded-full bg-lime px-1.5 py-0.5 text-[9px] leading-none font-extrabold text-ink">
            LIVE
          </span>
          <span className="absolute bottom-1.5 left-2 text-[11px] font-bold text-white">{tile.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Live rooms with a Join button. */
export function JoinPreview() {
  const rooms = [
    { src: liveStreamPhoto, title: "Creator session", note: "Live now" },
    { src: videoCallPhoto, title: "Late-night talks", note: "Live now" },
  ];
  return (
    <div aria-hidden="true" className="flex h-[150px] flex-col justify-center gap-2.5 rounded-[18px] bg-white p-3">
      {rooms.map((room) => (
        <div key={room.title} className="flex items-center gap-2.5">
          <Avatar src={room.src} className="size-10 ring-lime" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] leading-tight font-extrabold">{room.title}</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[11px] leading-tight text-muted">
              <LiveDot className="bg-purple" />
              {room.note}
            </span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-purple px-3 py-1.5 text-[11px] font-bold text-white">
            <PlayIcon className="size-2.5" />
            Join
          </span>
        </div>
      ))}
    </div>
  );
}

/** Chat and reactions during a stream. */
export function InteractPreview() {
  return (
    <div aria-hidden="true" className="flex h-[150px] flex-col gap-2 rounded-[18px] bg-white p-3 text-[11px] leading-[1.4] font-medium">
      <p className="flex items-center gap-1.5 self-start rounded-xl bg-lavender px-2 py-1.5">
        <Avatar src={creatorPhoto} className="size-4 ring-0" />
        What are you playing next?
      </p>
      <p className="self-end rounded-xl bg-purple px-2 py-1.5 text-white">Taking requests! ♫</p>
      <div className="mt-auto flex items-center gap-1.5">
        {["♥", "✨", "👏", "😂"].map((emoji) => (
          <span key={emoji} className="flex size-7 items-center justify-center rounded-full bg-cream text-[13px]">
            {emoji}
          </span>
        ))}
        <span className="ml-auto rounded-full bg-cream px-2.5 py-1.5 text-[10px] text-muted">Say something…</span>
      </div>
    </div>
  );
}

/** Creator band: a "go live" switch over a camera preview. */
export function GoLivePreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[420px]">
      <div className="rotate-[1.5deg] rounded-[30px] bg-white p-4 text-ink shadow-[0_40px_80px_-30px_rgba(32,24,42,0.55)]">
        <div className="relative h-[230px] overflow-hidden rounded-[20px] bg-ink lg:h-[260px]">
          <Image src={creatorPhoto} alt="" fill sizes="26rem" className="object-cover object-[50%_25%]" />
          <span className="absolute top-3 left-3">
            <LiveBadge />
          </span>
          <span className="absolute right-3 bottom-3 rounded-full bg-ink/60 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            Camera preview
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-cream p-3">
          <span>
            <span className="block text-[15px] leading-tight font-extrabold">Go live</span>
            <span className="block text-xs leading-tight text-muted">Your audience can join now</span>
          </span>
          <span className="flex h-7 w-12 items-center justify-end rounded-full bg-purple p-1">
            <span className="size-5 rounded-full bg-white" />
          </span>
        </div>
      </div>
      <div className="absolute -top-4 -right-2 flex items-center gap-2 rounded-2xl bg-lime px-3 py-2 text-[12px] font-extrabold text-ink shadow-[0_16px_40px_-16px_rgba(32,24,42,0.45)] motion-safe:animate-float">
        <Heart className="size-4 text-purple" />
        Fans are joining
      </div>
      <p className="mt-8 text-center text-[11px] font-medium text-white/70">Illustrative app preview</p>
    </div>
  );
}
