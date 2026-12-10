import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { RefreshDiscovery } from "@/components/refresh-discovery";
import { ButtonLink, Portrait } from "@/components/ui";
import { BiffleError, getBiffleToken } from "@/lib/biffle";
import { getCreators } from "@/lib/biffle-discovery";

export const metadata: Metadata = {
  title: "Explore",
  description: "Discover creators and see who is available on Cheebo.",
};

function SignInPrompt() {
  return (
    <div className="mt-10 rounded-[28px] bg-white p-6">
      <p className="mb-4">Log in to see creators and their current availability.</p>
      <ButtonLink href="/login?next=/explore">Log in</ButtonLink>
    </div>
  );
}

async function CreatorList() {
  const token = await getBiffleToken();
  if (!token) return <SignInPrompt />;

  let creators;
  try {
    creators = await getCreators(token);
  } catch (error) {
    if (error instanceof BiffleError && [401, 403].includes(error.status)) return <SignInPrompt />;
    return (
      <>
        <RefreshDiscovery />
        <p className="mt-10 text-muted">Creator availability is temporarily unavailable.</p>
      </>
    );
  }

  return (
    <>
      <RefreshDiscovery />
      {creators.length === 0 ? (
        <p className="mt-10 text-muted">No creators are available to show right now.</p>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {creators.map((creator) => (
            <li key={creator.id} className="rounded-[28px] bg-white p-4">
              <div className="relative overflow-hidden rounded-[22px]">
                <Portrait name={creator.name} className="h-44" />
                {creator.avatar && (
                  <Image
                    src={creator.avatar}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <p className="text-lg font-semibold">{creator.name}</p>
                <span className="inline-flex shrink-0 items-center gap-2 py-1 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${creator.status === "Online" ? "bg-purple" : creator.status === "Live" ? "bg-pink ring-1 ring-ink" : "bg-ink/20"}`}
                  />
                  {creator.status}
                </span>
              </div>
              {creator.description && <p className="mt-1 text-sm text-muted">{creator.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function ExplorePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-5xl font-semibold tracking-tight">Discover</h1>
      <p className="mt-3 max-w-xl text-lg leading-8 text-muted">
        See who’s online, then open the app to start a conversation.
      </p>
      <div className="mt-5"><ButtonLink href="/download" tone="ghost">Get the app</ButtonLink></div>
      <Suspense fallback={<p className="mt-10 text-muted">Loading creators…</p>}>
        <CreatorList />
      </Suspense>
    </main>
  );
}
