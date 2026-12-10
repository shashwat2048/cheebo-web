import { cacheLife } from "next/cache";
import { requestBiffleResponse } from "@/lib/biffle";

export type PlatformLanguage = { code: string; name: string };

export type PlatformStats = {
  asOf: string;
  creators: number;
  connections: number;
  /** Whole rupees paid out to creators. */
  payouts: number;
  users: number;
  /** Null when the snapshot predates the field or the value is unusable. */
  activeCreators: number | null;
  activeLanguageCount: number | null;
  activeLanguages: PlatformLanguage[];
};

const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value);
}

function isCalendarDate(value: string) {
  const match = isoDate.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function optionalCount(value: unknown) {
  return isCount(value) && value >= 0 ? value : null;
}

function parseLanguages(value: unknown) {
  if (!Array.isArray(value)) return [];
  const languages: PlatformLanguage[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (item === null || typeof item !== "object") continue;
    const { code, name } = item as Record<string, unknown>;
    if (typeof code !== "string" || typeof name !== "string") continue;
    const trimmedCode = code.trim();
    const trimmedName = name.trim();
    if (!trimmedCode || !trimmedName || trimmedCode.length > 16 || trimmedName.length > 40) continue;
    const key = trimmedCode.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    languages.push({ code: trimmedCode, name: trimmedName });
  }
  return languages;
}

/** The four original totals are required; the newer fields are optional. */
export function parsePlatformStats(body: unknown): PlatformStats | null {
  if (body === null || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (typeof record.asOf !== "string" || !isCalendarDate(record.asOf)) return null;
  const { creators, connections, payouts, users } = record;
  if (!isCount(creators) || !isCount(connections) || !isCount(payouts) || !isCount(users)) return null;
  return {
    asOf: record.asOf,
    creators,
    connections,
    payouts,
    users,
    activeCreators: optionalCount(record.activeCreators),
    activeLanguageCount: optionalCount(record.activeLanguageCount),
    activeLanguages: parseLanguages(record.activeLanguages),
  };
}

/**
 * The public snapshot is rolled nightly and rate limited per client, so it is
 * fetched on the server and shared by every visitor. A failure is kept only
 * briefly so the section returns once the API recovers.
 */
export async function getPlatformStats(): Promise<PlatformStats | null> {
  "use cache";
  try {
    const response = await requestBiffleResponse("biffle/stats/");
    const stats = response.ok ? parsePlatformStats(await response.json()) : null;
    if (stats) cacheLife("hours");
    else cacheLife("minutes");
    return stats;
  } catch {
    cacheLife("minutes");
    return null;
  }
}

/** "2026-12-02" → "As of 2 Dec 2026". */
export function formatAsOfCaption(asOf: string) {
  const match = isoDate.exec(asOf);
  if (!match || !isCalendarDate(asOf)) return "";
  return `As of ${Number(match[3])} ${months[Number(match[2]) - 1]} ${match[1]}`;
}

/** "Spoken in Hindi · English" — empty when there is nothing to say. */
export function formatLanguageLine(languages: PlatformLanguage[], count: number | null) {
  const names = languages.map((language) => language.name);
  const total = count !== null && count > names.length ? count : names.length;
  if (total <= 0) return "";
  if (names.length === 0) return `Spoken in ${total} ${total === 1 ? "language" : "languages"}`;
  const shown = names.slice(0, 8);
  const hidden = total - shown.length;
  const list = shown.join(" · ");
  return hidden > 0 ? `Spoken in ${list} and ${hidden} more` : `Spoken in ${list}`;
}

function tenths(value: number) {
  return value.toFixed(1).replace(/\.0$/, "");
}

/** Floors, so the plus suffix never overstates: 1872 → 1.8k, 550851 → 550k. */
function compactCount(abs: number, kilo: "k" | "K") {
  if (abs < 1000) return String(abs);
  if (abs < 10_000) return `${tenths(Math.floor(abs / 100) / 10)}${kilo}`;
  if (abs < 1_000_000) return `${Math.floor(abs / 1000)}${kilo}`;
  if (abs < 10_000_000) return `${tenths(Math.floor(abs / 100_000) / 10)}M`;
  return `${Math.floor(abs / 1_000_000)}M`;
}

/** Rupees use lakhs and crores: 3380400 → 33.8L. */
function compactRupees(abs: number) {
  if (abs < 100_000) return compactCount(abs, "k");
  if (abs < 10_000_000) return `${tenths(Math.floor(abs / 10_000) / 10)}L`;
  if (abs < 100_000_000) return `${tenths(Math.floor(abs / 1_000_000) / 10)}Cr`;
  return `${Math.floor(abs / 10_000_000)}Cr`;
}

export function formatCompactPlus(value: number, kilo: "k" | "K" = "k") {
  if (!Number.isSafeInteger(value)) return "";
  if (value === 0) return "0";
  return `${value < 0 ? "-" : ""}${compactCount(Math.abs(value), kilo)}+`;
}

export function formatCompactRupees(value: number) {
  if (!Number.isSafeInteger(value)) return "";
  if (value === 0) return "₹0";
  return `${value < 0 ? "-" : ""}₹${compactRupees(Math.abs(value))}+`;
}
