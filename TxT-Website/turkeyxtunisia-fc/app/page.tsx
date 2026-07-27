import Image from "next/image";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import { getClubInfo, getClubOverallStats } from "@/lib/ea";
import { formatPercent, perGame } from "@/lib/utils";

export default async function HomePage() {
  const [info, overall] = await Promise.all([getClubInfo(), getClubOverallStats()]);

  const wins = (overall as any)?.wins;
  const losses = (overall as any)?.losses;
  const ties = (overall as any)?.ties;
  const games = (overall as any)?.gamesPlayed;
  const winRate =
    games && wins ? formatPercent((parseFloat(wins) / parseFloat(games)) * 100) : "—";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-cross-fade absolute inset-0" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-24 text-center md:py-32">
          <Image
            src="/crest.png"
            alt="TurkeyxTunisia FC crest"
            width={160}
            height={160}
            className="reveal h-36 w-36 object-contain md:h-44 md:w-44"
            priority
          />
          <div className="reveal">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">
              Est. 2022 · Crossplay · Xbox / PS5 / PC
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold text-ivory md:text-7xl">
              {info?.name || "TurkeyxTunisia"} <span className="text-gold">FC</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl font-sans text-muted">
              The official home of TurkeyxTunisia FC — squad, match centre, deep statistics and
              club history, pulled straight from EA Sports FC Pro Clubs.
            </p>
          </div>
          <div className="reveal flex gap-4">
            <Link
              href="/squad"
              className="rounded-sm border border-gold px-6 py-3 font-sans text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-bg"
            >
              View squad
            </Link>
            <Link
              href="/matches"
              className="rounded-sm border border-line px-6 py-3 font-sans text-sm uppercase tracking-widest text-ivory transition-colors hover:border-gold-dim"
            >
              Recent matches
            </Link>
          </div>
        </div>
      </section>

      {/* Live club snapshot */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center gap-4">
          <h2 className="font-display text-2xl text-ivory">Club snapshot</h2>
          <div className="tx-divider flex-1" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Games played" value={games ?? "—"} />
          <StatCard label="Win rate" value={winRate} />
          <StatCard
            label="Record"
            value={wins && losses && ties ? `${wins}-${ties}-${losses}` : "—"}
          />
          <StatCard label="Goal avg / game" value={perGame((overall as any)?.goals, games)} />
        </div>
        <p className="mt-6 font-sans text-xs text-muted">
          Live from the EA Pro Clubs API · refreshes automatically every 15 minutes. If a number
          shows "—", EA's API is likely mid-hiccup — it usually recovers on its own.
        </p>
      </section>
    </>
  );
}
