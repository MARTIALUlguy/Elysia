export type Categorie =
  | "personnages"
  | "lieux"
  | "pantheon"
  | "institutions"
  | "glossaire"
  | "chronologie";

export type Affinite = "eukosmia" | "elysia" | "entre-deux";

/** Statistiques de personnage (échelle 0-100).
 * Les fiches validées portent les 9 stats ; les anciennes n'en portent que 6.
 * Repère : 30 = humain normal. Pas de stat « contrôle » générale : chaque pouvoir porte la sienne. */
export interface Stats {
  force?: number;
  vitesse?: number;
  agilite?: number;
  resistance?: number;
  endurance?: number;
  connaissances?: number;
  intelligence?: number;
  precision?: number;
  puissance?: number;
}

/** Détail d'un pouvoir, dans l'ordre du fichier source (Mécanique, Coût, Durée…). */
export interface PouvoirDetail {
  label: string;
  texte: string;
}

/** Référence d'une définition commune (data/definitions-pouvoirs.json). */
export type DefinitionCommune = "magie-basique" | "magie-avancee";

/** Pouvoir d'un personnage */
export interface Pouvoir {
  nom: string;
  description?: string;
  limites?: string;
  cout?: string;
  /** Chaque pouvoir a sa propre stat de contrôle (la stat générale s'appelle « précision »). */
  controle?: number;
  duree?: string;
  conditions?: string;
  distance?: string;
  /** Définition commune affichée en bloc discret (Magie basique, Magie avancée…). */
  definition?: DefinitionCommune;
  /** Détails ordonnés repris des intitulés du fichier source. */
  details?: PouvoirDetail[];
  /** Phrase complémentaire sous le pouvoir. */
  note?: string;
}

export interface Entry {
  slug: string;
  categorie: Categorie;
  nom: string;
  resume: string;
  affinite: Affinite;
  /** Épigraphe : phrase type affichée sous le titre (sans guillemets dans les données). */
  epigraphe?: string;
  /** Titre du bloc stats, ex. « à son apogée, mortel pseudo-Égide ». */
  statsTitre?: string;
  /** Phrase explicative affichée sous les stats. */
  statsNote?: string;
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
