"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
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
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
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
        (item) =>
          normalize(item.nom).includes(q) ||
          normalize(item.resume).includes(q) ||
          normalize(item.texte).includes(q)
      )
      .slice(0, 24);
  }, [query, index]);

  // Résultats groupés par catégorie (dans l'ordre des catégories du wiki)
  const groupes = useMemo(
    () =>
      CATEGORIES.map((c) => ({ categorie: c, items: results.filter((r) => r.categorie === c.slug) }))
        .filter((g) => g.items.length > 0),
    [results]
  );

  // Navigation au clavier : index plat des résultats
  useEffect(() => {
    setActive(0);
  }, [query]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      setOpen(false);
      router.push(`/${results[active].categorie}/${results[active].slug}`);
    }
  }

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
                onKeyDown={onKeyDown}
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
              {groupes.map((g) => (
                <div key={g.categorie.slug}>
                  <p className="border-b border-rule/10 bg-surface px-4 py-1.5 font-display text-xs uppercase tracking-[0.14em] text-accent">
                    {g.categorie.label}
                  </p>
                  {g.items.map((r) => {
                    const Icon = CATEGORY_ICONS[r.categorie];
                    const flatIndex = results.indexOf(r);
                    return (
                      <Link
                        key={`${r.categorie}-${r.slug}`}
                        href={`/${r.categorie}/${r.slug}`}
                        onClick={() => setOpen(false)}
                        onMouseEnter={() => setActive(flatIndex)}
                        className={`flex items-start gap-3 border-b border-rule/5 px-4 py-3 last:border-0 ${
                          flatIndex === active ? "bg-surface" : "hover:bg-surface"
                        }`}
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
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
