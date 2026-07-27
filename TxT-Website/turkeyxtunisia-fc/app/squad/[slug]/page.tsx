import { notFound } from "next/navigation";
import StatCard from "@/components/StatCard";
import { getMembersCareerStats } from "@/lib/ea";
import { slugify, perGame, formatPercent } from "@/lib/utils";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const members = await getMembersCareerStats();
  const player = members.find((m) => slugify(m.name) === params.slug);
  return { title: player ? player.proName || player.name : "Player" };
}

export default async function PlayerPage({ params }: { params: { slug: string } }) {
  const members = await getMembersCareerStats();
  const player = members.find((m) => slugify(m.name) === params.slug);

  if (!player) notFound();

  const displayName = player.proName || player.name;

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">
        {player.position || "Squad"}
      </p>
      <h1 className="mt-2 font-display text-5xl text-ivory">{displayName}</h1>
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 font-sans text-sm text-muted">
        <div>
          <dt className="inline text-muted/70">EA username </dt>
          <dd className="inline text-ivory">{player.name}</dd>
        </div>
        {player.nationality && (
          <div>
            <dt className="inline text-muted/70">Nationality </dt>
            <dd className="inline text-ivory">{player.nationality}</dd>
          </div>
        )}
        {player.height && (
          <div>
            <dt className="inline text-muted/70">Height </dt>
            <dd className="inline text-ivory">{player.height} cm</dd>
          </div>
        )}
        {player.overall && (
          <div>
            <dt className="inline text-muted/70">Overall </dt>
            <dd className="inline text-gold">{player.overall}</dd>
          </div>
        )}
      </dl>

      <div className="mb-6 mt-10 flex items-center gap-4">
        <h2 className="font-display text-xl text-ivory">Club totals</h2>
        <div className="tx-divider flex-1" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Appearances" value={player.gamesPlayed} />
        <StatCard label="Goals" value={player.goals} />
        <StatCard label="Assists" value={player.assists} />
        <StatCard label="Avg rating" value={player.ratingAve} />
        <StatCard label="MOTM" value={player.manOfTheMatch ?? "0"} />
        <StatCard label="Red cards" value={player.redCards ?? "0"} />
        <StatCard label="Win rate" value={player.winRate ? formatPercent(player.winRate) : "—"} />
        <StatCard
          label="Pass success"
          value={player.passSuccessRate ? formatPercent(player.passSuccessRate) : "—"}
        />
      </div>

      <div className="mb-6 mt-10 flex items-center gap-4">
        <h2 className="font-display text-xl text-ivory">Per-game rates</h2>
        <div className="tx-divider flex-1" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <StatCard label="Goals / game" value={perGame(player.goals, player.gamesPlayed)} />
        <StatCard label="Assists / game" value={perGame(player.assists, player.gamesPlayed)} />
        <StatCard label="Passes / game" value={perGame(player.passesMade, player.gamesPlayed)} />
        <StatCard label="Tackles / game" value={perGame(player.tacklesMade, player.gamesPlayed)} />
      </div>
    </section>
  );
}
