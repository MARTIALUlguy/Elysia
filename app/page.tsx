import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { getEntriesByCategorie, findEntryBySlug } from "@/lib/content";
import { CATEGORY_ICONS } from "@/components/icons";
import RefractionGlyph from "@/components/RefractionGlyph";

const SPOTLIGHT = [
  "karn",
  "magnolia-bloodraven",
  "premisses",
  "astralithe",
  "la-trame",
  "le-voile",
];

export default function HomePage() {
  const counts = Object.fromEntries(
    CATEGORIES.map((c) => [c.slug, getEntriesByCategorie(c.slug).length])
  );
  const spotlight = SPOTLIGHT.map((slug) => findEntryBySlug(slug)).filter(Boolean);

  return (
    <div>
      {/* HERO — la dualité des mondes */}
      <section className="relative overflow-hidden bg-bg">
        <div className="grid min-h-[62vh] grid-cols-1 sm:grid-cols-2">
          <div className="relative flex flex-col justify-center gap-5 bg-[#f5ecd7] px-8 py-20 text-[#2b2210] sm:px-14">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-[#ad7a1b]">
              L&rsquo;ordre
            </p>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">Eukosmia</h2>
            <p className="max-w-sm text-lg text-[#6b5a35]">
              La Trame, les six provinces, le Grand Conseil et les Égides — un monde
              structuré où chaque âme façonne, à sa manière, la même magie.
            </p>
          </div>

          <div className="hero-elysia relative flex flex-col justify-center gap-5 bg-[#12081e] px-8 py-20 text-[#ede7fb] sm:px-14">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-[#9b4dff]">
              Le chaos
            </p>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">Élysia</h2>
            <p className="max-w-sm text-lg text-[#a996c9]">
              L&rsquo;Astralithe, les Astralins, un monde marqu&eacute; par la guerre entre humains et Astralins
              — où le corps est réécrit plutôt que l&rsquo;âme façonnée.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 py-14 text-center">
          <RefractionGlyph className="mx-auto mb-4 h-6 w-12" />
          <h1 className="font-display text-2xl text-ink sm:text-3xl">
            Double-réfraction
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            De la fracturation de la Trame jusqu&rsquo;au lien qui unit Karn et
            Magnolia, chaque personnage, chaque lieu et chaque terme du système de
            pouvoir a sa fiche — reliées entre elles comme les deux mondes qu&rsquo;elles
            racontent.
          </p>
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = CATEGORY_ICONS[c.slug];
            return (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="card group flex flex-col gap-3 rounded-sm p-6 transition-transform hover:-translate-y-1"
              >
                <Icon className="h-7 w-7 text-accent" />
                <h3 className="font-display text-2xl text-ink group-hover:text-accent">
                  {c.label}
                </h3>
                <p className="text-ink-muted">{c.description}</p>
                <p className="mt-auto pt-2 text-sm uppercase tracking-[0.12em] text-accent">
                  {counts[c.slug]} fiche{counts[c.slug] > 1 ? "s" : ""}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ENTRÉES CLÉS */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="mb-6 font-display text-2xl text-ink">Pour commencer</h2>
        <div className="flex flex-wrap gap-3">
          {spotlight.map((entry) =>
            entry ? (
              <Link
                key={entry.slug}
                href={`/${entry.categorie}/${entry.slug}`}
                data-affinite={entry.affinite}
                className="rounded-full border border-accent/40 bg-surface px-5 py-2.5 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {entry.nom}
              </Link>
            ) : null
          )}
        </div>
      </section>
    </div>
  );
}
