import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES, type Categorie } from "@/lib/types";
import { buildNameToSlugMap, getEntriesByCategorie } from "@/lib/content";
import CategoryGrid from "@/components/CategoryGrid";
import Timeline from "@/components/Timeline";
import { CATEGORY_ICONS } from "@/components/icons";

type Params = Promise<{ categorie: string }>;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { categorie } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  return { title: cat?.label ?? "Introuvable" };
}

export default async function CategoriePage({ params }: { params: Params }) {
  const { categorie } = await params;
  const cat = CATEGORIES.find((c) => c.slug === categorie);
  if (!cat) notFound();

  const entries = getEntriesByCategorie(cat.slug as Categorie);
  const Icon = CATEGORY_ICONS[cat.slug as Categorie];

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-10 flex items-start gap-4">
        <Icon className="mt-1 h-9 w-9 shrink-0 text-accent" />
        <div>
          <h1 className="font-display text-4xl text-ink">{cat.label}</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">{cat.description}</p>
          <p className="mt-1 text-sm text-ink-muted">
            {entries.length} fiche{entries.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {cat.slug === "chronologie" ? (
        <Timeline entries={entries} />
      ) : (
        <CategoryGrid entries={entries} nameToSlug={buildNameToSlugMap()} />
      )}
    </div>
  );
}
