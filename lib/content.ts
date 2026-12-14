import fs from "node:fs";
import path from "node:path";
import type { Categorie, Entry, ResolvedLien } from "./types";
import { CATEGORIES } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

let cache: Entry[] | null = null;

function readCategorie(categorie: Categorie): Entry[] {
  const dir = path.join(CONTENT_DIR, categorie);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf-8");
      const data = JSON.parse(raw) as Entry;
      if (!data.categorie) data.categorie = categorie;
      return data;
    });
}

export function getAllEntries(): Entry[] {
  if (cache) return cache;
  const all = CATEGORIES.flatMap((c) => readCategorie(c.slug));
  cache = all;
  return all;
}

export function getEntriesByCategorie(categorie: Categorie): Entry[] {
  const entries = getAllEntries().filter((e) => e.categorie === categorie);
  if (categorie === "chronologie") {
    return entries.sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0));
  }
  return entries.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
}

export function getEntry(categorie: Categorie, slug: string): Entry | undefined {
  return getAllEntries().find((e) => e.categorie === categorie && e.slug === slug);
}

export function findEntryBySlug(slug: string): Entry | undefined {
  return getAllEntries().find((e) => e.slug === slug);
}

export function resolveLiens(liens: string[] | undefined): ResolvedLien[] {
  if (!liens) return [];
  return liens
    .map((slug) => findEntryBySlug(slug))
    .filter((e): e is Entry => Boolean(e))
    .map((e) => ({ slug: e.slug, nom: e.nom, categorie: e.categorie }));
}

/** Réunit tout le texte d'une entrée (recherche plein texte et citations de noms). */
function texteDeEntree(e: Entry): string {
  const parts: string[] = [
    e.resume ?? "",
    e.epigraphe ?? "",
    e.notesManquantes ?? "",
    ...(e.paragraphes ?? []),
    ...Object.values(e.fiche ?? {}),
  ];
  for (const p of e.pouvoirs ?? []) {
    parts.push(
      p.nom ?? "",
      p.description ?? "",
      p.note ?? "",
      p.cout ?? "",
      p.limites ?? "",
      p.duree ?? "",
      p.conditions ?? "",
      p.distance ?? "",
      ...(p.details ?? []).map((d) => `${d.label} ${d.texte}`)
    );
  }
  return parts.join(" ");
}

const DIACRITIQUES = /[\u0300-\u036f]/g;
function normalise(s: string): string {
  return s.normalize("NFD").replace(DIACRITIQUES, "").toLowerCase();
}

/** Vérifie que `nom` apparaît dans `texte` en mot entier (insensible à la casse). */
function contientMotEntier(texte: string, nom: string): boolean {
  const echappe = nom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{M}'’])${echappe}([^\\p{L}\\p{M}'’]|$)`, "iu").test(texte);
}

/**
 * Fiches qui mentionnent l'entrée donnée : lien explicite dans `liens`
 * ou citation du nom (ou d'une de ses variantes) dans le texte.
 */
export function getMentions(entry: Entry): Entry[] {
  const all = getAllEntries();
  const map = buildNameToSlugMap();
  const noms = Object.keys(map).filter((n) => map[n].slug === entry.slug);

  return all.filter((b) => {
    if (b.categorie === entry.categorie && b.slug === entry.slug) return false;
    if (b.liens?.includes(entry.slug)) return true;
    const texte = texteDeEntree(b);
    return noms.some((n) => contientMotEntier(texte, n));
  });
}

export interface SearchItem {
  slug: string;
  categorie: Categorie;
  nom: string;
  resume: string;
  /** Texte intégral (résumé, paragraphes, encart, pouvoirs) pour la recherche plein texte. */
  texte: string;
}

export function buildSearchIndex(): SearchItem[] {
  return getAllEntries().map((e) => ({
    slug: e.slug,
    categorie: e.categorie,
    nom: e.nom,
    resume: e.resume,
    texte: texteDeEntree(e),
  }));
}

export function getAllStaticParams(): { categorie: Categorie; slug: string }[] {
  return getAllEntries().map((e) => ({ categorie: e.categorie, slug: e.slug }));
}

/** Variantes de noms à lier en plus du nom exact (jamais écrasées par un autre nom). */
const VARIANTS_NOMS: Record<string, string> = {
  Magnolia: "magnolia-bloodraven",
  Solon: "solon-tirel",
};

/**
 * Crée une map { nom: { slug, categorie } } pour tous les termes à lier
 * Inclut les variantes (sans accents, sans apostrophes) pour une meilleure détection.
 */
export function buildNameToSlugMap(): Record<string, { slug: string; categorie: Categorie }> {
  const allEntries = getAllEntries();
  const map: Record<string, { slug: string; categorie: Categorie }> = {};

  for (const entry of allEntries) {
    const { nom, slug, categorie } = entry;

    // Ajoute le nom exact
    map[nom] = { slug, categorie };

    // Ajoute les variantes pour améliorer la détection :
    // 1. Sans accents (ex: "Étoffe" → "Etoffe")
    const normalized = nom
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    // 2. Sans apostrophes/espaces (ex: "L'Astralithe" → "LAstralithe")
    const noApostrophe = normalized.replace(/['’\s]/g, "");

    // 3. Version avec tirets (ex: "L'Astralithe" → "l-astralithe")
    const slugified = normalized
      .replace(/['’\s]/g, "-")
      .replace(/--+/g, "-");

    // Stocke toutes les variantes
    map[normalized] = { slug, categorie };
    map[noApostrophe] = { slug, categorie };
    map[slugified] = { slug, categorie };
    map[nom.toLowerCase()] = { slug, categorie };
  }

  // Variantes déclarées (prénom d'un personnage au nom composé, etc.)
  for (const [variante, slug] of Object.entries(VARIANTS_NOMS)) {
    const entry = allEntries.find((e) => e.slug === slug);
    if (entry && !(variante in map)) map[variante] = { slug: entry.slug, categorie: entry.categorie };
  }

  return map;
}
