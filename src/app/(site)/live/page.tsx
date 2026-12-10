import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { FinalCta, GoodToKnow, NumberedCards } from "@/components/page-sections";
import {
  DiscoverPreview,
  GoLivePreview,
  InteractPreview,
  JoinPreview,
  LiveDot,
  LiveHeroVisual,
  PlayIcon,
} from "@/components/live-visuals";
import { RefreshDiscovery } from "@/components/refresh-discovery";
import { ButtonLink, Pill } from "@/components/ui";
import { BiffleError, getBiffleToken } from "@/lib/biffle";
import { getLiveRooms } from "@/lib/biffle-discovery";

export const metadata: Metadata = {
  title: "Live streaming",
  description: "Drop into live streams, discover creators and share moments as they happen.",
};

const cta = { href: "/download", label: "Watch live in Cheebo", icon: <PlayIcon /> };

/** Signed-in visitors also see who is on air. Others see the marketing page only. */
async function OnAirNow() {
  const token = await getBiffleToken();
  if (!token) return null;

  let rooms;
  try {
    rooms = await getLiveRooms(token);
  } catch (error) {
    if (error instanceof BiffleError && [401, 403].includes(error.status)) return null;
    return <OnAirSection><p className="text-muted">The live feed is temporarily unavailable.</p></OnAirSection>;
  }
  if (rooms.length === 0) {
    return <OnAirSection><p className="text-muted">No creators are on air right now.</p></OnAirSection>;
  }

  return (
    <OnAirSection>
      <ul className="divide-y divide-ink/10 rounded-3xl bg-cream px-6">
        {rooms.map((room) => (
          <li key={room.room_id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="font-bold">{room.title}</p>
              <p className="text-sm text-muted">{room.host?.creator_name || room.host?.username}</p>
            </div>
            <span className="rounded-[14px] bg-lime px-[9px] py-1.5 text-[11px] font-bold text-ink">● LIVE</span>
          </li>
        ))}
      </ul>
    </OnAirSection>
  );
}

function OnAirSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pb-5 lg:pb-20">
        <RefreshDiscovery />
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[46px]">On air now.</h2>
        {children}
      </div>
    </section>
  );
}

function LiveHero() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-12 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-lavender p-2.5 text-xs leading-[1.45] font-bold text-purple uppercase">
            <LiveDot className="bg-purple" />
            In the moment
          </span>
          <h1 className="isolate text-[44px] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance lg:text-[56px] xl:text-[64px]">
            The good vibes are{" "}
            <span className="relative inline-block text-purple">
              live.
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.3em] -rotate-1 rounded-full bg-lime"
              />
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-[1.5] text-muted lg:text-xl lg:leading-[1.5]">
            Drop into live streams, discover creators and share moments as they happen. Never just another scroll.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <ButtonLink href={cta.href} size="lg">
              {cta.icon}
              {cta.label}
            </ButtonLink>
            <ButtonLink href="/explore" size="lg" tone="ghost">
              Explore creators
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-2 text-[13px] leading-[1.45] font-semibold">
            {["Real creators", "Chat while you watch", "Join when they go live"].map((item) => (
              <li key={item} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-ink/5">
                <span aria-hidden="true" className="text-purple">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <LiveHeroVisual />
      </div>
    </section>
  );
}

function CreatorBand() {
  return (
    <section className="overflow-hidden bg-purple text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start gap-5">
          <Pill tone="lime">For creators</Pill>
          <h2 className="text-[38px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">
            Got a vibe to share? <span className="text-lime">Go live.</span>
          </h2>
          <p className="max-w-lg text-base leading-[1.5] text-white/85 lg:text-xl lg:leading-[1.5]">
            Set up your creator profile, go live when it suits you, and get paid for eligible interactions.
            Earnings depend on activity and applicable creator terms.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/creators/apply" size="lg" tone="white">
              Become a creator
            </ButtonLink>
            <Link href="/creators" className="text-[15px] font-bold underline-offset-4 hover:underline">
              How it works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <GoLivePreview />
      </div>
    </section>
  );
}

export default function LivePage() {
  return (
    <main>
      <LiveHero />

      <NumberedCards
        title="Live feels different."
        cards={[
          {
            title: "Discover",
            copy: "Find creators who are live right now, all in one place in the app.",
            className: "bg-lavender",
            media: <DiscoverPreview />,
          },
          {
            title: "Join",
            copy: "Tune into the streams that interest you with a single tap.",
            className: "bg-lime",
            media: <JoinPreview />,
          },
          {
            title: "Interact",
            copy: "Chat and react with the creator and the community, in the moment.",
            className: "bg-pink",
            media: <InteractPreview />,
          },
        ]}
      />

      <Suspense fallback={null}>
        <OnAirNow />
      </Suspense>

      <CreatorBand />

      <GoodToKnow>Live sessions and availability depend on creators.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
