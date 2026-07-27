"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Login fehlgeschlagen.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Netzwerkfehler — bitte erneut versuchen.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm">
      <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Nur Vereinsintern</p>
      <h1 className="mt-2 font-display text-3xl text-ivory">Admin-Login</h1>
      <p className="mt-2 font-sans text-sm text-muted">
        Hier tragt ihr die wöchentlichen/monatlichen VPG-Ergebnisse ein.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Passwort"
          autoFocus
          className="rounded-sm border border-line bg-surface px-4 py-3 font-sans text-ivory placeholder:text-muted/60 focus:border-gold-dim focus:outline-none"
        />
        {error && <p className="font-sans text-sm text-crimson">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="rounded-sm border border-gold px-6 py-3 font-sans text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-bg disabled:opacity-50"
        >
          {loading ? "Prüfe..." : "Einloggen"}
        </button>
      </form>
    </div>
  );
}
