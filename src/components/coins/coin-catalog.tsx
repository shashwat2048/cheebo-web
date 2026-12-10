"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BiffleApiError, biffleApi, type BiffleEnvelope } from "@/lib/biffle/client";
import { type CoinPack, formatPackPrice, getCoinPacks } from "@/lib/biffle/coins";
import { clearAuthToken, getAuthToken } from "@/lib/biffle/session";
import { API_PATHS } from "@/constants/api";
import coin from "../../../public/images/cheebo_coin.png";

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

  const row = "flex items-center gap-3 rounded-[22px] border border-[#e4dfd9] bg-white p-4 text-lg leading-[1.45] font-bold transition";

  return (
    <div className="mt-8 lg:mt-10">
      <div className="relative overflow-hidden rounded-[30px] bg-lavender p-6 lg:p-9">
        <Image src={coin} alt="" sizes="16rem" className="pointer-events-none absolute -right-8 -bottom-12 h-auto w-40 rotate-12 opacity-90 lg:-right-6 lg:-bottom-20 lg:w-64" />
        <Image src={coin} alt="" sizes="6rem" className="pointer-events-none absolute top-5 right-24 hidden h-auto w-16 -rotate-12 sm:block lg:right-56 lg:w-20" />
        <div className="relative max-w-[70%] lg:max-w-xl">
          <p className="text-[15px] leading-[1.45] font-bold">Your balance</p>
          <p className="mt-3 flex items-center gap-3 text-6xl leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-7xl">
            <Image src={coin} alt="" sizes="4rem" className="size-12 lg:size-16" />
            {balance?.toLocaleString("en-IN") ?? "—"}
          </p>
          {issue === "login" && <p className="mt-5 text-base leading-[1.45] text-muted lg:text-lg">
            <Link href="/login?next=/coins" className="font-extrabold text-purple underline underline-offset-4 hover:text-purple-hover">Log in</Link>{" "}
            to see your balance and available packs.
          </p>}
          {!webCheckoutEnabled && <p className="mt-5 text-[15px] leading-[1.45] text-muted">
            To buy coins, <Link className="font-bold text-purple" href="/download">open the app</Link>.
          </p>}
        </div>
      </div>
      {issue === "error" && <p role="alert" className="mt-6">Coin packs are unavailable.{" "}
        <button type="button" className="font-semibold text-purple" onClick={() => {
          setIssue(undefined);
          setAttempt((value) => value + 1);
        }}>Try again</button>
      </p>}
      {!issue && !packs && <p role="status" className="mt-6">Loading coin packs…</p>}
      {packs?.length === 0 && <p className="mt-6">No coin packs are available for this account.</p>}
      {!!packs?.length && <>
        <h2 className="mt-10 text-2xl leading-[1.2] font-extrabold tracking-[-0.02em]">Coin packs</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {packs.map((pack) => {
            const content = (
              <>
                <Image src={coin} alt="" sizes="2.5rem" className="size-10 shrink-0" />
                <span className="min-w-0">
                  {Number(pack.coin_value).toLocaleString("en-IN")} <span className="font-medium text-muted">coins</span>
                </span>
                <span className="ml-auto rounded-full bg-lavender px-4 py-1.5 text-base whitespace-nowrap">{formatPackPrice(pack)}</span>
              </>
            );
            return webCheckoutEnabled ? (
              <Link key={pack.id} href={`/pay?pack=${pack.id}`} className={`${row} hover:border-purple hover:shadow-[0_8px_24px_rgba(99,52,218,0.12)]`}>{content}</Link>
            ) : (
              <div key={pack.id} className={row}>{content}</div>
            );
          })}
        </div>
      </>}
    </div>
  );
}
