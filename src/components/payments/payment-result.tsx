"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { biffleApi } from "@/lib/biffle/client";
import { getAuthToken } from "@/lib/biffle/session";
import { Pill, primaryButtonClass } from "@/components/ui";
import { API_PATHS } from "@/constants/api";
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
        const result = await biffleApi<PaymentReply>(API_PATHS.payuVerify, {
          body: fields,
          token: getAuthToken(),
          signal: controller.signal,
        });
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
    <div className="flex flex-col items-start gap-5 rounded-[30px] bg-white p-6">
      <Pill>Payment status</Pill>
      <h1 aria-live="polite" className="text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-balance lg:text-[44px]">{titles[state]}</h1>
      {state === "unconfirmed" && (
        <p className="text-base leading-[1.45] text-muted">Check your coin balance before trying again. If you were charged, contact support with your payment reference.</p>
      )}
      {state !== "checking" && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/coins" className={primaryButtonClass}>Back to coins <span aria-hidden="true">↗</span></Link>
          <Link href="/support" className="text-[15px] leading-[1.45] font-bold text-purple hover:text-purple-hover">Contact support</Link>
        </div>
      )}
    </div>
  );
}
