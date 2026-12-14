import Link from "next/link";
import type { Entry } from "@/lib/types";
import LinkedText, { type NameToSlugMap } from "./LinkedText";
import { CATEGORY_ICONS } from "./icons";

interface EntryCardProps {
  entry: Entry;
  /** Table nom vers slug : si fournie, le texte de la carte contient des liens. */
  nameToSlug?: NameToSlugMap;
}

export default function EntryCard({ entry, nameToSlug }: EntryCardProps) {
  const Icon = CATEGORY_ICONS[entry.categorie];
  const isShard = entry.affinite === "elysia";

  return (
    <div
      data-affinite={entry.affinite}
      className={`card group relative flex h-full flex-col gap-3 p-5 transition-transform duration-300 hover:-translate-y-1 ${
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
      {/* Lien étiré : toute la carte est cliquable, sans emboîter des <a> */}
      <h3 className="font-display text-xl leading-snug text-ink group-hover:text-accent">
        <Link
          href={`/${entry.categorie}/${entry.slug}`}
          className="focus:outline-none after:absolute after:inset-0 after:z-10 after:rounded-sm"
        >
          {entry.nom}
        </Link>
      </h3>
      <p className="line-clamp-3 text-[1.05rem] leading-snug text-ink-muted">
        {nameToSlug ? (
          <LinkedText
            text={entry.resume}
            nameToSlug={nameToSlug}
            selfSlug={entry.slug}
          />
        ) : (
          entry.resume
        )}
      </p>
    </div>
  );
}
