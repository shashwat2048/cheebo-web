import type { Metadata } from "next";
import { CheeboLogo } from "@/components/cheebo-logo";
import { AudioCard, ChatCard, LiveCard } from "@/components/mockups";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Products & services",
  description: "Everything on Cheebo: chat, audio, video, live, coins, and creator earnings.",
};

const services = [
  {
    title: "Chat",
    copy: "A message that can turn into a call, without the performance of a post.",
  },
  {
    title: "Audio calls",
    copy: "Just your voice, just your vibe. Headphones on, camera off.",
  },
  {
    title: "Video calls",
    copy: "A private room. You see who you are talking to, and nobody else does.",
  },
  {
    title: "Live streams",
    copy: "Be there in the moment when a creator opens the room.",
  },
  {
    title: "Cheebo coins",
    copy: "A balance for eligible time. You see the price before a call starts.",
  },
  {
    title: "Creator earnings",
    copy: "Go available or go live and get paid for eligible interactions.",
  },
];

export default function ProductsPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <Eyebrow>Products</Eyebrow>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
            Everything on Cheebo.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-muted">
            Six ways to be in the room. None of them is a feed.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ChatCard />
          <LiveCard />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-4xl font-semibold tracking-tight">
          Made for meaningful connections.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-[28px] bg-white p-6">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{service.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <AudioCard />
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[32px] bg-ink px-8 py-12 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CheeboLogo />
            <h2 className="mt-2 text-4xl font-semibold tracking-tight">
              Ready for your next hello?
            </h2>
          </div>
          <ButtonLink href="/download" tone="primary">
            Get the app
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
