import Link from "next/link";
import type { Entry } from "@/lib/types";

export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="relative border-l border-accent/30 pl-8">
      {entries.map((entry) => (
        <li key={entry.slug} className="mb-10 last:mb-0">
          <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg" />
          <p className="mb-1 font-display text-xs uppercase tracking-[0.16em] text-accent">
            {entry.epoque}
            {entry.fiche?.Date ? (
              <span className="text-ink-muted"> — {entry.fiche.Date}</span>
            ) : null}
          </p>
          <Link
            href={`/${entry.categorie}/${entry.slug}`}
            data-affinite={entry.affinite}
            className="group"
          >
            <h3 className="font-display text-2xl text-ink group-hover:text-accent">
              {entry.nom}
            </h3>
          </Link>
          <p className="mt-1.5 max-w-2xl text-ink-muted">{entry.resume}</p>
        </li>
      ))}
    </ol>
  );
}
