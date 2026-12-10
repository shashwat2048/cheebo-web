import Image from "next/image";
import { EarningsAmount } from "@/components/earnings-amount";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";

/*
 * Illustrative app visuals for the For creators page. The hero visual is one picture to
 * assistive tech; the page copy carries the meaning. Floating cards drift gently, and
 * stay still for visitors who ask for less motion.
 */

const floatingCard = "absolute rounded-[20px] bg-white text-ink shadow-[0_18px_40px_-18px_rgba(32,24,42,0.45)] motion-safe:animate-float";

function PhoneIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6.6 3h2.7c.5 0 .9.3 1 .8l.8 3.3c.1.4 0 .8-.3 1.1L9.2 9.8a12 12 0 0 0 5 5l1.6-1.6c.3-.3.7-.4 1.1-.3l3.3.8c.5.1.8.5.8 1v2.7c0 .9-.7 1.6-1.6 1.6C10.9 19 5 13.1 5 4.6 5 3.7 5.7 3 6.6 3Z" />
    </svg>
  );
}

/** Hero: a creator online in the app, with an incoming call and the creator studio beside the phone. */
export function CreatorHeroVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative app preview: a creator online in Cheebo, with an incoming call and a creator studio earnings card"
      className="relative isolate overflow-hidden rounded-[36px] bg-lavender px-6 pt-10 pb-12 lg:px-10 lg:pt-12 lg:pb-14"
    >
      <span className="absolute -top-16 -left-10 -z-10 size-56 rounded-full bg-pink blur-3xl" />
      <span className="absolute -right-10 -bottom-20 -z-10 size-64 rounded-full bg-lime/70 blur-3xl" />

      <div className="relative mx-auto h-[420px] w-[240px] rounded-[34px] bg-ink p-2 shadow-[0_40px_80px_-30px_rgba(32,24,42,0.6)] lg:h-[480px] lg:w-[272px]">
        <div className="relative h-full overflow-hidden rounded-[27px] bg-plum">
          <Image
            src={creatorPhoto}
            alt=""
            fill
            sizes="17rem"
            fetchPriority="high"
            loading="eager"
            className="object-cover object-[50%_20%]"
          />
          <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs leading-none font-bold text-white">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-lime opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            Online
          </span>
          <div className="absolute inset-x-2.5 bottom-2.5 rounded-[18px] bg-ink px-3.5 py-3">
            <p className="text-[15px] leading-[1.4] font-bold text-white">Creator mode</p>
            <p className="text-[11px] leading-[1.45] font-medium text-lime">Illustrative app preview</p>
          </div>
        </div>
      </div>

      {/* Incoming call, from sm up where there is room beside the phone. */}
      <div className={`${floatingCard} top-[17%] left-4 flex w-[204px] items-center gap-2.5 p-2.5 whitespace-nowrap max-sm:hidden lg:left-3`}>
        <Image src={videoCallPhoto} alt="" sizes="3rem" className="size-10 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-[1.3] font-extrabold">Incoming call</p>
          <p className="text-[11px] leading-[1.3] text-muted">Video</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime">
          <PhoneIcon />
        </span>
      </div>

      {/* Creator studio. */}
      <div
        className={`${floatingCard} right-3 bottom-[21%] w-[150px] px-3.5 py-3 sm:right-6 sm:w-[176px] lg:right-5`}
        style={{ animationDelay: "-2.5s" }}
      >
        <p className="text-[10px] leading-[1.45] font-bold tracking-[0.04em] text-purple">CREATOR STUDIO</p>
        <p className="mt-1 text-sm leading-[1.4] font-semibold">Your earnings</p>
        <p className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] tabular-nums">
          <EarningsAmount />
        </p>
        <p className="mt-1 text-[10px] leading-[1.45] text-muted">Illustrative preview</p>
      </div>
    </div>
  );
}
