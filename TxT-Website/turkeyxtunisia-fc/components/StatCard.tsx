export default function StatCard({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string | number;
  suffix?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-sm border border-line bg-surface p-5 transition-colors hover:border-gold-dim">
      <div className="absolute -right-4 -top-4 h-16 w-16 rotate-45 border border-gold/0 transition-all group-hover:border-gold/20" />
      <p className="font-mono text-3xl font-medium text-ivory">
        {value}
        {suffix && <span className="ml-1 text-base text-muted">{suffix}</span>}
      </p>
      <p className="mt-1 font-sans text-xs uppercase tracking-widest text-muted">{label}</p>
    </div>
  );
}
