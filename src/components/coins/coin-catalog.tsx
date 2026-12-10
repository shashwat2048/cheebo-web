"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BiffleApiError, biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { type CoinPack, formatPackPrice, getCoinPacks } from "@/lib/biffle/coins";

export function CoinCatalog({ webCheckoutEnabled }: { webCheckoutEnabled: boolean }) {
  const [packs, setPacks] = useState<CoinPack[]>();
  const [balance, setBalance] = useState<number | null>(null);
  const [issue, setIssue] = useState<"login" | "error">();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    getCoinPacks(signal).then(setPacks).catch((error) => {
      if (signal.aborted) return;
      setIssue(error instanceof BiffleApiError && [401, 403].includes(error.status) ? "login" : "error");
    });
    biffleApi<BiffleEnvelope<{ user_wallet?: { balance?: number } }>>("wallet", { signal })
      .then(({ data }) => setBalance(data?.user_wallet?.balance ?? null))
      .catch(() => {});
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[28px] bg-lavender p-6">
        <p className="text-sm font-semibold">Your balance</p>
        <p className="mt-3 text-6xl font-semibold tracking-tight">{balance?.toLocaleString("en-IN") ?? "—"}</p>
        {issue === "login" && <Link href="/login?next=/coins" className="mt-5 inline-flex text-sm font-semibold text-purple">Log in to see your balance and available packs</Link>}
      </div>
      <div className="space-y-3">
        {!webCheckoutEnabled && <p className="rounded-2xl bg-white px-5 py-4">
          To buy coins, <Link className="font-semibold text-purple" href="/download">open the app</Link>.
        </p>}
        {issue === "error" && <p role="alert">Coin packs are unavailable.{" "}
          <button type="button" className="font-semibold text-purple" onClick={() => {
            setIssue(undefined);
            setAttempt((value) => value + 1);
          }}>Try again</button>
        </p>}
        {!issue && !packs && <p role="status">Loading coin packs…</p>}
        {packs?.length === 0 && <p>No coin packs are available for this account.</p>}
        {packs?.map((pack) => {
          const price = (
            <>
              <span>{pack.coin_value} coins</span>
              <span>{formatPackPrice(pack)}</span>
            </>
          );
          const row = "flex items-center justify-between rounded-[24px] bg-white px-5 py-4 font-semibold";
          return webCheckoutEnabled ? (
            <Link key={pack.id} href={`/pay?pack=${pack.id}`} className={row}>{price}</Link>
          ) : (
            <div key={pack.id} className={row}>{price}</div>
          );
        })}
      </div>
    </div>
  );
}
