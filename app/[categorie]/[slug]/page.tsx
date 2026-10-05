import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/types";
import { getAllStaticParams, getEntry, resolveLiens } from "@/lib/content";
import FicheBox from "@/components/FicheBox";
import LiensList from "@/components/LiensList";
import LinkedText from "@/components/LinkedText";
import { CATEGORY_ICONS } from "@/components/icons";
import SectionTabs from "@/components/SectionTabs";
import StatsSection from "@/components/StatsSection";
import PouvoirsSection from "@/components/PouvoirsSection";

type Params = Promise<{ categorie: string; slug: string }>;

export function generateStaticParams() {
  return getAllStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { categorie, slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  const entry = cat ? getEntry(cat.slug, slug) : undefined;
  return { title: entry?.nom ?? "Introuvable" };
}

export default async function FichePage({ params }: { params: Params }) {
  const { categorie, slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  if (!cat) notFound();

  const entry = getEntry(cat.slug, slug);
  if (!entry) notFound();

  const liens = resolveLiens(entry.liens);
  const Icon = CATEGORY_ICONS[entry.categorie];
  const isElysia = entry.affinite === "elysia";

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
        <p className="mt-4 max-w-2xl text-xl italic text-ink-muted">
          <LinkedText text={entry.resume} />
        </p>

        {entry.fiche && (
          <div className="mt-8">
            <FicheBox fiche={entry.fiche} />
          </div>
        )}

        {/* Section avec onglets pour les personnages */}
        {entry.categorie === "personnages" && (
          <SectionTabs
            hasStats={!!entry.statistiques && Object.keys(entry.statistiques).length > 0}
            hasPouvoirs={!!entry.pouvoirs && entry.pouvoirs.length > 0}
          >
            {{
              narratif: (
                <>
                  <div className="prose-fiche space-y-5">
                    {entry.paragraphes.map((p, i) => (
                      <p key={i} className="leading-relaxed text-ink">
                        <LinkedText text={p} />
                      </p>
                    ))}
                  </div>
                  {entry.notesManquantes && (
                    <div className="mt-8 rounded-sm border border-accent/30 bg-surface-2 px-5 py-4">
                      <p className="mb-1 font-display text-xs uppercase tracking-[0.14em] text-accent">
                        Ce que la source ne dit pas
                      </p>
                      <p className="text-ink-muted"><LinkedText text={entry.notesManquantes} /></p>
                    </div>
                  )}
                </>
              ),
              statistiques: <StatsSection statistiques={entry.statistiques} />,
              pouvoirs: <PouvoirsSection pouvoirs={entry.pouvoirs} />,
            }}
          </SectionTabs>
        )}

        {/* Contenu normal pour les autres catégories */}
        {entry.categorie !== "personnages" && (
          <>
            <div className="prose-fiche mt-10 space-y-5">
              {entry.paragraphes.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink">
                  <LinkedText text={p} />
                </p>
              ))}
            </div>
            {entry.notesManquantes && (
              <div className="mt-8 rounded-sm border border-accent/30 bg-surface-2 px-5 py-4">
                <p className="mb-1 font-display text-xs uppercase tracking-[0.14em] text-accent">
                  Ce que la source ne dit pas
                </p>
                <p className="text-ink-muted"><LinkedText text={entry.notesManquantes} /></p>
              </div>
            )}
          </>
        )}

        {liens.length > 0 && (
          <div className="mt-12">
            <p className="mb-3 font-display text-xs uppercase tracking-[0.14em] text-accent">
              Voir aussi
            </p>
            <LiensList liens={liens} />
          </div>
        )}
      </article>
    </div>
  );
}
