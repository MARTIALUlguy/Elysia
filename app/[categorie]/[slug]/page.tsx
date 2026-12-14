import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, type Entry } from "@/lib/types";
import { buildNameToSlugMap, getAllStaticParams, getEntry, getMentions, resolveLiens } from "@/lib/content";
import FicheBox from "@/components/FicheBox";
import LiensList from "@/components/LiensList";
import LinkedText from "@/components/LinkedText";
import { CATEGORY_ICONS } from "@/components/icons";
import PersonnageTabsContainer from "@/components/PersonnageTabsContainer";

type Params = Promise<{ categorie: string; slug: string }>;

// Cache pour éviter de recharger les entrées
const entryCache = new Map<string, Entry>();

export function generateStaticParams() {
  return getAllStaticParams();
}

// Résumé tronqué pour la description (les résumés font plusieurs milliers de caractères)
const tronquer = (texte: string, max = 160) =>
  texte.length <= max ? texte : `${texte.slice(0, max - 1).trimEnd()}…`;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { categorie, slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  const entry = cat ? getEntry(cat.slug, slug) : undefined;
  if (!entry) return { title: "Introuvable" };

  const description = entry.resume ? tronquer(entry.resume) : undefined;
  const url = `/${categorie}/${slug}`;
  return {
    title: entry.nom,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${entry.nom} · Double-réfraction`,
      description,
      url,
      type: "article",
    },
  };
}

// Table nom vers slug, calculée une fois côté serveur et passée en prop
// (aucun accès disque côté client).
const nameToSlug = buildNameToSlugMap();

export default async function FichePage({ params }: { params: Params }) {
  const { categorie, slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  if (!cat) notFound();

  const cacheKey = `${cat.slug}:${slug}`;
  let entry = entryCache.get(cacheKey);

  if (!entry) {
    entry = getEntry(cat.slug, slug);
    if (!entry) notFound();
    entryCache.set(cacheKey, entry);
  }

  const isElysia = entry.affinite === "elysia";
  const Icon = CATEGORY_ICONS[entry.categorie];
  const liens = resolveLiens(entry.liens);
  // Fiches qui citent celle-ci (lien explicite ou mention du nom)
  const mentions = getMentions(entry).map((m) => ({
    slug: m.slug,
    nom: m.nom,
    categorie: m.categorie,
  }));

  // Pour les personnages : layout spécial avec onglets
  if (entry.categorie === "personnages") {
    return (
      <div data-affinite={entry.affinite} className="bg-surface">
        <article
          className={`mx-auto max-w-6xl px-5 py-16 ${isElysia ? "" : "rule-ordered pb-20"}`}
        >
          {/* Header avec breadcrumb et badge d'affinité */}
          <div className="mb-8">
            <Link
              href={`/${entry.categorie}`}
              className="mb-4 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-accent hover:opacity-80"
            >
              <Icon className="h-4 w-4" />
              {cat.label}
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl flex-1 min-w-0">
                {entry.nom}
              </h1>
              {/* Badge d'affinité */}
              <span
                className={`px-3 py-1 rounded-full text-xs font-display uppercase tracking-[0.14em] border
                  ${isElysia
                    ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
                    : entry.affinite === "eukosmia"
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                      : "bg-slate-500/10 border-slate-500/30 text-slate-400"
                  }`}
              >
                {entry.affinite}
              </span>
            </div>
          </div>

          {/* Épigraphe, sous le titre */}
          {entry.epigraphe && (
            <p className="mb-8 max-w-2xl text-lg italic text-ink-muted">
              « {entry.epigraphe} »
            </p>
          )}

          {/* Fiche technique (toujours visible) */}
          {entry.fiche && (
            <div className="mb-8">
              <FicheBox fiche={entry.fiche} nameToSlug={nameToSlug} selfSlug={entry.slug} />
            </div>
          )}

          {/* Conteneur d'onglets pour les personnages */}
          <PersonnageTabsContainer entry={entry} liens={liens} nameToSlug={nameToSlug} />

          {/* Fiches qui mentionnent celle-ci */}
          {mentions.length > 0 && (
            <div className="mt-12">
              <p className="mb-3 font-display text-xs uppercase tracking-[0.14em] text-accent">
                Mentionné dans
              </p>
              <LiensList liens={mentions} />
            </div>
          )}
        </article>
      </div>
    );
  }

  // Pour les autres catégories : layout classique
  return (
    <div data-affinite={entry.affinite} className="bg-surface">
      <article
        className={`mx-auto max-w-3xl px-5 py-16 ${isElysia ? "" : "rule-ordered pb-20"}`}
      >
        <Link
          href={`/${cat.slug}`}
          className="mb-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-accent hover:opacity-80"
        >
          <Icon className="h-4 w-4" />
          {cat.label}
        </Link>

        <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
          {entry.nom}
        </h1>
        {entry.epoque && (
          <p className="mt-2 font-display text-sm uppercase tracking-[0.16em] text-accent">
            {entry.epoque}
          </p>
        )}
        {/* Épigraphe, sous le titre, avant le résumé */}
        {entry.epigraphe && (
          <p className="mt-4 max-w-2xl text-lg italic text-ink-muted">
            « {entry.epigraphe} »
          </p>
        )}
        <p className="mt-4 max-w-2xl text-xl italic text-ink-muted">
          <LinkedText text={entry.resume} nameToSlug={nameToSlug} selfSlug={entry.slug} />
        </p>

        {entry.fiche && (
          <div className="mt-8">
            <FicheBox fiche={entry.fiche} nameToSlug={nameToSlug} selfSlug={entry.slug} />
          </div>
        )}

        <div className="prose-fiche mt-10 space-y-5">
          {entry.paragraphes.map((p, i) => (
            <p key={i} className="leading-relaxed text-ink">
              <LinkedText text={p} nameToSlug={nameToSlug} selfSlug={entry.slug} />
            </p>
          ))}
        </div>

        {entry.notesManquantes && (
          <div className="mt-8 rounded-sm border border-accent/30 bg-surface-2 px-5 py-4">
            <p className="mb-1 font-display text-xs uppercase tracking-[0.14em] text-accent">
              Ce que la source ne dit pas
            </p>
            <p className="text-ink-muted">
              <LinkedText text={entry.notesManquantes} nameToSlug={nameToSlug} selfSlug={entry.slug} />
            </p>
          </div>
        )}

        {liens.length > 0 && (
          <div className="mt-12">
            <p className="mb-3 font-display text-xs uppercase tracking-[0.14em] text-accent">
              Voir aussi
            </p>
            <LiensList liens={liens} />
          </div>
        )}

        {/* Fiches qui mentionnent celle-ci */}
        {mentions.length > 0 && (
          <div className="mt-8">
            <p className="mb-3 font-display text-xs uppercase tracking-[0.14em] text-accent">
              Mentionné dans
            </p>
            <LiensList liens={mentions} />
          </div>
        )}
      </article>
    </div>
  );
}
