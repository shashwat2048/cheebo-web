import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Creator application",
  description: "Confirmation of your Cheebo creator application.",
  robots: { index: false, follow: false },
};

async function Status() {
  const received = (await cookies()).get("cheebo_application_received")?.value === "1";

  return (
    <div className="rounded-[28px] bg-lavender p-8">
      <h1 className="text-4xl font-semibold tracking-tight">
        {received ? "We have your application." : "Creator applications"}
      </h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        {received
          ? "We’ll review your application and contact you using the details you provided."
          : "If you’ve applied and need an update, contact support."}
      </p>
      <Link
        href={received ? "/creators" : "/support"}
        className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
      >
        {received ? "Back to creators" : "Contact support"}
      </Link>
    </div>
  );
}

export default function CreatorStatusPage() {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <Suspense fallback={<p className="text-sm text-muted">Loading the application…</p>}>
        <Status />
      </Suspense>
    </main>
  );
}
