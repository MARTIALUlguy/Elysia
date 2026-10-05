export type Categorie =
  | "personnages"
  | "lieux"
  | "pantheon"
  | "institutions"
  | "glossaire"
  | "chronologie";

export type Affinite = "aetheria" | "elysia" | "entre-deux";

/** Catégories de pouvoirs */
export type PouvoirCategorie = 
  | "utilisable-plusieurs-fois"
  | "botte-secrete"
  | "capacite-unique"
  | "passif"
  | "actif";

/** Un pouvoir de personnage */
export interface Pouvoir {
  nom: string;
  description: string;
  portee: string;
  maitrise: number; // 0-100
  categorie: PouvoirCategorie;
}

/** Noms des statistiques possibles */
export type StatName = 
  | "force"
  | "vitesse"
  | "intelligence"
  | "endurance"
  | "resistance"
  | "puissance"
  | "combat"
  | "agilite"
  | "magie"
  | "precision"
  | "charisme"
  | "perception";

/** Statistiques d'un personnage (0-100) */
export interface Statistiques {
  [key: string]: number; // StatName -> 0-100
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
  statistiques?: Statistiques;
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
    description: "Aetheria, Élysia, les Prémisses et tout ce qui s'y trouve.",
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
