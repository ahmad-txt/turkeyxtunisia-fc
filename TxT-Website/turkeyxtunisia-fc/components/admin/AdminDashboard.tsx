"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { VpgSeasonData, VpgResult } from "@/lib/vpg";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-sans text-[11px] uppercase tracking-widest text-muted">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "rounded-sm border border-line bg-surface px-3 py-2 font-sans text-sm text-ivory focus:border-gold-dim focus:outline-none";

function newResult(): VpgResult {
  return {
    id: typeof crypto !== "undefined" ? crypto.randomUUID() : String(Date.now()),
    date: new Date().toISOString().slice(0, 10),
    opponent: "",
    goalsFor: 0,
    goalsAgainst: 0,
    competition: "",
  };
}

export default function AdminDashboard({ initialData }: { initialData: VpgSeasonData }) {
  const router = useRouter();
  const [data, setData] = useState<VpgSeasonData>(initialData);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function update<K extends keyof VpgSeasonData>(key: K, value: VpgSeasonData[K]) {
    setData((d) => ({ ...d, [key]: value }));
  }

  function updateResult(id: string, patch: Partial<VpgResult>) {
    setData((d) => ({
      ...d,
      results: d.results.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  }

  function addResult() {
    setData((d) => ({ ...d, results: [newResult(), ...d.results] }));
  }

  function removeResult(id: string) {
    setData((d) => ({ ...d, results: d.results.filter((r) => r.id !== id) }));
  }

  async function handleSave() {
    setStatus("saving");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/vpg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMsg(json.error || "Speichern fehlgeschlagen.");
        return;
      }
      setData(json.data);
      setStatus("saved");
    } catch {
      setStatus("error");
      setErrorMsg("Netzwerkfehler — bitte erneut versuchen.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Admin</p>
          <h1 className="mt-2 font-display text-3xl text-ivory">VPG-Daten pflegen</h1>
        </div>
        <button
          onClick={handleLogout}
          className="font-sans text-xs uppercase tracking-widest text-muted hover:text-ivory"
        >
          Logout
        </button>
      </div>

      {/* Competition basics */}
      <div className="rounded-sm border border-line bg-surface p-6">
        <h2 className="font-display text-lg text-ivory">Wettbewerb</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
          <Field label="Wettbewerb">
            <input
              className={inputClass}
              value={data.competitionName}
              onChange={(e) => update("competitionName", e.target.value)}
              placeholder="z. B. VPG Premier"
            />
          </Field>
          <Field label="Saison">
            <input
              className={inputClass}
              value={data.season}
              onChange={(e) => update("season", e.target.value)}
              placeholder="z. B. 2026 Season 2"
            />
          </Field>
          <Field label="Division / Gruppe">
            <input
              className={inputClass}
              value={data.division}
              onChange={(e) => update("division", e.target.value)}
              placeholder="z. B. Division 3, Gruppe B"
            />
          </Field>
        </div>

        <h2 className="mt-8 font-display text-lg text-ivory">Tabellenstand</h2>
        <div className="mt-4 grid grid-cols-3 gap-4 md:grid-cols-4">
          <Field label="Platz">
            <input
              type="number"
              className={inputClass}
              value={data.position ?? ""}
              onChange={(e) => update("position", e.target.value ? Number(e.target.value) : null)}
            />
          </Field>
          <Field label="Spiele">
            <input
              type="number"
              className={inputClass}
              value={data.played}
              onChange={(e) => update("played", Number(e.target.value))}
            />
          </Field>
          <Field label="Siege">
            <input
              type="number"
              className={inputClass}
              value={data.won}
              onChange={(e) => update("won", Number(e.target.value))}
            />
          </Field>
          <Field label="Unentschieden">
            <input
              type="number"
              className={inputClass}
              value={data.drawn}
              onChange={(e) => update("drawn", Number(e.target.value))}
            />
          </Field>
          <Field label="Niederlagen">
            <input
              type="number"
              className={inputClass}
              value={data.lost}
              onChange={(e) => update("lost", Number(e.target.value))}
            />
          </Field>
          <Field label="Tore geschossen">
            <input
              type="number"
              className={inputClass}
              value={data.goalsFor}
              onChange={(e) => update("goalsFor", Number(e.target.value))}
            />
          </Field>
          <Field label="Tore kassiert">
            <input
              type="number"
              className={inputClass}
              value={data.goalsAgainst}
              onChange={(e) => update("goalsAgainst", Number(e.target.value))}
            />
          </Field>
          <Field label="Punkte">
            <input
              type="number"
              className={inputClass}
              value={data.points}
              onChange={(e) => update("points", Number(e.target.value))}
            />
          </Field>
        </div>

        <div className="mt-4">
          <Field label="Notiz (optional, erscheint auf der Seite)">
            <textarea
              className={`${inputClass} min-h-20`}
              value={data.note}
              onChange={(e) => update("note", e.target.value)}
              placeholder="z. B. Playoffs stehen an, aktuell 2 Spiele in Rückstand"
            />
          </Field>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 rounded-sm border border-line bg-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg text-ivory">Letzte Ergebnisse</h2>
          <button
            onClick={addResult}
            className="rounded-sm border border-gold px-4 py-2 font-sans text-xs uppercase tracking-widest text-gold hover:bg-gold hover:text-bg"
          >
            + Ergebnis hinzufügen
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {data.results.length === 0 && (
            <p className="font-sans text-sm text-muted">Noch keine Ergebnisse eingetragen.</p>
          )}
          {data.results.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-2 gap-2 rounded-sm border border-line/60 p-3 md:grid-cols-6 md:items-end"
            >
              <Field label="Datum">
                <input
                  type="date"
                  className={inputClass}
                  value={r.date}
                  onChange={(e) => updateResult(r.id, { date: e.target.value })}
                />
              </Field>
              <Field label="Gegner">
                <input
                  className={inputClass}
                  value={r.opponent}
                  onChange={(e) => updateResult(r.id, { opponent: e.target.value })}
                />
              </Field>
              <Field label="Tore wir">
                <input
                  type="number"
                  className={inputClass}
                  value={r.goalsFor}
                  onChange={(e) => updateResult(r.id, { goalsFor: Number(e.target.value) })}
                />
              </Field>
              <Field label="Tore Gegner">
                <input
                  type="number"
                  className={inputClass}
                  value={r.goalsAgainst}
                  onChange={(e) => updateResult(r.id, { goalsAgainst: Number(e.target.value) })}
                />
              </Field>
              <Field label="Wettbewerb">
                <input
                  className={inputClass}
                  value={r.competition ?? ""}
                  onChange={(e) => updateResult(r.id, { competition: e.target.value })}
                  placeholder="optional"
                />
              </Field>
              <button
                onClick={() => removeResult(r.id)}
                className="h-fit rounded-sm border border-crimson/60 px-3 py-2 font-sans text-xs uppercase tracking-widest text-crimson hover:bg-crimson hover:text-ivory"
              >
                Entfernen
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={status === "saving"}
          className="rounded-sm border border-gold bg-gold px-6 py-3 font-sans text-sm uppercase tracking-widest text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "saving" ? "Speichert..." : "Speichern"}
        </button>
        {status === "saved" && (
          <span className="font-sans text-sm text-gold">Gespeichert ✓</span>
        )}
        {status === "error" && (
          <span className="font-sans text-sm text-crimson">{errorMsg}</span>
        )}
        {data.updatedAt && (
          <span className="font-sans text-xs text-muted">
            Zuletzt aktualisiert: {new Date(data.updatedAt).toLocaleString("de-DE")}
          </span>
        )}
      </div>
    </div>
  );
}
