import Image from "next/image";
import homeHero from "../../../public/images/marketing/home-hero.png";
import {
  AudioCard,
  CallCard,
  ChatCard,
  CreatorPortrait,
  EarningsCard,
  LiveCard,
} from "@/components/mockups";
import { ButtonLink, Eyebrow, FaqList } from "@/components/ui";

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <Eyebrow>Now in conversation</Eyebrow>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Beyond the feed.
            <span className="block">Into the conversation.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">
            One-to-one calls, voice, chat, and live streams with people you
            choose. Closer than a follow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/download">Get the app</ButtonLink>
            <ButtonLink href="/explore" tone="ghost">
              Explore creators
            </ButtonLink>
          </div>
        </div>
        <Image
          src={homeHero}
          alt="Cheebo preview showing a private video call, a chat message, and a live stream"
          sizes="(min-width: 72rem) 31.6rem, (min-width: 64rem) 45vw, calc(100vw - 2.5rem)"
          fetchPriority="high"
          loading="eager"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Closer than a follow.
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <CallCard />
          <ChatCard />
          <AudioCard />
          <LiveCard />
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="rounded-full bg-lavender px-3 py-1 text-xs font-semibold tracking-wide text-ink">
              FOR CREATORS
            </span>
            <h2 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">
              Be yourself.
              <span className="block">Make it count.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              Turn conversations into earning opportunities. Set up your
              profile, go available or go live, and get paid for eligible
              interactions.
            </p>
            <div className="mt-8">
              <ButtonLink href="/creators/apply" tone="white">
                Apply as a creator
              </ButtonLink>
            </div>
            <p className="mt-4 text-xs text-white/60">
              Earnings and eligibility are subject to creator terms.
            </p>
          </div>
          <div className="grid items-end gap-4 sm:grid-cols-[1fr_0.9fr]">
            <CreatorPortrait />
            <EarningsCard />
          </div>
        </div>
      </section>

      <section className="bg-lime">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-wide">
              SAFETY FIRST
            </span>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Your moments.
              <span className="block">Your boundaries.</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-ink/70">
              Private by design. You choose who you talk to, and you can leave
              any conversation. Blocking, reporting, and creator controls sit
              next to the call — not in a settings maze.
            </p>
            <div className="mt-8">
              <ButtonLink href="/safety" tone="dark">
                Read how safety works
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-[28px] bg-white p-6">
            <p className="text-sm font-semibold">A private call stays private</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>No public feed of your conversations.</li>
              <li>Leave, block, or report without finishing the call.</li>
              <li>Creators can end a session the moment a line is crossed.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-semibold tracking-tight">
          A few things you might ask.
        </h2>
        <div className="mt-8">
          <FaqList />
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[32px] bg-purple px-8 py-12 text-white sm:flex-row sm:items-center">
          <h2 className="max-w-lg text-4xl font-semibold tracking-tight sm:text-5xl">
            Your next hello is one tap away.
          </h2>
          <ButtonLink href="/download" tone="white">
            Get Cheebo
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
