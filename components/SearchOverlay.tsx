"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SearchItem } from "@/lib/content";
import { CATEGORIES } from "@/lib/types";
import { CATEGORY_ICONS, SearchIcon } from "./icons";

const DIACRITICS = new RegExp("[\\u0300-\\u036f]", "g");

function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(DIACRITICS, "")
    .toLowerCase();
}

const LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.label]));

export default function SearchOverlay({ index }: { index: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery("");
    }
  }, [open]);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    return index
      .filter(
        (item) => normalize(item.nom).includes(q) || normalize(item.resume).includes(q)
      )
      .slice(0, 24);
  }, [query, index]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-rule/20 px-4 py-2 text-sm text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
        aria-label="Rechercher dans le wiki"
      >
        <SearchIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Rechercher</span>
        <kbd className="hidden rounded border border-rule/20 px-1.5 py-0.5 text-[11px] sm:inline">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-lg border border-rule/15 bg-surface-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-rule/10 px-4 py-3">
              <SearchIcon className="h-5 w-5 text-ink-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Un personnage, un lieu, un terme du pouvoir…"
                className="w-full bg-transparent font-body text-lg outline-none placeholder:text-ink-muted/70"
              />
              <button
                onClick={() => setOpen(false)}
                className="text-xs text-ink-muted hover:text-accent"
              >
                Échap
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {query.trim() && results.length === 0 && (
                <p className="px-4 py-6 text-center text-ink-muted">Aucun résultat.</p>
              )}
              {results.map((r) => {
                const Icon = CATEGORY_ICONS[r.categorie];
                return (
                  <Link
                    key={`${r.categorie}-${r.slug}`}
                    href={`/${r.categorie}/${r.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 border-b border-rule/5 px-4 py-3 last:border-0 hover:bg-surface"
                  >
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>
                      <span className="block font-display text-base text-ink">{r.nom}</span>
                      <span className="block text-sm text-ink-muted">{LABELS[r.categorie]}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
