"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { biffleApi } from "@/lib/biffle/client";
import { pendingTransactionKey } from "./checkout";

type Result = { status?: string; payment_status?: string };
type PaymentReply = Result & { data?: Result & { transaction_details?: Record<string, Result> }; transaction_details?: Record<string, Result> };

export function PaymentResult() {
  const query = useSearchParams().toString();
  const [state, setState] = useState<"checking" | "unconfirmed" | "failed" | "paid">("checking");

  useEffect(() => {
    const fields = Object.fromEntries(new URLSearchParams(query));
    const id = fields.txnid;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      if (!id || sessionStorage.getItem(pendingTransactionKey) !== id) {
        setState("unconfirmed");
        return;
      }
      try {
        const result = await biffleApi<PaymentReply>("payment-result", { body: fields, signal: controller.signal });
        if (controller.signal.aborted) return;
        const transaction = result.data?.transaction_details?.[id] ?? result.transaction_details?.[id] ?? result.data ?? result;
        const status = (transaction.payment_status ?? transaction.status)?.toString().toLowerCase();
        if (status === "success" || status === "paid" || status === "captured") {
          setState("paid");
        } else if (status === "failure" || status === "failed" || status === "cancelled") {
          setState("failed");
        } else {
          setState("unconfirmed");
        }
      } catch {
        if (!controller.signal.aborted) setState("unconfirmed");
      }
    }, 0);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const titles = {
    checking: "Checking your payment…",
    unconfirmed: "We couldn’t confirm this payment",
    failed: "The payment didn’t go through",
    paid: "Payment confirmed",
  };

  return (
    <div className="rounded-[28px] bg-white p-8">
      <h1 aria-live="polite" className="text-4xl font-semibold tracking-tight">{titles[state]}</h1>
      {state === "unconfirmed" && (
        <p className="mt-3 text-muted">Check your coin balance before trying again. If you were charged, contact support with your payment reference.</p>
      )}
      {state !== "checking" && (
        <div className="mt-6 flex gap-5 text-sm font-semibold text-purple">
          <Link href="/coins">Back to coins</Link>
          <Link href="/support">Contact support</Link>
        </div>
      )}
    </div>
  );
}
