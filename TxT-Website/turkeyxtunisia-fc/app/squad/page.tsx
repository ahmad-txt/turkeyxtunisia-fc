import PlayerCard from "@/components/PlayerCard";
import { getMembersCareerStats } from "@/lib/ea";

export const metadata = { title: "Squad" };

export default async function SquadPage() {
  const members = await getMembersCareerStats();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">First team</p>
        <h1 className="mt-2 font-display text-4xl text-ivory">Squad</h1>
      </div>

      {members.length === 0 ? (
        <p className="rounded-sm border border-line bg-surface p-6 font-sans text-muted">
          Couldn't reach EA's Pro Clubs API just now. This page pulls the squad live, so check
          back shortly — EA's endpoint occasionally has downtime.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((player) => (
            <PlayerCard key={player.name} player={player} />
          ))}
        </div>
      )}
    </section>
  );
}
