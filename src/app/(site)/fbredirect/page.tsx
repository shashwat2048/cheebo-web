import type { Metadata } from "next";
import { Suspense } from "react";
import { GooglePlayLink } from "@/components/google-play-link";
import { biffleRequest } from "@/lib/biffle";

export const metadata: Metadata = {
  title: "Continue to Google Play",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function StoreLink({ searchParams }: Pick<PageProps<"/fbredirect">, "searchParams">) {
  const appUrl = process.env.CHEEBO_APP_URL;
  const { fbclid } = await searchParams;
  let trackedUrl: string | undefined;
  if (!appUrl && typeof fbclid === "string" && fbclid.trim() && fbclid.length <= 512) {
    try {
      const query = new URLSearchParams({ fbclid: fbclid.trim() });
      const { data } = await biffleRequest<{ data: { redirect_url: string } }>(
        `attribution/redirect/fb_redirect/?${query}`,
      );
      const url = new URL(data.redirect_url);
      if (url.origin === "https://play.google.com" && url.pathname === "/store/apps/details"
        && url.searchParams.get("id") === "ai.biffle") {
        trackedUrl = url.href;
      }
    } catch {
      // The store link still works when attribution is unavailable.
    }
  }

  return <GooglePlayLink href={appUrl || trackedUrl} appName={appUrl ? "Cheebo" : "Biffle"} />;
}

export default function AppRedirectPage({ searchParams }: PageProps<"/fbredirect">) {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <h1 className="mb-6 text-4xl font-semibold tracking-tight">Continue to Google Play</h1>
      <Suspense fallback={<p className="text-muted">Preparing your download link…</p>}>
        <StoreLink searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
