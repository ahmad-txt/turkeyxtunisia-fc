import Link from "next/link";
import { slugify } from "@/lib/utils";
import type { MemberStats } from "@/lib/ea";

export default function PlayerCard({ player }: { player: MemberStats }) {
  const displayName = player.proName || player.name;
  return (
    <Link
      href={`/squad/${slugify(player.name)}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-gold-dim hover:shadow-[0_0_0_1px_rgba(201,162,75,0.15)]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-muted">
            {player.position || "—"}
          </p>
          <h3 className="mt-1 font-display text-xl text-ivory group-hover:text-gold-bright">
            {displayName}
          </h3>
        </div>
        {player.overall && (
          <span className="font-mono text-2xl text-gold">{player.overall}</span>
        )}
      </div>
      <dl className="mt-6 grid grid-cols-3 gap-2 font-mono text-sm text-ivory">
        <div>
          <dt className="text-[10px] uppercase tracking-widest text-muted">Apps</dt>
          <dd>{player.gamesPlayed}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-widest text-muted">Goals</dt>
          <dd>{player.goals}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-widest text-muted">Assists</dt>
          <dd>{player.assists}</dd>
        </div>
      </dl>
    </Link>
  );
}
