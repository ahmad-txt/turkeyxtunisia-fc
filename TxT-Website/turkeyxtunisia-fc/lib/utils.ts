export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function toNumber(value: string | number | undefined): number {
  if (value === undefined) return 0;
  const n = typeof value === "number" ? value : parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

export function perGame(total: string | number | undefined, games: string | number | undefined): string {
  const g = toNumber(games);
  if (g === 0) return "0.00";
  return (toNumber(total) / g).toFixed(2);
}

export function formatPercent(value: string | number | undefined): string {
  const n = toNumber(value);
  return `${n.toFixed(1)}%`;
}
