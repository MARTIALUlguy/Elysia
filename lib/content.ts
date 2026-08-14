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

export interface SearchItem {
  slug: string;
  categorie: Categorie;
  nom: string;
  resume: string;
}

export function buildSearchIndex(): SearchItem[] {
  return getAllEntries().map((e) => ({
    slug: e.slug,
    categorie: e.categorie,
    nom: e.nom,
    resume: e.resume,
  }));
}

export function getAllStaticParams(): { categorie: Categorie; slug: string }[] {
  return getAllEntries().map((e) => ({ categorie: e.categorie, slug: e.slug }));
}
