import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { GooglePlayIcon } from "@/components/google-play-link";
import { LockIcon, SearchIcon, TickIcon, VideoIcon } from "@/components/icons";
import { LiveDot } from "@/components/live-visuals";
import { ButtonLink } from "@/components/ui";
import coin from "../../public/images/cheebo_coin.png";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

/*
 * Hero visuals for Explore, About, Pricing, Download and Safety. Each is an illustrative
 * app preview on a lavender panel: one picture to assistive tech unless it holds a real
 * link, with small motion that stays still for visitors who ask for less.
 */

const cardShadow = "shadow-[0_18px_40px_-18px_rgba(32,24,42,0.45)]";

/** The lavender panel with two soft colour blobs that every hero visual sits on. */
function Panel({ label, className = "", children }: { label?: string; className?: string; children: ReactNode }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={`relative isolate overflow-hidden rounded-[36px] bg-lavender ${className}`}
    >
      <span aria-hidden="true" className="absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-lime/70 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 size-64 rounded-full bg-pink blur-3xl" />
      {children}
    </div>
  );
}

function StatusChip({ live = false }: { live?: boolean }) {
  return live ? (
    <span className="flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1.5 text-[11px] leading-none font-extrabold tracking-wide text-ink">
      <LiveDot />
      LIVE
    </span>
  ) : (
    <span className="flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1.5 text-[11px] leading-none font-bold text-white">
      <span className="size-1.5 rounded-full bg-lime" />
      Online
    </span>
  );
}

function CreatorCard({
  src,
  topic,
  live,
  position = "object-center",
  className = "",
  photoClassName,
  priority = false,
}: {
  src: StaticImageData;
  topic: string;
  live?: boolean;
  position?: string;
  className?: string;
  photoClassName: string;
  /** The largest photo above the fold: load it first. */
  priority?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2.5 rounded-[24px] bg-white p-2 pb-3 ${cardShadow} ${className}`}>
      <div className={`relative overflow-hidden rounded-[18px] bg-plum ${photoClassName}`}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 64rem) 15rem, 45vw"
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className={`object-cover ${position}`}
        />
        <span className="absolute top-2 left-2">
          <StatusChip live={live} />
        </span>
      </div>
      <p className="px-1.5 text-[13px] leading-[1.3] font-extrabold sm:text-sm">{topic}</p>
    </div>
  );
}

/** Explore: a search bar and creators to discover, by interest. */
export function ExploreHeroVisual() {
  return (
    <Panel
      label="Illustrative app preview: searching for creators by interest, with creators shown as online or live"
      className="p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-[30rem] flex-col gap-3 lg:max-w-none">
        <div className="flex h-12 items-center gap-2.5 rounded-full bg-white px-4 text-sm font-medium text-muted">
          <SearchIcon className="size-[18px] text-purple" />
          Find creators
        </div>
        <div className="grid grid-cols-2 items-start gap-3">
          <CreatorCard
            src={creatorPhoto}
            topic="Everyday life"
            position="object-[50%_18%]"
            photoClassName="h-[250px] lg:h-[300px]"
            priority
          />
          <div className="flex flex-col gap-3">
            <CreatorCard src={videoCallPhoto} topic="Music & culture" photoClassName="h-[104px] lg:h-[128px]" />
            <CreatorCard
              src={liveStreamPhoto}
              topic="Gaming & hobbies"
              live
              position="object-[52%_30%]"
              photoClassName="h-[104px] lg:h-[128px]"
            />
          </div>
        </div>
      </div>
    </Panel>
  );
}

function Bubble({ className, children }: { className: string; children: ReactNode }) {
  return (
    <p className={`absolute w-fit px-3.5 py-2.5 text-sm leading-[1.3] font-medium motion-safe:animate-float ${cardShadow} ${className}`}>
      {children}
    </p>
  );
}

/** About: people in conversation, rather than a feed. */
export function AboutHeroVisual() {
  return (
    <Panel label="Three people in conversation on Cheebo, with chat messages between them" className="p-5 sm:p-8">
      <div className="relative mx-auto h-[360px] w-full max-w-[420px] lg:h-[430px]">
        <div className="absolute top-[14%] left-0 size-[58%] overflow-hidden rounded-full bg-plum ring-[6px] ring-white">
          <Image
            src={creatorPhoto}
            alt=""
            fill
            sizes="16rem"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-[50%_18%]"
          />
        </div>
        <div className="absolute top-0 right-[2%] size-[36%] overflow-hidden rounded-full bg-plum ring-[6px] ring-white">
          <Image src={videoCallPhoto} alt="" fill sizes="10rem" className="object-cover object-[50%_30%]" />
        </div>
        <div className="absolute right-0 bottom-[4%] size-[42%] overflow-hidden rounded-full bg-plum ring-[6px] ring-white">
          <Image src={liveStreamPhoto} alt="" fill sizes="12rem" className="object-cover object-[52%_30%]" />
        </div>

        <Bubble className="top-[4%] left-[6%] rounded-2xl rounded-bl-md bg-white">Hey! How&apos;s your day?</Bubble>
        <Bubble className="top-[44%] right-[2%] rounded-2xl rounded-br-md bg-purple text-white [animation-delay:-2.5s]">
          Pretty good! ♫
        </Bubble>
        <Bubble className="bottom-[2%] left-[10%] rounded-2xl rounded-bl-md bg-lime [animation-delay:-1.2s]">
          Same time tomorrow?
        </Bubble>
      </div>
    </Panel>
  );
}

/** Pricing: coins, and the rate shown before a call starts. */
export function CoinsHeroVisual() {
  return (
    <Panel
      label="Cheebo coins, with a card saying the rate for a video call is shown before you start"
      className="p-4 sm:p-6"
    >
      <div className="flex min-h-[340px] flex-col rounded-[28px] bg-white p-6 lg:min-h-[420px]">
        <p className="text-xs leading-[1.45] font-bold text-purple lg:text-sm">CHEEBO COINS</p>
        <p className="mt-4 text-[32px] leading-[1.12] font-extrabold tracking-[-0.03em] lg:text-[42px]">
          Your conversations.
          <span className="block text-purple">Your choice.</span>
        </p>
        <div className={`mt-5 flex w-fit items-center gap-3 rounded-[20px] bg-cream py-3 pr-4 pl-3 ${cardShadow}`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-purple">
            <VideoIcon />
          </span>
          <span>
            <span className="block text-sm leading-[1.3] font-extrabold">Video call</span>
            <span className="block text-xs leading-[1.4] text-muted">Rate shown before you start</span>
          </span>
        </div>
        <div className="mt-auto flex items-end justify-end pt-4 pr-2">
          <Image
            src={coin}
            alt=""
            sizes="6rem"
            className="-mr-5 mb-1 h-auto w-16 -rotate-12 motion-safe:animate-float lg:w-24"
          />
          <Image
            src={coin}
            alt=""
            sizes="11rem"
            className="h-auto w-28 rotate-6 motion-safe:animate-float motion-safe:[animation-delay:-2.5s] lg:w-40"
          />
        </div>
      </div>
    </Panel>
  );
}

/** Download: the app on a phone, with the store button. The button is a real link, so this one is not a picture. */
export function DownloadHeroVisual({ href, label, note }: { href: string; label: string; note?: string }) {
  return (
    <Panel className="px-5 pt-8 pb-5 sm:px-8 sm:pt-10 sm:pb-8">
      <div
        aria-hidden="true"
        className="relative mx-auto h-[330px] w-[236px] rounded-[34px] bg-ink p-2 shadow-[0_40px_80px_-30px_rgba(32,24,42,0.6)] lg:h-[380px] lg:w-[262px]"
      >
        <div className="relative h-full overflow-hidden rounded-[27px] bg-plum">
          <Image
            src={creatorPhoto}
            alt=""
            fill
            sizes="17rem"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-[50%_18%]"
          />
          <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs leading-none font-bold text-white">
            <span className="size-1.5 rounded-full bg-lime" />
            Private call
          </span>
        </div>
      </div>
      <div className={`relative -mt-24 flex flex-col items-start gap-3 rounded-[26px] bg-white p-5 ${cardShadow}`}>
        <p className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] text-purple lg:text-[34px]">
          Your next hello.
        </p>
        <p className="text-base leading-[1.45] font-bold">Available on Google Play</p>
        <ButtonLink href={href} size="lg" className="w-full sm:w-auto">
          <GooglePlayIcon />
          {label}
        </ButtonLink>
        {note && <p className="text-xs leading-[1.45] text-muted">{note}</p>}
      </div>
    </Panel>
  );
}

/** Safety: a call with screen capture restricted, and the controls that go with it. */
export function SafetyHeroVisual({ points }: { points: readonly string[] }) {
  return (
    <Panel
      label={`Illustrative app preview: a call with screen capture restricted. ${points.join(". ")}.`}
      className="p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-[30rem] flex-col gap-3 lg:max-w-none">
        <div className="relative h-[210px] overflow-hidden rounded-[24px] bg-ink lg:h-[240px]">
          <Image
            src={creatorPhoto}
            alt=""
            fill
            sizes="(min-width: 64rem) 30rem, calc(100vw - 4.5rem)"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-[50%_22%]"
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className={`absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center gap-3 rounded-[18px] bg-white p-4 ${cardShadow}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime">
              <LockIcon />
            </span>
            <span>
              <span className="block text-[11px] leading-[1.45] font-bold tracking-[0.04em] text-purple">
                SCREEN CAPTURE RESTRICTED
              </span>
              <span className="block text-xl leading-[1.15] font-extrabold tracking-[-0.03em]">Private by design.</span>
            </span>
          </div>
        </div>
        {points.map((point) => (
          <p key={point} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 text-[15px] leading-[1.4] font-bold">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lime">
              <TickIcon className="size-4" />
            </span>
            {point}
          </p>
        ))}
      </div>
    </Panel>
  );
}
