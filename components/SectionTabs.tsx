"use client";

import { useState } from "react";

type Tab = "histoire" | "statistiques" | "pouvoirs";

const TAB_LABELS: Record<Tab, string> = {
  histoire: "Histoire",
  statistiques: "Statistiques",
  pouvoirs: "Pouvoirs",
};

interface SectionTabsProps {
  hasStats: boolean;
  hasPouvoirs: boolean;
  resume: string;
  children: {
    histoire: React.ReactNode;
    statistiques: React.ReactNode;
    pouvoirs: React.ReactNode;
  };
}

export default function SectionTabs({ hasStats, hasPouvoirs, resume, children }: SectionTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("statistiques");

  const tabs: Tab[] = ["statistiques", hasStats ? "histoire" : null, hasPouvoirs ? "pouvoirs" : null].filter(Boolean) as Tab[];

  return (
    <>
      {/* Résumé du personnage (toujours visible) */}
      <div className="mt-8 card rounded-sm p-5">
        <p className="text-lg italic text-ink-muted leading-relaxed">{resume}</p>
      </div>

      {/* Boutons de navigation */}
      <div className="mt-8 border-b border-rule/20">
        <nav className="flex gap-1 overflow-x-auto pb-1 -mb-px">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-display text-sm uppercase tracking-[0.14em] rounded-t-sm transition-all duration-200 whitespace-nowrap
                ${activeTab === tab 
                  ? "text-ink bg-surface border-b-2 border-accent" 
                  : "text-ink-muted hover:text-ink hover:bg-rule/5"
                }`}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </nav>
      </div>

      {/* Contenu */}
      <div className="mt-6 min-h-[400px]">
        {activeTab === "histoire" && children.histoire}
        {activeTab === "statistiques" && children.statistiques}
        {activeTab === "pouvoirs" && children.pouvoirs}
      </div>
    </>
  );
}
