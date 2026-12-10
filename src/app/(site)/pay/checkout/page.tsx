import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Checkout } from "@/components/payments/checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Pay for Cheebo coins.",
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-lg px-5 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Checkout</h1>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Loading checkout…</p>}>
        {process.env.BIFFLE_PAYU_ENABLED === "true" ? (
          <Checkout stage="payment" />
        ) : (
          <p className="mt-6">To buy coins, <Link className="font-semibold text-purple" href="/download">open the app</Link>.</p>
        )}
      </Suspense>
    </main>
  );
}
