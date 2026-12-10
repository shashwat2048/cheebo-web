import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui";
import creatorPhoto from "../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../public/images/marketing/video-call-photo.png";
import styles from "./home-hero.module.css";

/*
 * Home page hero: conversation in motion.
 *
 * The preview on the right shows all four ways to connect at once (a private video call
 * on the phone, a voice call, a chat thread and a live tile). A lime highlight walks along
 * the mode switcher and each one comes alive in turn. The motion is CSS only and lives in
 * home-hero.module.css; with reduced motion the preview is the still composition below.
 */

/** Custom properties used by home-hero.module.css: --d delays an entrance, --h and --i size and stagger small parts. */
const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

const modes = ["Video", "Voice", "Chat", "Live"] as const;

// Waveform bar heights in canvas units; neighbours breathe out of step.
const waveform = [5, 9, 13, 8, 16, 11, 16, 9, 14, 8, 5];
const barGroups = [styles.barA, styles.barB, styles.barC];

function Heart() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.4 2.5h1.8c.8-1.4 2.3-2.5 4.4-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}

function ShieldCheck() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0 text-purple"
    >
      <path d="M8 1.5 2.75 3.5v4.1c0 3.2 2.2 5.6 5.25 6.9 3.05-1.3 5.25-3.7 5.25-6.9V3.5L8 1.5Z" />
      <path d="m5.75 8 1.6 1.6 2.9-3.2" />
    </svg>
  );
}

/** The animated product preview. It is one picture to assistive tech; everything inside is decoration. */
function HeroPreview() {
  return (
    <div
      role="img"
      aria-label="Cheebo preview showing a private video call, a voice call, a chat message and a live stream"
      className="relative isolate overflow-hidden rounded-[32px] bg-lavender lg:rounded-[36px]"
    >
      <div className={styles.stage}>
        <div className={`${styles.canvas} text-ink`}>
          {/* Flat circles from the original art, and two rings that pulse like a call going out. */}
          <span className={`${styles.at} ${styles.blush}`} />
          <span className={`${styles.at} ${styles.disc}`} />
          <span className={`${styles.at} ${styles.ring} ${styles.ringB}`} />
          <span className={`${styles.at} ${styles.ring} ${styles.ringA}`} />

          {/* Mode switcher: the lime highlight moves in step with the scene. */}
          <div className={`${styles.at} ${styles.chips} ${styles.enterFade} bg-white font-bold`} style={vars({ "--d": "80ms" })}>
            <span className={`${styles.thumb} bg-lime`} />
            {modes.map((mode) => (
              <span key={mode} className={styles.chip}>
                {mode}
              </span>
            ))}
          </div>

          {/* Video: a private call in progress. */}
          <div className={`${styles.at} ${styles.phone} ${styles.enterPhone}`}>
            <div className={`${styles.phoneBody} bg-ink`}>
              <div className={`${styles.screen} bg-plum`}>
                <Image
                  src={creatorPhoto}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 11.75rem, (min-width: 32.5rem) 13.5rem, calc((100vw - 2.5rem) * 0.45)"
                  fetchPriority="high"
                  loading="eager"
                  className={styles.photo}
                />
                <span className={`${styles.callPill} bg-ink font-bold text-white`}>
                  <span className={`${styles.callDot} bg-lime`} />
                  Private call
                </span>
                <span className={`${styles.pip} bg-plum`}>
                  <Image src={videoCallPhoto} alt="" fill sizes="4rem" className={styles.pipPhoto} />
                </span>
                <div className={`${styles.callBar} bg-ink text-white`}>
                  <span className={`${styles.callName} font-bold`}>
                    Mira <span className={`${styles.callTime} font-medium`}>· 01:24</span>
                  </span>
                  <span className={`${styles.callActions} font-semibold`}>
                    <span className="bg-white/15">Mic</span>
                    <span className="bg-white/15">Video</span>
                    <span className="bg-pink text-ink">End</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chat: typing dots, then the message, then the reply. */}
          <div className={`${styles.at} ${styles.chat} ${styles.enterPop}`} style={vars({ "--d": "180ms" })}>
            <div className={`${styles.card} ${styles.chatCard} bg-white`}>
              <span className={`${styles.chatHead} font-extrabold text-purple`}>
                <span className={`${styles.avatar} ${styles.chatAvatar}`}>
                  <Image src={creatorPhoto} alt="" fill sizes="2.5rem" className={styles.avatarPhoto} />
                </span>
                MIRA · CHAT
              </span>
              <span className={styles.bubbleSlot}>
                <span className={`${styles.typing} bg-lavender`}>
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="bg-purple" style={vars({ "--i": i })} />
                  ))}
                </span>
                <span className={`${styles.bubble} ${styles.bubbleA} block bg-lavender font-medium`}>
                  Hey! How&apos;s your day?
                </span>
              </span>
              <span className={`${styles.bubble} ${styles.bubbleB} bg-purple font-medium text-white`}>
                Pretty good! ♫
              </span>
            </div>
          </div>

          {/* Voice: the waveform breathes. */}
          <div className={`${styles.at} ${styles.voice} ${styles.enterPop}`} style={vars({ "--d": "420ms" })}>
            <div className={`${styles.card} ${styles.voiceCard} bg-white`}>
              <span className={`${styles.avatar} ${styles.voiceAvatar}`}>
                <Image src={creatorPhoto} alt="" fill sizes="4rem" className={styles.avatarPhoto} />
              </span>
              <span>
                <span className={`${styles.voiceLabel} font-bold`}>On a voice call</span>
                <span className={styles.bars}>
                  {waveform.map((height, i) => (
                    <span
                      key={i}
                      className={`${styles.bar} ${barGroups[i % 3]} bg-purple`}
                      style={vars({ "--h": height })}
                    />
                  ))}
                </span>
              </span>
            </div>
          </div>

          {/* Live: the dot pings and reactions float up. */}
          <div className={`${styles.at} ${styles.live} ${styles.enterPop}`} style={vars({ "--d": "300ms" })}>
            <div className={`${styles.card} ${styles.liveBody} bg-ink`}>
              <div className={`${styles.liveScreen} bg-plum`}>
                <Image
                  src={liveStreamPhoto}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 8rem, 7rem"
                  className={styles.livePhoto}
                />
                <span className={`${styles.liveBadge} bg-lime font-extrabold`}>
                  <span className={styles.liveDot}>
                    <span className={`${styles.ping} bg-ink`} />
                    <span className="bg-ink" />
                  </span>
                  LIVE
                </span>
                <span className={`${styles.heart} ${styles.heartA} text-purple`}>
                  <Heart />
                </span>
                <span className={`${styles.heart} ${styles.heartB} text-purple`}>
                  <Heart />
                </span>
                <span className={`${styles.react} bg-white text-purple`}>
                  <Heart />
                </span>
              </div>
            </div>
          </div>

          {/* Privacy, from lg up. */}
          <div className={`${styles.at} ${styles.privacy} ${styles.enterPop}`} style={vars({ "--d": "520ms" })}>
            <div className={`${styles.card} ${styles.privacyChip} bg-white font-bold`}>
              <span className={`${styles.privacyTick} bg-lime`}>
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.4 5 8.8l4.5-5.4" />
                </svg>
              </span>
              Screen capture restricted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 pt-7 pb-10 lg:min-h-[min(calc(100svh-6rem),48rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-4 lg:pb-14">
        <div className="flex flex-col items-start">
          <h1 className="isolate text-[length:clamp(2.125rem,10.8vw,3.75rem)] leading-[1.04] font-extrabold tracking-[-0.03em] lg:text-[48px] xl:text-[56px]">
            Beyond the feed.
            <span className="block text-purple lg:whitespace-nowrap">
              Into the{" "}
              <span className="relative inline-block">
                conversation.
                <span
                  aria-hidden="true"
                  className={`${styles.marker} absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] rounded-full bg-lime`}
                />
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-[1.5] text-pretty text-muted lg:mt-6 lg:text-xl lg:leading-[1.5]">
            Chat, call or go live with creators you love. Real people, real conversations, privacy by design.
          </p>
          <div
            className={`${styles.fadeUp} mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-8`}
            style={vars({ "--d": "120ms" })}
          >
            <ButtonLink href="/download" tone="dark" size="lg" className="motion-safe:active:scale-[0.98]">
              Get it on Google Play
            </ButtonLink>
            <ButtonLink href="/creators/apply" size="lg" className="motion-safe:active:scale-[0.98]">
              Become a creator
            </ButtonLink>
          </div>
          <p
            className={`${styles.fadeUp} mt-5 flex items-center gap-2 text-sm leading-[1.45] text-muted`}
            style={vars({ "--d": "220ms" })}
          >
            <ShieldCheck />
            <span>
              In-call screen capture restrictions ·{" "}
              <Link href="/demo" className="-mx-2 -my-3 inline-block px-2 py-3 font-bold text-purple hover:text-purple-hover">
                Tour
              </Link>
            </span>
          </p>
        </div>
        <HeroPreview />
      </div>
    </section>
  );
}
