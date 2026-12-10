import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Checkout } from "@/components/payments/checkout";
import { Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Payment summary",
  description: "Review a Cheebo coin pack before you pay.",
};

export default function PayPage() {
  const enabled = process.env.BIFFLE_PAYU_ENABLED === "true";

  return (
    <main className="mx-auto max-w-[830px] px-5 py-5 lg:py-16">
      <Pill>{enabled ? "Step 02 / 03" : "Payment"}</Pill>
      <h1 className="mt-5 text-[40px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[52px]">{enabled ? "Review your order." : "Payment summary"}</h1>
      {enabled && <p className="mt-5 text-base leading-[1.45] text-muted">Check your pack and total before you continue.</p>}
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading the pack…</p>}>
        {enabled ? (
          <Checkout stage="summary" />
        ) : (
          <p className="mt-6">To buy coins, <Link className="font-semibold text-purple" href="/download">open the app</Link>.</p>
        )}
      </Suspense>
    </main>
  );
}
