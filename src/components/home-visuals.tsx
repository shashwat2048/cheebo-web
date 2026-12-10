import Image from "next/image";
import { EarningsAmount } from "@/components/earnings-amount";
import { LockIcon, PhoneIcon, ShieldIcon } from "@/components/icons";
import { LiveDot } from "@/components/live-visuals";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

/*
 * Illustrative app previews for the home page's "For creators" and "Privacy first" bands.
 * Each is one picture to assistive tech; the copy beside it carries the meaning. Floating
 * cards drift gently, and stay still for visitors who ask for less motion.
 */

const floatingCard =
  "absolute rounded-[20px] bg-white text-ink shadow-[0_24px_50px_-20px_rgba(10,6,20,0.7)] motion-safe:animate-float";

/** For creators: a creator online, an incoming call, and the creator studio card. */
export function CreatorStudioVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative app preview: a creator online in Cheebo, with an incoming call and a creator studio earnings card"
      className="relative isolate mx-auto h-[380px] w-full max-w-[32rem] overflow-hidden rounded-[36px] bg-plum lg:h-[440px] lg:max-w-none"
    >
      <span className="absolute -top-16 -right-10 -z-10 size-60 rounded-full bg-purple/70 blur-3xl" />
      <span className="absolute -bottom-24 -left-12 -z-10 size-64 rounded-full bg-lime/25 blur-3xl" />

      <div className="absolute top-5 bottom-5 left-5 w-[46%] overflow-hidden rounded-[26px] bg-ink ring-1 ring-white/15 lg:top-7 lg:bottom-7 lg:left-7">
        <Image
          src={creatorPhoto}
          alt=""
          fill
          sizes="(min-width: 64rem) 16rem, 45vw"
          className="object-cover object-[50%_20%]"
        />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs leading-none font-bold text-white">
          <LiveDot className="bg-lime" />
          Online
        </span>
        {/* From sm up, where the incoming call card sits clear of it. */}
        <div className="absolute inset-x-2.5 bottom-2.5 rounded-2xl bg-ink/90 px-3.5 py-2.5 max-sm:hidden">
          <p className="text-sm leading-[1.4] font-bold text-white">Creator mode</p>
        </div>
      </div>

      <div className={`${floatingCard} top-7 right-4 w-[52%] max-w-[250px] p-4 lg:top-12 lg:right-7 lg:p-5`}>
        <p className="text-[10px] leading-[1.45] font-bold tracking-[0.04em] text-purple lg:text-[11px]">CREATOR STUDIO</p>
        <p className="mt-1.5 text-[15px] leading-[1.4] font-semibold lg:text-lg">Your earnings</p>
        <p className="text-[34px] leading-[1.1] font-extrabold tracking-[-0.03em] tabular-nums lg:text-[44px]">
          <EarningsAmount />
        </p>
        <p className="mt-1 text-[11px] leading-[1.45] text-muted">Illustrative preview</p>
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-lime px-3 py-2.5 text-xs leading-[1.3] font-bold">
          <LiveDot className="bg-purple" />
          Available for calls
        </p>
      </div>

      <div
        className={`${floatingCard} right-4 bottom-9 flex w-[208px] items-center gap-2.5 p-2.5 whitespace-nowrap lg:right-7 lg:bottom-14`}
        style={{ animationDelay: "-2.5s" }}
      >
        <Image src={videoCallPhoto} alt="" sizes="3rem" className="size-10 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-[1.3] font-extrabold">Incoming call</p>
          <p className="text-[11px] leading-[1.3] text-muted">Video</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime">
          <PhoneIcon className="size-4" />
        </span>
      </div>
    </div>
  );
}

const corner = "absolute size-6 border-lime";

/** Privacy first: a call with a capture frame around it, and the capture blocked. */
export function PrivacyVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative app preview: a private call with screenshots and screen recording restricted on supported devices"
      className="relative isolate mx-auto w-full max-w-[32rem] overflow-hidden rounded-[36px] bg-ink p-4 text-white sm:p-6 lg:max-w-none"
    >
      <span className="absolute -top-16 -right-10 -z-10 size-60 rounded-full bg-purple/60 blur-3xl" />
      <span className="absolute -bottom-24 -left-12 -z-10 size-64 rounded-full bg-purple/35 blur-3xl" />

      <div className="relative h-[230px] overflow-hidden rounded-[24px] bg-plum lg:h-[270px]">
        <Image
          src={creatorPhoto}
          alt=""
          fill
          sizes="(min-width: 64rem) 32rem, calc(100vw - 4.5rem)"
          className="scale-105 object-cover object-[50%_22%] blur-[3px]"
        />
        <div className="absolute inset-0 bg-ink/70" />

        <span className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs leading-none font-bold whitespace-nowrap text-white">
          <span className="size-1.5 rounded-full bg-lime" />
          Private call
        </span>

        {/* The frame a screenshot would grab. */}
        <div className="absolute inset-4 motion-safe:animate-pulse">
          <span className={`${corner} top-0 left-0 rounded-tl-xl border-t-2 border-l-2`} />
          <span className={`${corner} top-0 right-0 rounded-tr-xl border-t-2 border-r-2`} />
          <span className={`${corner} bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2`} />
          <span className={`${corner} right-0 bottom-0 rounded-br-xl border-r-2 border-b-2`} />
        </div>

        <div className="absolute top-1/2 left-1/2 flex w-max max-w-[calc(100%-3rem)] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[18px] bg-white p-3.5 text-ink shadow-[0_24px_50px_-20px_rgba(10,6,20,0.7)]">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lime">
            <LockIcon />
          </span>
          <span>
            <span className="block text-[10px] leading-[1.45] font-bold tracking-[0.04em] text-purple sm:text-[11px]">
              SCREEN CAPTURE RESTRICTED
            </span>
            <span className="block text-xl leading-[1.15] font-extrabold tracking-[-0.03em]">Private by design.</span>
          </span>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {["Screenshots", "Screen recording"].map((item) => (
          <p key={item} className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 px-3.5 py-3 text-sm leading-[1.3] font-semibold">
            {item}
            <span className="rounded-full bg-lime px-2.5 py-1 text-[11px] leading-[1.3] font-extrabold text-ink">Restricted</span>
          </p>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 px-1 text-xs leading-[1.45] font-medium text-white/75">
        <ShieldIcon className="size-4 shrink-0 text-lime" />
        On supported devices
      </p>
    </div>
  );
}
