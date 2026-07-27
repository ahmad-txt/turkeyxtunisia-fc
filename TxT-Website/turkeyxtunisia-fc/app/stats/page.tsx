import StatCard from "@/components/StatCard";
import { getClubOverallStats } from "@/lib/ea";
import { perGame, formatPercent } from "@/lib/utils";

export const metadata = { title: "Statistics" };

export default async function StatsPage() {
  const overall = (await getClubOverallStats()) as any;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Deep dive</p>
      <h1 className="mt-2 font-display text-4xl text-ivory">Club statistics</h1>

      {!overall ? (
        <p className="mt-8 rounded-sm border border-line bg-surface p-6 font-sans text-muted">
          Couldn't reach EA's Pro Clubs API just now — try again shortly.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Games played" value={overall.gamesPlayed} />
          <StatCard label="Wins" value={overall.wins} />
          <StatCard label="Draws" value={overall.ties} />
          <StatCard label="Losses" value={overall.losses} />
          <StatCard label="Goals for" value={overall.goals} />
          <StatCard label="Goals against" value={overall.goalsAgainst} />
          <StatCard label="Clean sheets" value={overall.cleanSheetsAgainst ?? overall.shots ?? "—"} />
          <StatCard
            label="Goals / game"
            value={perGame(overall.goals, overall.gamesPlayed)}
          />
        </div>
      )}
    </section>
  );
}
