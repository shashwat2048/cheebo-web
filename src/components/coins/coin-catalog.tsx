"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BiffleApiError, biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { type CoinPack, formatPackPrice, getCoinPacks } from "@/lib/biffle/coins";
import { clearAuthToken, getAuthToken } from "@/lib/biffle/session";
import { API_PATHS } from "@/constants/api";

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
      // An expired or revoked token is dropped so the site reads as signed out.
      if (error instanceof BiffleApiError && error.status === 401) clearAuthToken();
      setIssue(error instanceof BiffleApiError && [401, 403].includes(error.status) ? "login" : "error");
    });
    const token = getAuthToken();
    if (token) biffleApi<BiffleEnvelope<{ user_wallet?: { balance?: number } }>>(API_PATHS.walletBalance, { token, signal })
      .then(({ data }) => setBalance(data?.user_wallet?.balance ?? null))
      .catch(() => {});
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[30px] bg-lavender p-6">
        <p className="text-[15px] leading-[1.45] font-bold">Your balance</p>
        <p className="mt-3 text-6xl leading-[1.1] font-extrabold tracking-[-0.03em]">{balance?.toLocaleString("en-IN") ?? "—"}</p>
        {issue === "login" && <Link href="/login?next=/coins" className="mt-5 inline-flex text-[15px] leading-[1.45] font-bold text-purple">Log in to see your balance and available packs</Link>}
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
          const row = "flex items-center justify-between rounded-[18px] bg-white p-[18px] text-lg leading-[1.45] font-bold";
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
