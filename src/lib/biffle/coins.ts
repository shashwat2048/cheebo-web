import { biffleApi, type BiffleEnvelope } from "./client";

export type CoinPack = {
  id: number | string;
  coin_value: number;
  amount: number | string;
  discounted_price?: number | string | null;
  currency?: string;
};

export function formatPackPrice(pack: CoinPack) {
  const discount = Number(pack.discounted_price);
  const amount = Number.isFinite(discount) && discount > 0 ? discount : Number(pack.amount);
  const currency = pack.currency && /^[A-Z]{3}$/.test(pack.currency) ? pack.currency : "INR";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export async function getCoinPacks(signal?: AbortSignal) {
  const { data } = await biffleApi<BiffleEnvelope<CoinPack[]>>("coin-packs", { signal });
  if (!Array.isArray(data)) throw new Error("Coin packs are unavailable right now.");
  return data.filter((pack) =>
    /^\d+$/.test(String(pack.id)) &&
    Number.isFinite(Number(pack.amount)) &&
    Number(pack.coin_value) > 0
  );
}
