import type { Metadata } from "next";
import { Suspense } from "react";
import { RefreshDiscovery } from "@/components/refresh-discovery";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { BiffleError, getBiffleToken } from "@/lib/biffle";
import { getLiveRooms } from "@/lib/biffle-discovery";

export const metadata: Metadata = {
  title: "Live streaming",
  description: "See who’s on air and join the conversation in the app.",
};

function SignInPrompt() {
  return (
    <div className="mt-4">
      <p className="mb-4 text-muted">Log in to see who’s live.</p>
      <ButtonLink href="/login?next=/live">Log in</ButtonLink>
    </div>
  );
}

async function LiveRooms() {
  const token = await getBiffleToken();
  if (!token) return <SignInPrompt />;

  let rooms;
  try {
    rooms = await getLiveRooms(token);
  } catch (error) {
    if (error instanceof BiffleError && [401, 403].includes(error.status)) return <SignInPrompt />;
    return (
      <>
        <RefreshDiscovery />
        <p className="mt-4 text-muted">The live feed is temporarily unavailable.</p>
      </>
    );
  }

  return (
    <>
      <RefreshDiscovery />
      {rooms.length === 0 ? (
        <p className="mt-4 text-muted">No creators are on air right now.</p>
      ) : (
        <ul className="mt-4 divide-y divide-ink/5">
          {rooms.map((room) => (
            <li key={room.room_id} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="font-semibold">{room.title}</p>
                <p className="text-sm text-muted">{room.host?.creator_name || room.host?.username}</p>
              </div>
              <span className="rounded-full bg-pink px-3 py-1 text-xs font-semibold text-ink">
                Live
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function LivePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <Eyebrow>Live</Eyebrow>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">Be there in the moment.</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        See which creators are on air and join their live rooms in the app.
      </p>
      <div className="mt-6"><ButtonLink href="/download" tone="dark">Get the app</ButtonLink></div>
      <section className="mt-10 rounded-[28px] bg-white p-6">
        <h2 className="text-lg font-semibold">On air now</h2>
        <Suspense fallback={<p className="mt-4 text-muted">Loading live rooms…</p>}>
          <LiveRooms />
        </Suspense>
      </section>
    </main>
  );
}
