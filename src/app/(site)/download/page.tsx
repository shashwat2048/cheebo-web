import type { Metadata } from "next";
import Image from "next/image";
import { GooglePlayLink } from "@/components/google-play-link";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Download",
  description: "Get the app for video calls, audio calls, chat, and live streams.",
};

export default function DownloadPage() {
  const cheeboAppUrl = process.env.CHEEBO_APP_URL;

  return (
    <main className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
      <div>
        <Eyebrow>Download</Eyebrow>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">
          Your next hello is one tap away.
        </h1>
        <p className="mt-4 max-w-md text-lg leading-8 text-muted">
          Open the app for private calls, chats, and live rooms.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <GooglePlayLink href={cheeboAppUrl} />
          <ButtonLink href="/explore" tone="ghost">Explore creators</ButtonLink>
        </div>
      </div>
      <div className="rounded-[32px] bg-ink p-8 text-white">
        <Image
          src="/images/cheebo-icon.png"
          alt="Cheebo app icon"
          width={80}
          height={80}
          className="mb-6 rounded-2xl"
        />
        <ul className="space-y-4 text-lg">
          <li>Private video and voice calls</li>
          <li>One-to-one chat</li>
          <li>Live streams with creators</li>
        </ul>
      </div>
    </main>
  );
}
