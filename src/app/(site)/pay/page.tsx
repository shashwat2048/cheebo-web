import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Checkout } from "@/components/payments/checkout";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Payment summary",
  description: "Review a Cheebo coin pack before you pay.",
};

export default function PayPage() {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <Eyebrow>Payment</Eyebrow>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Summary</h1>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading the pack…</p>}>
        {process.env.BIFFLE_PAYU_ENABLED === "true" ? (
          <Checkout stage="summary" />
        ) : (
          <p className="mt-6">To buy coins, <Link className="font-semibold text-purple" href="/download">open the app</Link>.</p>
        )}
      </Suspense>
    </main>
  );
}
