import Link from "next/link";
import type { Entry } from "@/lib/types";
import { CATEGORY_ICONS } from "./icons";

export default function EntryCard({ entry }: { entry: Entry }) {
  const Icon = CATEGORY_ICONS[entry.categorie];
  const isShard = entry.affinite === "elysia";

  return (
    <Link
      href={`/${entry.categorie}/${entry.slug}`}
      data-affinite={entry.affinite}
      className={`card group flex h-full flex-col gap-3 p-5 transition-transform duration-300 hover:-translate-y-1 ${
        isShard ? "card-shard shard-sm" : "rounded-sm"
      }`}
    >
      <div className="flex items-center gap-2 text-accent">
        <Icon className="h-4 w-4" />
        {entry.epoque && (
          <span className="text-xs uppercase tracking-[0.14em] text-ink-muted">
            {entry.epoque}
          </span>
        )}
      </div>
      <h3 className="font-display text-xl leading-snug text-ink group-hover:text-accent">
        {entry.nom}
      </h3>
      <p className="line-clamp-3 text-[1.05rem] leading-snug text-ink-muted">{entry.resume}</p>
    </Link>
  );
}
