import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { Arrow } from "@/components/page-sections";
import { ButtonLink, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Creator application",
  description: "Confirmation of your Cheebo creator application.",
  robots: { index: false, follow: false },
};

async function Status() {
  const received = (await cookies()).get("cheebo_application_received")?.value === "1";

  return (
    <div className="flex flex-col items-start gap-5 rounded-[30px] bg-white p-6">
      <Pill>Application status</Pill>
      <h1 className="text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">
        {received ? "You're on the list." : "Creator applications"}
      </h1>
      <p className="text-base leading-[1.45] text-muted">
        {received
          ? "We’ll review your application and contact you using the details you provided."
          : "If you’ve applied and need an update, contact support."}
      </p>
      {received && (
        <div className="flex w-full flex-col gap-3 rounded-[20px] bg-lime p-5">
          <p aria-hidden="true" className="text-[32px] leading-[1.1] font-extrabold">✓</p>
          <p className="text-base leading-[1.45] font-bold">Application received</p>
        </div>
      )}
      <ButtonLink href={received ? "/creators" : "/support"} size="lg">
        {received ? "Back to creators" : "Contact support"} <Arrow />
      </ButtonLink>
    </div>
  );
}

export default function CreatorStatusPage() {
  return (
    <main className="mx-auto max-w-[830px] px-5 py-5 lg:py-16">
      <Suspense fallback={<p className="text-sm text-muted">Loading the application…</p>}>
        <Status />
      </Suspense>
    </main>
  );
}
