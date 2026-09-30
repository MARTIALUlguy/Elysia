import Link from "next/link";
import { buildNameToSlugMap } from "@/lib/content";

// Cache pour éviter de recalculer la map à chaque rendu
let nameToSlugCache: ReturnType<typeof buildNameToSlugMap> | null = null;

/**
 * Composant qui remplace les noms de fiches dans un texte par des liens cliquables.
 * Exemple: "Kaelen rencontre Maeve" → "Kaelen rencontre <Link>Maeve</Link>"
 */
export default function LinkedText({ text }: { text: string }) {
  // Build the map on the server (since it uses fs.readFileSync)
  // Use cache to avoid rebuilding on every render
  if (!nameToSlugCache) {
    nameToSlugCache = buildNameToSlugMap();
  }
  const nameToSlug = nameToSlugCache;

  // Trie les noms par longueur (plus longs d'abord) pour éviter les conflits
  // Exemple: "L'Astralithe" doit être détecté avant "Astralithe"
  const sortedNames = Object.keys(nameToSlug).sort((a, b) => b.length - a.length);

  // Crée une regex qui match tous les noms (insensitive)
  const escapedNames = sortedNames.map(name =>
    name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') // Échappe les caractères spéciaux
  );
  const pattern = new RegExp(`\\b(${escapedNames.join('|')})\\b`, 'gi');

  // Remplace chaque match par un lien
  const parts = text.split(pattern);
  const linkedText = parts.map((part, index) => {
    // Si c'est un match (index impair)
    if (index % 2 === 1) {
      const originalName = part;
      // Trouve la correspondance exacte (insensitive)
      const key = sortedNames.find(
        name => name.toLowerCase() === originalName.toLowerCase()
      );
      if (key && nameToSlug[key]) {
        const { slug, categorie } = nameToSlug[key];
        return (
          <Link
            key={index}
            href={`/${categorie}/${slug}`}
            className="text-accent hover:underline focus:outline-none"
            data-affinite={categorie}
          >
            {originalName}
          </Link>
        );
      }
    }
    return part;
  });

  return <>{linkedText}</>;
}
