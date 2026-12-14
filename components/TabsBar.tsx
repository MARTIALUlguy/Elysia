"use client";

import { useCallback, useEffect, useState } from "react";
import type { TabId } from "./personnage-tabs";

interface TabsBarProps {
  /** Onglets visibles, déjà filtrés (id ASCII, libellé français). */
  tabs: { id: TabId; label: string }[];
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
}

/** Barre d'onglets purement présentationnelle : la synchronisation de l'adresse
 * est gérée uniquement par le conteneur (PersonnageTabsContainer). */
export default function TabsBar({ tabs, activeTab, onTabChange }: TabsBarProps) {
  const [underlineStyle, setUnderlineStyle] = useState<React.CSSProperties>({});

  // Position de l'underline sous l'onglet actif
  useEffect(() => {
    const tabElement = document.querySelector(`[data-tab-id="${activeTab}"]`) as HTMLElement | null;
    if (tabElement) {
      setUnderlineStyle({
        left: `${tabElement.offsetLeft}px`,
        width: `${tabElement.offsetWidth}px`,
      });
    }
  }, [activeTab, tabs]);

  // Navigation clavier
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, tabId: TabId) => {
      const currentIndex = tabs.findIndex((t) => t.id === tabId);
      if (currentIndex === -1) return;

      if (e.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % tabs.length;
        onTabChange(tabs[nextIndex].id);
      } else if (e.key === "ArrowLeft") {
        const prevIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        onTabChange(tabs[prevIndex].id);
      } else if (e.key === "Home") {
        onTabChange(tabs[0].id);
      } else if (e.key === "End") {
        onTabChange(tabs[tabs.length - 1].id);
      }
    },
    [tabs, onTabChange]
  );

  return (
    <div
      className="sticky top-[calc(var(--header-height)+1px)] z-30 -mt-px border-b border-rule/10 bg-bg/90 backdrop-blur-sm"
      role="tablist"
      aria-label="Navigation des onglets"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              data-tab-id={tab.id}
              onClick={() => onTabChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, tab.id)}
              role="tab"
              id={tab.id}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className={`relative px-6 py-4 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-200
                ${activeTab === tab.id ? "text-ink" : "text-ink-muted hover:text-ink"}
              `}
            >
              {tab.label}
            </button>
          ))}
          {/* Underline animée */}
          <div
            className="absolute bottom-0 h-0.5 bg-accent transition-all duration-200 ease-out"
            style={underlineStyle}
          />
        </div>
      </div>
    </div>
  );
}
