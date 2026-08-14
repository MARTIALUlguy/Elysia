import Link from "next/link";
import type { ResolvedLien } from "@/lib/types";
import { CATEGORY_ICONS } from "./icons";

export default function LiensList({ liens }: { liens: ResolvedLien[] }) {
  if (liens.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {liens.map((l) => {
        const Icon = CATEGORY_ICONS[l.categorie];
        return (
          <Link
            key={`${l.categorie}-${l.slug}`}
            href={`/${l.categorie}/${l.slug}`}
            className="flex items-center gap-1.5 rounded-full border border-rule/15 bg-surface-2 px-3 py-1.5 text-sm text-ink transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Icon className="h-3.5 w-3.5 text-accent" />
            {l.nom}
          </Link>
        );
      })}
    </div>
  );
}
