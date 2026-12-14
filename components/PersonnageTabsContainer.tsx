"use client";

import { useEffect, useState } from "react";
import type { Entry, ResolvedLien } from "@/lib/types";
import TabsBar from "./TabsBar";
import type { NameToSlugMap } from "./LinkedText";
import { isTabId, type TabId } from "./personnage-tabs";
import FicheBox from "./FicheBox";
import StatsBlock from "./StatsBlock";
import PouvoirsGrid from "./PouvoirsGrid";
import LiensList from "./LiensList";
import LinkedText from "./LinkedText";

interface PersonnageTabsContainerProps {
  entry: Entry;
  liens: ResolvedLien[];
  nameToSlug: NameToSlugMap;
}

/**
 * Conteneur d'onglets d'une fiche personnage.
 * Tous les panneaux sont rendus côté serveur et présents dans le HTML initial
 * (les robots et les visiteurs sans JavaScript voient tout) ; la bascule
 * d'onglets et la synchronisation de l'adresse sont une amélioration progressive.
 */
export default function PersonnageTabsContainer({ entry, liens, nameToSlug }: PersonnageTabsContainerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("histoire");

  const hasStats = !!entry.stats;
  const hasPouvoirs = !!(entry.pouvoirs && entry.pouvoirs.length > 0);
  const hasHistoire = entry.paragraphes.length > 0;

  // Onglets visibles, dans l'ordre canon : Stats · Pouvoirs · Histoire
  const visibleTabs = [
    hasHistoire ? { id: "histoire" as TabId, label: "Histoire" } : null,
    hasStats ? { id: "stats" as TabId, label: "Stats" } : null,
    hasPouvoirs ? { id: "pouvoirs" as TabId, label: "Pouvoirs" } : null,
  ].filter((t): t is { id: TabId; label: string } => t !== null);

  // Amélioration progressive : au montage, si l'adresse désigne un onglet, on l'active.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("tab");
    if (isTabId(param) && visibleTabs.some((t) => t.id === param)) setActiveTab(param);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Une seule logique de synchronisation de l'adresse (ici).
  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    const params = new URLSearchParams(window.location.search);
    if (tabId === "histoire") params.delete("tab");
    else params.set("tab", tabId);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  };

  const linked = (text: string) => <LinkedText text={text} nameToSlug={nameToSlug} selfSlug={entry.slug} />;

  const renderPanel = (tabId: TabId) => {
    switch (tabId) {
      case "histoire":
        return (
          <div className="max-w-2xl mx-auto prose-fiche space-y-8">
            {entry.paragraphes.map((p, i) => {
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
              if (i === 0) {
                return (
                  <p key={i} className="text-lg leading-8 text-ink">
                    <span className="float-left mr-3 text-4xl font-display leading-none text-ink-muted">
                      {p.charAt(0)}
                    </span>
                    {linked(p.slice(1))}
                  </p>
                );
              }

              return (
                <p key={i} className="text-lg leading-8 text-ink">
                  {linked(p)}
                </p>
              );
            })}

            {/* Notes manquantes */}
            {entry.notesManquantes && (
              <div className="mt-8 rounded-sm border border-accent/30 bg-surface-2 px-5 py-4">
                <p className="mb-1 font-display text-xs uppercase tracking-[0.14em] text-accent">
                  Ce que la source ne dit pas
                </p>
                <p className="text-ink-muted">{linked(entry.notesManquantes)}</p>
              </div>
            )}
          </div>
        );

      case "stats":
        return (
          <div className="max-w-4xl mx-auto">
            {entry.statsTitre && (
              <p className="mb-6 text-center font-display text-sm uppercase tracking-[0.14em] text-ink-muted">
                {entry.statsTitre}
              </p>
            )}
            <StatsBlock stats={entry.stats ?? null} />
            {entry.statsNote && (
              <p className="mt-6 text-center text-sm italic text-ink-muted max-w-2xl mx-auto leading-relaxed">
                {linked(entry.statsNote)}
              </p>
            )}
          </div>
        );

      case "pouvoirs":
        return (
          <div className="max-w-4xl mx-auto">
            {/* Afficher le pouvoir de la fiche s'il existe */}
            {entry.fiche?.Pouvoir && (
              <div className="mb-8 card rounded-sm p-6">
                <h3 className="font-display text-lg text-ink mb-2">{entry.fiche.Pouvoir}</h3>
              </div>
            )}
            <PouvoirsGrid pouvoirs={entry.pouvoirs || []} />
          </div>
        );
    }
  };

  return (
    <>
      {/* Barre d'onglets, seulement s'il y a au moins deux onglets */}
      {visibleTabs.length > 1 && (
        <TabsBar tabs={visibleTabs} onTabChange={handleTabChange} activeTab={activeTab} />
      )}

      {/* Contenu des onglets : tous les panneaux sont dans le HTML initial,
          seuls les inactifs sont masqués. */}
      <div id="tab-panels" className="space-y-10">
        {visibleTabs.map((tab) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={tab.id}
            hidden={activeTab !== tab.id}
          >
            {renderPanel(tab.id)}
          </div>
        ))}

        {/* Liens associés, toujours visibles sous les onglets */}
        {liens.length > 0 && (
          <div className="card rounded-sm p-6">
            <h2 className="mb-4 font-display text-sm uppercase tracking-[0.14em] text-accent">
              Liens associés
            </h2>
            <LiensList liens={liens} />
          </div>
        )}
      </div>
    </>
  );
}
