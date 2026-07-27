import { getSupabaseServer } from "@/lib/supabase";

const KEY = "vpg_season";

export interface VpgResult {
  id: string;
  date: string; // YYYY-MM-DD
  opponent: string;
  goalsFor: number;
  goalsAgainst: number;
  competition?: string;
}

export interface VpgSeasonData {
  competitionName: string;
  season: string;
  division: string;
  position: number | null;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  note: string;
  results: VpgResult[];
  updatedAt: string | null;
}

export const EMPTY_VPG_DATA: VpgSeasonData = {
  competitionName: "VPG",
  season: "",
  division: "",
  position: null,
  played: 0,
  won: 0,
  drawn: 0,
  lost: 0,
  goalsFor: 0,
  goalsAgainst: 0,
  points: 0,
  note: "",
  results: [],
  updatedAt: null,
};

/** Public read — used by app/competitions/page.tsx. Never throws; falls back to empty state. */
export async function getVpgData(): Promise<VpgSeasonData> {
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("site_data")
      .select("value")
      .eq("key", KEY)
      .maybeSingle();
    if (error || !data) return EMPTY_VPG_DATA;
    return { ...EMPTY_VPG_DATA, ...(data.value as Partial<VpgSeasonData>) };
  } catch {
    return EMPTY_VPG_DATA;
  }
}

/** Admin-only write — the caller (API route) must have already checked isAdminSession(). */
export async function saveVpgData(data: VpgSeasonData) {
  const supabase = getSupabaseServer();
  const payload = { ...data, updatedAt: new Date().toISOString() };
  const { error } = await supabase
    .from("site_data")
    .upsert({ key: KEY, value: payload }, { onConflict: "key" });
  if (error) throw new Error(error.message);
  return payload;
}
