import Link from "next/link";
import type { ReactNode } from "react";
import { renderWorkTags } from "./WorkTags";

/** Entrée de la table nom vers fiche, calculée côté serveur (lib/content.ts). */
export interface NameToSlugEntry {
  slug: string;
  categorie: string;
}
export type NameToSlugMap = Record<string, NameToSlugEntry>;

interface LinkedTextProps {
  text: string;
  /** Table nom vers slug, produite côté serveur et passée en prop. */
  nameToSlug: NameToSlugMap;
  /** Slug de la fiche courante : jamais d'auto-lien vers soi-même. */
  selfSlug?: string;
}

/**
 * Vérifie si un caractère est un "caractère de mot" (incluant apostrophes)
 */
function isWordChar(char: string): boolean {
  if (!char) return false;
  const wordCharPattern = /[\p{L}\p{M}'’]/u;
  return wordCharPattern.test(char);
}

/**
 * Composant qui remplace les noms de fiches dans un texte par des liens cliquables.
 * Purement présentationnel : la table nom vers slug est calculée côté serveur
 * et passée en prop (aucune lecture du disque ici, utilisable côté client).
 */
export default function LinkedText({ text, nameToSlug, selfSlug }: LinkedTextProps) {
  // Trie les noms par longueur (plus longs d'abord) pour éviter les conflits
  // Exemple: "L'Astralithe" doit être détecté avant "Astralithe"
  const allNames = Object.keys(nameToSlug).sort((a, b) => b.length - a.length);

  // Liste de tous les matches trouvés : {start, end, matchedText, entry}
  interface Match {
    start: number;
    end: number;
    matchedText: string;
    entry: NameToSlugEntry;
  }

  const matches: Match[] = [];

  // Trouver tous les matches pour tous les noms
  for (const name of allNames) {
    const entry = nameToSlug[name];
    if (!entry) continue;

    // Escape le nom pour la regex
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // Regex pour trouver le nom (case-insensitive)
    const regex = new RegExp(escapedName, 'gi');

    // Trouver tous les matches valides
    let match;
    while ((match = regex.exec(text)) !== null) {
      const matchStart = match.index;
      const matchEnd = match.index + match[0].length;

      // Vérifier que c'est un match de mot entier
      const boundaryBefore = matchStart === 0 || !isWordChar(text[matchStart - 1]);
      const boundaryAfter = matchEnd >= text.length || !isWordChar(text[matchEnd]);

      if (boundaryBefore && boundaryAfter) {
        matches.push({
          start: matchStart,
          end: matchEnd,
          matchedText: match[0],
          entry: entry
        });
      }
    }
  }

  // Supprimer les matches qui se chevauchent (garder le plus long)
  // Trier d'abord par position, puis par longueur (plus long d'abord)
  matches.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    return (b.end - b.start) - (a.end - a.start);
  });

  // Filtrer les matches chevauchants
  const filteredMatches: Match[] = [];
  let lastEnd = -1;

  for (const m of matches) {
    if (m.start >= lastEnd) {
      filteredMatches.push(m);
      lastEnd = m.end;
    }
    // Si le match actuel est contenu dans le dernier match, l'ignorer
    // Sinon, si le match actuel chevauche partiellement, on garde le plus long
    else if (m.start < lastEnd && m.end > lastEnd) {
      // Remplacer le dernier match par celui-ci (plus long)
      filteredMatches.pop();
      filteredMatches.push(m);
      lastEnd = m.end;
    }
  }

  // Construire le résultat en insérant les liens aux bonnes positions
  const result: ReactNode[] = [];
  let currentPos = 0;

  for (const m of filteredMatches) {
    // Pas d'auto-lien : la fiche ne se lie pas vers elle-même
    if (selfSlug && m.entry.slug === selfSlug) continue;

    // Ajouter le texte avant le match (avec mentions de travail en badges)
    if (m.start > currentPos) {
      result.push(...renderWorkTags(text.slice(currentPos, m.start)));
    }

    // Ajouter le lien
    result.push(
      <Link
        key={`${m.start}-${m.end}`}
        href={`/${m.entry.categorie}/${m.entry.slug}`}
        className="text-accent hover:underline focus:outline-none"
        data-affinite={m.entry.categorie}
      >
        {m.matchedText}
      </Link>
    );

    currentPos = m.end;
  }

  // Ajouter le texte après le dernier match (avec mentions de travail en badges)
  if (currentPos < text.length) {
    result.push(...renderWorkTags(text.slice(currentPos)));
  }

  return <>{result}</>;
}
