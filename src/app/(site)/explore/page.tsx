import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { CoffeeIcon, GamepadIcon, MusicIcon } from "@/components/icons";
import { FinalCta, GoodToKnow, Marker, NumberedCards, ShowcaseHero, TickChips } from "@/components/page-sections";
import { ExploreHeroVisual } from "@/components/page-visuals";
import { RefreshDiscovery } from "@/components/refresh-discovery";
import { ButtonLink, Portrait } from "@/components/ui";
import { BiffleError, getBiffleToken } from "@/lib/biffle";
import { getCreators } from "@/lib/biffle-discovery";
import creatorPhoto from "../../../../public/images/marketing/creator-photo.png";
import liveStreamPhoto from "../../../../public/images/marketing/live-stream-photo.png";
import videoCallPhoto from "../../../../public/images/marketing/video-call-photo.png";

export const metadata: Metadata = {
  title: "Explore creators",
  description: "Discover interesting people, shared interests and fresh conversations on Cheebo.",
};

const cta = { href: "/download", label: "Explore in the app" };

const gallery = [
  // Portrait photo in a wide frame: anchor near the top so her face is not cut off.
  { src: creatorPhoto, alt: "Smiling creator in a lilac top", position: "object-[50%_16%]" },
  { src: videoCallPhoto, alt: "Creator with headphones in a cosy room", position: "object-center" },
  { src: liveStreamPhoto, alt: "Creator smiling on a live stream", position: "object-center" },
];

/** Signed-in visitors also see who is available now. Others see the marketing page only. */
async function AvailableCreators() {
  const token = await getBiffleToken();
  if (!token) return null;

  let creators;
  try {
    creators = await getCreators(token);
  } catch (error) {
    if (error instanceof BiffleError && [401, 403].includes(error.status)) return null;
    return (
      <CreatorSection>
        <p className="text-muted">Creator availability is temporarily unavailable.</p>
      </CreatorSection>
    );
  }
  if (creators.length === 0) return null;

  return (
    <CreatorSection>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {creators.map((creator) => (
          <li key={creator.id} className="rounded-3xl bg-cream p-4">
            <div className="relative overflow-hidden rounded-[18px]">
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
              <p className="text-lg font-bold">{creator.name}</p>
              <span className="inline-flex shrink-0 items-center gap-2 py-1 text-xs font-bold">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full ${creator.status === "Online" ? "bg-purple" : creator.status === "Live" ? "bg-lime ring-1 ring-ink" : "bg-ink/20"}`}
                />
                {creator.status}
              </span>
            </div>
            {creator.description && <p className="mt-1 text-sm text-muted">{creator.description}</p>}
          </li>
        ))}
      </ul>
    </CreatorSection>
  );
}

function CreatorSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pb-5 lg:pb-20">
        <RefreshDiscovery />
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[46px]">
          Available now.
        </h2>
        {children}
      </div>
    </section>
  );
}

export default function ExplorePage() {
  return (
    <main>
      <ShowcaseHero
        label="Find your people"
        title={
          <>
            Find creators who{" "}
            <span className="text-purple">
              get your <Marker>vibe.</Marker>
            </span>
          </>
        }
        copy="Discover interesting people, shared interests and fresh conversations. Find someone you'd love to talk to, then connect in the app."
        actions={
          <>
            <ButtonLink href={cta.href} size="lg">
              {cta.label}
            </ButtonLink>
            <ButtonLink href="/products" size="lg" tone="ghost">
              See the features
            </ButtonLink>
          </>
        }
        visual={<ExploreHeroVisual />}
      >
        <TickChips items={["Music & culture", "Everyday life", "Gaming & hobbies"]} />
      </ShowcaseHero>

      <NumberedCards
        title="There's a conversation for everyone."
        cards={[
          { title: "Music & culture", copy: "Talk about the artists, shows and trends you love.", className: "bg-lavender", icon: <MusicIcon /> },
          { title: "Everyday life", copy: "Connect over the little things and big ideas.", className: "bg-lime", icon: <CoffeeIcon /> },
          { title: "Gaming & hobbies", copy: "Find creators who share your interests.", className: "bg-pink", icon: <GamepadIcon /> },
        ]}
        after={
          <div className="grid grid-cols-3 gap-2.5 rounded-3xl bg-lavender p-2.5">
            {gallery.map((photo) => (
              <div key={photo.alt} className="relative h-[120px] overflow-hidden rounded-2xl lg:h-[205px]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 72rem) 23rem, 30vw"
                  className={`object-cover ${photo.position}`}
                />
              </div>
            ))}
          </div>
        }
      />

      <Suspense fallback={null}>
        <AvailableCreators />
      </Suspense>

      <GoodToKnow>Creator discovery and availability are shown in the app.</GoodToKnow>
      <FinalCta cta={cta} />
    </main>
  );
}
