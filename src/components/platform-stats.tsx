import {
  formatAsOfCaption,
  formatCompactPlus,
  formatCompactRupees,
  formatLanguageLine,
  getPlatformStats,
} from "@/lib/biffle/stats";

type Tile = { value: string; label: string };

/** Platform totals from the nightly snapshot. Renders nothing when it is unavailable. */
export async function PlatformStats({ variant = "home" }: { variant?: "home" | "creators" }) {
  const stats = await getPlatformStats();
  if (!stats) return null;

  const tiles: Tile[] = variant === "home"
    ? [
      { value: formatCompactPlus(stats.creators, "K"), label: "Creators onboarded" },
      { value: formatCompactPlus(stats.connections), label: "Connections" },
      { value: formatCompactRupees(stats.payouts), label: "Earned by creators" },
      { value: formatCompactPlus(stats.users), label: "Downloads" },
    ]
    : [
      ...(stats.activeCreators !== null
        ? [{ value: formatCompactPlus(stats.activeCreators, "K"), label: "Active creators" }]
        : []),
      { value: formatCompactPlus(stats.creators, "K"), label: "Creators onboarded" },
      { value: formatCompactRupees(stats.payouts), label: "Earned by creators" },
    ];
  const languages = formatLanguageLine(stats.activeLanguages, stats.activeLanguageCount);

  return (
    <section aria-labelledby="platform-stats" className="mx-auto max-w-6xl px-5 py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="platform-stats" className="text-2xl font-semibold tracking-tight">
          {variant === "home" ? "Cheebo so far" : "Creators on Cheebo"}
        </h2>
        <p className="text-sm text-muted">{formatAsOfCaption(stats.asOf)}</p>
      </div>
      <dl className={`mt-6 grid grid-cols-2 gap-4 ${tiles.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-[28px] bg-white p-6">
            <dt className="text-sm text-muted">{tile.label}</dt>
            <dd className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">{tile.value}</dd>
          </div>
        ))}
      </dl>
      {languages && <p className="mt-4 text-sm text-muted">{languages}</p>}
    </section>
  );
}
