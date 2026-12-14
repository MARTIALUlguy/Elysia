"use client";

import { useMemo, useState } from "react";
import type { Entry } from "@/lib/types";
import EntryCard from "./EntryCard";
import type { NameToSlugMap } from "./LinkedText";
import { SearchIcon } from "./icons";

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(new RegExp("[\\u0300-\\u036f]", "g"), "")
    .toLowerCase();
}

export default function CategoryGrid({ entries, nameToSlug }: { entries: Entry[]; nameToSlug?: NameToSlugMap }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return entries;
    return entries.filter(
      (e) => normalize(e.nom).includes(q) || normalize(e.resume).includes(q)
    );
  }, [query, entries]);

  return (
    <div>
      <div className="mb-8 flex items-center gap-3 rounded-full border border-rule/15 bg-surface-2 px-4 py-2.5">
        <SearchIcon className="h-4 w-4 text-ink-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filtrer par mot-clé…"
          className="w-full bg-transparent font-body text-lg outline-none placeholder:text-ink-muted/70"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink-muted">Aucune fiche ne correspond à ce filtre.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((entry) => (
            <EntryCard key={entry.slug} entry={entry} nameToSlug={nameToSlug} />
          ))}
        </div>
      )}
    </div>
  );
}
