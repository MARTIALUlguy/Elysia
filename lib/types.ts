export type Categorie =
  | "personnages"
  | "lieux"
  | "pantheon"
  | "institutions"
  | "glossaire"
  | "chronologie";

export type Affinite = "eukosmia" | "elysia" | "entre-deux";

/** Statistiques de personnage (échelle 0-100) */
export interface Stats {
  force: number;
  vitesse: number;
  intelligence: number;
  endurance: number;
  puissance: number;
  precision: number;
}

/** Pouvoir d'un personnage */
export interface Pouvoir {
  nom: string;
  description: string;
  limites?: string;
  cout?: string;
  /** Chaque pouvoir a sa propre stat de contrôle (la stat générale s'appelle « précision »). */
  controle?: number;
  duree?: string;
  conditions?: string;
  distance?: string;
}

export interface Entry {
  slug: string;
  categorie: Categorie;
  nom: string;
  resume: string;
  affinite: Affinite;
  /** Encart d'informations clé/valeur — fiche technique, spécialité, domaine, etc. */
  fiche?: Record<string, string>;
  /** Corps narratif ou explicatif, un paragraphe par entrée. */
  paragraphes: string[];
  /** Slugs d'autres entrées (toutes catégories confondues) référencées par cette fiche. */
  liens?: string[];
  /** Note brève quand la source ne donne pas plus d'information. */
  notesManquantes?: string;
  /** Réservé à la catégorie chronologie : rang de tri. */
  ordre?: number;
  /** Réservé à la catégorie chronologie : étiquette d'époque. */
  epoque?: string;
  /** Statistiques du personnage (0-100) - Réservé aux personnages */
  stats?: Stats;
  /** Pouvoirs du personnage - Réservé aux personnages */
  pouvoirs?: Pouvoir[];
}

export interface ResolvedLien {
  slug: string;
  nom: string;
  categorie: Categorie;
}

export const CATEGORIES: { slug: Categorie; label: string; description: string }[] = [
  {
    slug: "personnages",
    label: "Personnages",
    description: "Ceux qui portent l'histoire — mortels, Égides, Astralins.",
  },
  {
    slug: "lieux",
    label: "Lieux & mondes",
    description: "Eukosmia, Élysia, les Prémisses et tout ce qui s'y trouve.",
  },
  {
    slug: "pantheon",
    label: "Panthéon",
    description: "La Trame, le Voile, et les quatre dieux fondateurs.",
  },
  {
    slug: "institutions",
    label: "Institutions & factions",
    description: "Pouvoirs, conseils et factions des deux mondes.",
  },
  {
    slug: "glossaire",
    label: "Glossaire du pouvoir",
    description: "L'Étoffe, l'Astralithe, et tout leur vocabulaire.",
  },
  {
    slug: "chronologie",
    label: "Chronologie",
    description: "De la fracturation de la Trame à l'état actuel du récit.",
  },
];
