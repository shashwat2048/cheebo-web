import type { Metadata } from "next";
import { CheeboLogo } from "@/components/cheebo-logo";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Cheebo is a place for real conversations, built beside Biffle.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <Eyebrow>About</Eyebrow>
      <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
        A room, not a feed.
      </h1>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <article className="rounded-[28px] bg-white p-6 lg:col-span-2">
          <p className="text-lg leading-8">
            Cheebo is for the part of the internet that still feels like
            talking. You find a person, you say hello, and the conversation
            stays between you.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            The same creators you already know can be online here. If they are
            available for a call, you will see it. If they are live, the room
            is open. The website is new. The people are not a separate network.
          </p>
        </article>
        <article className="rounded-[28px] bg-ink p-6 text-white">
          <CheeboLogo />
          <p className="mt-4 text-3xl font-semibold tracking-tight">
            Beyond the feed. Into the conversation.
          </p>
        </article>
      </div>
    </main>
  );
}
