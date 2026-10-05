"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import TabsBar from "./TabsBar";
import type { Entry, Pouvoir, Stats, ResolvedLien } from "@/lib/types";
import FicheBox from "./FicheBox";
import StatsBlock from "./StatsBlock";
import PouvoirsGrid from "./PouvoirsGrid";
import LiensList from "./LiensList";

type TabId = "aperçu" | "histoire" | "pouvoirs";

interface PersonnageTabsContainerProps {
  entry: Entry;
  liens: ResolvedLien[];
}

export default function PersonnageTabsContainer({ entry, liens }: PersonnageTabsContainerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabId>("aperçu");

  const hasPouvoirs = !!(entry.pouvoirs && entry.pouvoirs.length > 0);
  const firstParagraph = entry.paragraphes[0];
  const remainingParagraphs = entry.paragraphes.slice(1);

  // Synchroniser avec l'URL au montage
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && ["aperçu", "histoire", "pouvoirs"].includes(tabParam)) {
      setActiveTab(tabParam as TabId);
    }
  }, [searchParams]);

  // Mettre à jour l'URL quand l'onglet change
  const handleTabChange = useCallback(
    (tabId: TabId) => {
      setActiveTab(tabId);
      const params = new URLSearchParams(searchParams);
      if (tabId === "aperçu") {
        params.delete("tab");
      } else {
        params.set("tab", tabId);
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, searchParams, router]
  );

  // Déterminer quel panel afficher
  const renderPanel = () => {
    switch (activeTab) {
      case "aperçu":
        return (
          <div id="panel-aperçu" role="tabpanel" aria-labelledby="aperçu">
            <div className="lg:grid lg:grid-cols-3 lg:gap-10">
              {/* Colonne gauche : Fiche (masquée sur mobile car déjà affichée au-dessus) */}
              <div className="lg:hidden">
                {entry.fiche && <FicheBox fiche={entry.fiche} />}
              </div>
              
              {/* Colonne droite : Résumé + Stats + Liens */}
              <div className="lg:col-span-3">
                {/* Bloc Résumé */}
                <div className="card rounded-sm p-6 mb-8">
                  <h2 className="mb-1 font-display text-sm uppercase tracking-[0.14em] text-accent">
                    Résumé
                  </h2>
                  <div className="border-t border-rule/10 pt-4">
                    <p className="text-lg italic text-ink-muted leading-relaxed mb-4">
                      {entry.resume}
                    </p>
                    {firstParagraph && (
                      <p className="text-ink leading-relaxed">
                        {firstParagraph}
                      </p>
                    )}
                  </div>
                </div>

                {/* Bloc Statistiques */}
                {entry.stats ? (
                  <div className="mb-8">
                    <StatsBlock stats={entry.stats} />
                  </div>
                ) : (
                  <div className="mb-8 text-center">
                    <p className="text-sm text-ink-muted">Statistiques à définir</p>
                  </div>
                )}

                {/* Bloc Liens associés */}
                {liens.length > 0 && (
                  <div className="card rounded-sm p-6">
                    <h2 className="mb-4 font-display text-sm uppercase tracking-[0.14em] text-accent">
                      Liens associés
                    </h2>
                    <LiensList liens={liens} />
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "histoire":
        return (
          <div id="panel-histoire" role="tabpanel" aria-labelledby="histoire">
            <div className="max-w-2xl mx-auto prose-fiche space-y-8">
              {remainingParagraphs.map((p, i) => {
                // Détecter les titres de section (## ...)
                const isTitle = p.startsWith("## ");
                const titleText = isTitle ? p.slice(3) : null;
                
                if (isTitle) {
                  return (
                    <div key={i} className="pt-6 border-t border-rule/20">
                      <h3 className="font-display text-2xl text-ink mb-4 relative">
                        <span className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-4 h-0.5 bg-accent" />
                        {titleText}
                      </h3>
                    </div>
                  );
                }
                
                // Premier paragraphe de l'histoire avec lettrine
                if (i === 0 && remainingParagraphs.length > 0) {
                  return (
                    <p key={i} className="text-lg leading-8 text-ink">
                      <span className="float-left mr-3 text-4xl font-display leading-none text-ink-muted">
                        {p.charAt(0)}
                      </span>
                      {p.slice(1)}
                    </p>
                  );
                }
                
                return (
                  <p key={i} className="text-lg leading-8 text-ink">
                    {p}
                  </p>
                );
              })}
              
              {/* Notes manquantes */}
              {entry.notesManquantes && (
                <div className="mt-8 rounded-sm border border-accent/30 bg-surface-2 px-5 py-4">
                  <p className="mb-1 font-display text-xs uppercase tracking-[0.14em] text-accent">
                    Ce que la source ne dit pas
                  </p>
                  <p className="text-ink-muted">{entry.notesManquantes}</p>
                </div>
              )}
            </div>
          </div>
        );

      case "pouvoirs":
        return (
          <div id="panel-pouvoirs" role="tabpanel" aria-labelledby="pouvoirs">
            <div className="max-w-4xl mx-auto">
              {/* Afficher le pouvoir de la fiche s'il existe */}
              {entry.fiche?.Pouvoir && (
                <div className="mb-8 card rounded-sm p-6">
                  <h3 className="font-display text-lg text-ink mb-2">{entry.fiche.Pouvoir}</h3>
                </div>
              )}
              <PouvoirsGrid pouvoirs={entry.pouvoirs || []} />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* TabsBar sticky */}
      <TabsBar hasPouvoirs={hasPouvoirs} onTabChange={handleTabChange} activeTab={activeTab} />
      
      {/* Contenu des onglets */}
      <div id="tab-panels" className="space-y-10">
        {renderPanel()}
      </div>
    </>
  );
}
