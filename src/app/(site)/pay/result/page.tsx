import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentResult } from "@/components/payments/payment-result";

export const metadata: Metadata = {
  title: "Payment result",
  description: "Your Cheebo coin payment result.",
  referrer: "no-referrer",
};

export default function PayResultPage() {
  return (
    <main className="mx-auto max-w-[830px] px-5 py-5 lg:py-16">
      <Suspense fallback={<p className="text-sm text-muted">Loading the result…</p>}>
        <PaymentResult />
      </Suspense>
    </main>
  );
}
