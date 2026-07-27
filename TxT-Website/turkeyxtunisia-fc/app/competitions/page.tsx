import StatCard from "@/components/StatCard";
import { getVpgData } from "@/lib/vpg";

export const metadata = { title: "Competitions" };
export const revalidate = 300; // 5 min — admin edits should show up quickly

export default async function CompetitionsPage() {
  const data = await getVpgData();
  const hasStandings = data.played > 0 || data.position !== null;
  const goalDiff = data.goalsFor - data.goalsAgainst;

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">
        {data.competitionName || "VPG"}
      </p>
      <h1 className="mt-2 font-display text-4xl text-ivory">Competitions</h1>
      {(data.season || data.division) && (
        <p className="mt-2 font-sans text-muted">
          {[data.season, data.division].filter(Boolean).join(" · ")}
        </p>
      )}

      {!hasStandings ? (
        <p className="mt-8 rounded-sm border border-line bg-surface p-6 font-sans text-muted">
          Noch keine VPG-Daten eingetragen.
        </p>
      ) : (
        <>
          <div className="mb-6 mt-10 flex items-center gap-4">
            <h2 className="font-display text-xl text-ivory">Tabellenstand</h2>
            <div className="tx-divider flex-1" />
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="Platz" value={data.position ?? "—"} />
            <StatCard label="Punkte" value={data.points} />
            <StatCard label="Spiele" value={data.played} />
            <StatCard label="S-U-N" value={`${data.won}-${data.drawn}-${data.lost}`} />
            <StatCard label="Tore" value={`${data.goalsFor}:${data.goalsAgainst}`} />
            <StatCard label="Tordifferenz" value={goalDiff > 0 ? `+${goalDiff}` : goalDiff} />
          </div>
          {data.note && (
            <p className="mt-6 rounded-sm border border-gold-dim/40 bg-surface p-4 font-sans text-sm text-ivory">
              {data.note}
            </p>
          )}
        </>
      )}

      {data.results.length > 0 && (
        <>
          <div className="mb-6 mt-12 flex items-center gap-4">
            <h2 className="font-display text-xl text-ivory">Letzte Ergebnisse</h2>
            <div className="tx-divider flex-1" />
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {[...data.results]
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((r) => (
                <li key={r.id} className="flex items-center justify-between py-4 font-sans">
                  <div>
                    <p className="text-ivory">{r.opponent}</p>
                    <p className="text-xs text-muted">
                      {new Date(r.date).toLocaleDateString("de-DE")}
                      {r.competition ? ` · ${r.competition}` : ""}
                    </p>
                  </div>
                  <p className="font-mono text-lg text-gold">
                    {r.goalsFor} – {r.goalsAgainst}
                  </p>
                </li>
              ))}
          </ul>
        </>
      )}

      {data.updatedAt && (
        <p className="mt-8 font-sans text-xs text-muted">
          Zuletzt aktualisiert: {new Date(data.updatedAt).toLocaleString("de-DE")}
        </p>
      )}
    </section>
  );
}
