import type { Metadata } from "next";
import { Suspense } from "react";
import { FinalCta, GoodToKnow, NumberedCards, PhonePreview, SplitHero } from "@/components/page-sections";
import { RefreshDiscovery } from "@/components/refresh-discovery";
import { BiffleError, getBiffleToken } from "@/lib/biffle";
import { getLiveRooms } from "@/lib/biffle-discovery";
import liveStreamPhoto from "../../../../public/images/marketing/live-stream-photo.png";

export const metadata: Metadata = {
  title: "Live streaming",
  description: "Drop into live streams, discover creators and share moments as they happen.",
};

const cta = { href: "/download", label: "Watch live in Cheebo" };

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

export default function LivePage() {
  return (
    <main>
      <SplitHero
        label="In the moment"
        title={<>The good vibes are <span className="text-purple">live.</span></>}
        copy="Drop into live streams, discover creators and share moments as they happen. Never just another scroll."
        cta={cta}
        preview={<PhonePreview src={liveStreamPhoto} alt="Creator smiling on a live stream" title="● LIVE  •  Creator session" />}
      />

      <NumberedCards
        title="Live feels different."
        cards={[
          { title: "Discover", copy: "Find live creators in the app.", className: "bg-lavender" },
          { title: "Join", copy: "Tune into streams that interest you.", className: "bg-lime" },
          { title: "Interact", copy: "Connect with the creator and community.", className: "bg-pink" },
        ]}
      />

      <Suspense fallback={null}>
        <OnAirNow />
      </Suspense>

      <GoodToKnow>Live sessions and availability depend on creators.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
