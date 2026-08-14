export default function FicheBox({ fiche }: { fiche: Record<string, string> }) {
  const entries = Object.entries(fiche);
  if (entries.length === 0) return null;

  return (
    <dl className="card rounded-sm p-5">
      {entries.map(([label, value]) => (
        <div
          key={label}
          className="grid grid-cols-1 gap-1 border-b border-rule/10 py-2.5 last:border-0 sm:grid-cols-[minmax(0,10rem)_1fr] sm:gap-4"
        >
          <dt className="font-display text-sm uppercase tracking-[0.1em] text-accent">{label}</dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
