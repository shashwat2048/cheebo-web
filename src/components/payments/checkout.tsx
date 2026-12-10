"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BiffleApiError, biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { type CoinPack, formatPackPrice, getCoinPacks } from "@/lib/biffle/coins";
import { getAuthToken } from "@/lib/biffle/session";
import { primaryButtonClass } from "@/components/ui";
import { API_PATHS } from "@/constants/api";

type PayUOrder = {
  actionURL: string;
  params: Record<string, string | number | boolean | null | undefined>;
};

const trustedPayUOrigins = ["https://secure.payu.in", "https://test.payu.in"];
export const pendingTransactionKey = "cheebo_pending_payu";

function submitPayUOrder(order: PayUOrder) {
  const url = new URL(order.actionURL);
  if (!trustedPayUOrigins.includes(url.origin) || url.pathname !== "/_payment" || !order.params?.txnid || !order.params.hash) {
    throw new Error("The payment service returned an invalid checkout.");
  }

  sessionStorage.setItem(pendingTransactionKey, String(order.params.txnid));
  const form = document.createElement("form");
  form.method = "POST";
  form.action = url.toString();
  form.hidden = true;
  for (const [name, value] of Object.entries(order.params)) {
    if (value === undefined || value === null) continue;
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = String(value);
    form.appendChild(input);
  }
  document.body.appendChild(form);
  HTMLFormElement.prototype.submit.call(form);
}

export function Checkout({ stage }: { stage: "summary" | "payment" }) {
  const id = useSearchParams().get("pack");
  const [pack, setPack] = useState<CoinPack>();
  const [issue, setIssue] = useState<"login" | "missing" | "error">();
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!id || !/^\d+$/.test(id)) return;
    const controller = new AbortController();
    getCoinPacks(controller.signal).then((packs) => {
      if (controller.signal.aborted) return;
      const match = packs.find((item) => String(item.id) === id);
      if (match) setPack(match);
      else setIssue("missing");
    }).catch((error) => {
      if (controller.signal.aborted) return;
      setIssue(error instanceof BiffleApiError && [401, 403].includes(error.status) ? "login" : "error");
    });
    return () => controller.abort();
  }, [id, attempt]);

  async function pay() {
    if (processing || !pack) return;
    setProcessing(true);
    setPaymentError("");
    try {
      const { data } = await biffleApi<BiffleEnvelope<PayUOrder>>(API_PATHS.purchaseCoins, {
        body: { coin_pack_id: Number(pack.id) },
        token: getAuthToken(),
      });
      submitPayUOrder(data);
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : "Could not start payment.");
      setProcessing(false);
    }
  }

  if (!id || !/^\d+$/.test(id) || issue === "missing") {
    return <p className="mt-6">Choose an available pack on the <Link className="font-semibold text-purple" href="/coins">coins page</Link>.</p>;
  }
  if (issue === "login") {
    const destination = `${stage === "summary" ? "/pay" : "/pay/checkout"}?pack=${id}`;
    return <p className="mt-6"><Link className="font-semibold text-purple" href={`/login?next=${encodeURIComponent(destination)}`}>Log in</Link> to continue.</p>;
  }
  if (issue === "error") {
    return <p role="alert" className="mt-6">Could not load this pack.{" "}
      <button type="button" className="font-semibold text-purple" onClick={() => {
        setIssue(undefined);
        setAttempt((value) => value + 1);
      }}>Try again</button>
    </p>;
  }
  if (!pack || String(pack.id) !== id) return <p role="status" className="mt-6">Loading your pack…</p>;

  const action = `${primaryButtonClass} mt-6 w-full`;

  return (
    <div className="mt-6 rounded-[30px] bg-white p-6">
      <div className="flex items-center justify-between">
        <p className="text-lg leading-[1.45] font-bold">{pack.coin_value} coins</p>
        <p className="text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em]">{formatPackPrice(pack)}</p>
      </div>
      {stage === "summary" ? (
        <Link href={`/pay/checkout?pack=${pack.id}`} className={action}>Continue to checkout <span aria-hidden="true">↗</span></Link>
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">Choose how to pay on PayU.</p>
          {paymentError && (
            <p role="alert" className="mt-4 rounded-lg bg-pink px-3 py-2 text-sm text-ink">
              {paymentError}
            </p>
          )}
          <button type="button" className={action} disabled={processing} onClick={() => void pay()}>
            {processing ? "Opening PayU…" : <>Continue to PayU <span aria-hidden="true">↗</span></>}
          </button>
        </>
      )}
    </div>
  );
}
