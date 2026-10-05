"use client";

import { useState } from "react";

type Tab = "narratif" | "statistiques" | "pouvoirs";

const TAB_LABELS: Record<Tab, string> = {
  narratif: "Narratif",
  statistiques: "Statistiques",
  pouvoirs: "Pouvoirs",
};

interface SectionTabsProps {
  hasStats: boolean;
  hasPouvoirs: boolean;
  children: {
    narratif: React.ReactNode;
    statistiques: React.ReactNode;
    pouvoirs: React.ReactNode;
  };
}

export default function SectionTabs({ hasStats, hasPouvoirs, children }: SectionTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>("narratif");

  const tabs: Tab[] = ["narratif", hasStats ? "statistiques" : null, hasPouvoirs ? "pouvoirs" : null].filter(Boolean) as Tab[];

  return (
    <>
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
              style={{
                borderBottom: activeTab === tab ? undefined : "2px solid transparent",
              }}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </nav>
      </div>

      {/* Contenu */}
      <div className="mt-6 animate-fade-in">
        {activeTab === "narratif" && children.narratif}
        {activeTab === "statistiques" && children.statistiques}
        {activeTab === "pouvoirs" && children.pouvoirs}
      </div>
    </>
  );
}
