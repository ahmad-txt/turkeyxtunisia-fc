/**
 * EA Pro Clubs API wrapper.
 *
 * IMPORTANT: proclubs.ea.com is an UNOFFICIAL, undocumented EA endpoint.
 * It is the same one EA's own website/app uses under the hood, but it is
 * not a supported public API — it can change or go down without notice
 * (this has happened before, sometimes for days). Every function below
 * therefore:
 *   1. Uses Next.js fetch caching (`revalidate`) so we don't hammer EA
 *      on every page view.
 *   2. Fails soft (returns null / []) instead of throwing, so a page
 *      never hard-crashes just because EA's API is flaky.
 *
 * Club config lives in .env.local — see .env.example.
 */

const BASE = "https://proclubs.ea.com/api/fc";

export const CLUB_ID = process.env.NEXT_PUBLIC_EA_CLUB_ID ?? "7675";
export const PLATFORM = process.env.NEXT_PUBLIC_EA_PLATFORM ?? "common-gen5";

// Revalidate (cache) window in seconds. EA data doesn't change second to
// second, so 15 minutes is a sane default that keeps the site fast and
// avoids rate limits. Lower it if you want fresher post-match stats.
const REVALIDATE_SECONDS = 900;

async function eaFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { accept: "application/json" },
    });
    if (!res.ok) {
      console.error(`[EA API] ${path} -> HTTP ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[EA API] ${path} -> fetch failed`, err);
    return null;
  }
}

export interface ClubInfo {
  clubId: number | string;
  name: string;
  regionId?: number;
  teamId?: number;
  customKit?: Record<string, string>;
}

export interface MemberStats {
  name: string;
  proName?: string;
  position?: string;
  gamesPlayed: string;
  goals: string;
  assists: string;
  winRate?: string;
  ratingAve: string;
  redCards?: string;
  manOfTheMatch?: string;
  passesMade?: string;
  passSuccessRate?: string;
  tacklesMade?: string;
  height?: string;
  nationality?: string;
  overall?: string;
}

export interface ClubMatch {
  matchId: string;
  timestamp: number;
  clubs: Record<
    string,
    {
      details?: { name: string };
      goals: string;
      result: string;
    }
  >;
}

/** Basic club info: name, crest/kit colours, region. */
export async function getClubInfo() {
  const data = await eaFetch<Record<string, ClubInfo>>(
    `/clubs/info?platform=${PLATFORM}&clubIds=${CLUB_ID}`
  );
  return data ? data[CLUB_ID] ?? null : null;
}

/** Aggregate club totals: wins, losses, goals, etc. */
export async function getClubOverallStats() {
  const data = await eaFetch<Record<string, unknown>[]>(
    `/clubs/overallStats?platform=${PLATFORM}&clubIds=${CLUB_ID}`
  );
  return data?.[0] ?? null;
}

/** Per-player career stats for every member who has played for the club. */
export async function getMembersCareerStats() {
  const data = await eaFetch<{ members: MemberStats[] }>(
    `/members/career/stats?platform=${PLATFORM}&clubId=${CLUB_ID}`
  );
  return data?.members ?? [];
}

/** Per-player current-club stats (appearances, goals for THIS club). */
export async function getMembersClubStats() {
  const data = await eaFetch<Record<string, MemberStats>>(
    `/members/stats?platform=${PLATFORM}&clubId=${CLUB_ID}`
  );
  return data ?? {};
}

/** Recent league matches (set matchType to "leagueMatch" | "playoffMatch" | "friendlyMatch"). */
export async function getRecentMatches(
  matchType: "leagueMatch" | "playoffMatch" | "friendlyMatch" = "leagueMatch",
  maxResultCount = 10
) {
  const data = await eaFetch<ClubMatch[]>(
    `/clubs/matches?platform=${PLATFORM}&clubIds=${CLUB_ID}&matchType=${matchType}&maxResultCount=${maxResultCount}`
  );
  return data ?? [];
}

/** Look up a club's ID by name — useful for a future multi-club "Compare" feature. */
export async function searchClubByName(name: string) {
  const data = await eaFetch<Record<string, unknown>[]>(
    `/allTimeLeaderboard/search?platform=${PLATFORM}&clubName=${encodeURIComponent(name)}`
  );
  return data ?? [];
}
