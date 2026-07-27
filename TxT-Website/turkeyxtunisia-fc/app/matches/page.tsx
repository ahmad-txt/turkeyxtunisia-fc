import { getRecentMatches, CLUB_ID } from "@/lib/ea";

export const metadata = { title: "Matches" };

export default async function MatchesPage() {
  const matches = await getRecentMatches("leagueMatch", 15);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Match centre</p>
      <h1 className="mt-2 font-display text-4xl text-ivory">Recent matches</h1>

      {matches.length === 0 ? (
        <p className="mt-8 rounded-sm border border-line bg-surface p-6 font-sans text-muted">
          No recent league matches came back from EA just now — either the club hasn't played
          recently, or EA's API is having a moment. This refreshes automatically.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {matches.map((m) => {
            const clubIds = Object.keys(m.clubs);
            const usId = clubIds.find((id) => id === CLUB_ID) ?? clubIds[0];
            const themId = clubIds.find((id) => id !== usId) ?? clubIds[1];
            const us = m.clubs[usId];
            const them = m.clubs[themId];
            return (
              <li key={m.matchId} className="flex items-center justify-between py-4 font-sans">
                <div>
                  <p className="text-ivory">{them?.details?.name || "Opponent"}</p>
                  <p className="text-xs text-muted">
                    {new Date(m.timestamp * 1000).toLocaleDateString()}
                  </p>
                </div>
                <p className="font-mono text-lg text-gold">
                  {us?.goals ?? "?"} – {them?.goals ?? "?"}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
