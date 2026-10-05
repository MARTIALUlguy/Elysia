"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";

type TabId = "aperçu" | "histoire" | "pouvoirs";

interface TabConfig {
  id: TabId;
  label: string;
  visible: boolean;
}

interface TabsBarProps {
  hasPouvoirs: boolean;
  onTabChange: (tabId: TabId) => void;
  activeTab: TabId;
}

const TAB_ORDER: TabConfig[] = [
  { id: "aperçu", label: "Aperçu", visible: true },
  { id: "histoire", label: "Histoire", visible: true },
  { id: "pouvoirs", label: "Pouvoirs", visible: false },
];

export default function TabsBar({ hasPouvoirs, onTabChange, activeTab: activeTabProp }: TabsBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [internalActiveTab, setInternalActiveTab] = useState<TabId>("aperçu");
  const [underlineStyle, setUnderlineStyle] = useState<React.CSSProperties>({});

  // Synchroniser avec l'URL et le prop au montage
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam && ["aperçu", "histoire", "pouvoirs"].includes(tabParam)) {
      setInternalActiveTab(tabParam as TabId);
    } else if (activeTabProp) {
      setInternalActiveTab(activeTabProp);
    }
  }, [searchParams, activeTabProp]);

  // Mettre à jour l'URL et appeler le callback quand l'onglet change
  const handleTabChange = useCallback(
    (tabId: TabId) => {
      setInternalActiveTab(tabId);
      onTabChange(tabId);
      const params = new URLSearchParams(searchParams);
      if (tabId === "aperçu") {
        params.delete("tab");
      } else {
        params.set("tab", tabId);
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, searchParams, router, onTabChange]
  );

  // Calculer la position de l'underline
  const tabs = TAB_ORDER.map((t) => ({ ...t, visible: t.id === "pouvoirs" ? hasPouvoirs : t.visible }));
  const visibleTabs = tabs.filter((t) => t.visible);
  const currentActiveTab = activeTabProp || internalActiveTab;

  useEffect(() => {
    const activeIndex = visibleTabs.findIndex((t) => t.id === currentActiveTab);
    if (activeIndex !== -1) {
      // Calculer la position basée sur le tab actif
      const tabElement = document.querySelector(`[data-tab-id="${currentActiveTab}"]`) as HTMLElement;
      if (tabElement) {
        setUnderlineStyle({
          left: `${tabElement.offsetLeft}px`,
          width: `${tabElement.offsetWidth}px`,
        });
      }
    }
  }, [currentActiveTab, visibleTabs]);

  // Navigation clavier
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, tabId: TabId) => {
      const currentIndex = visibleTabs.findIndex((t) => t.id === tabId);
      if (currentIndex === -1) return;

      if (e.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % visibleTabs.length;
        handleTabChange(visibleTabs[nextIndex].id);
      } else if (e.key === "ArrowLeft") {
        const prevIndex = (currentIndex - 1 + visibleTabs.length) % visibleTabs.length;
        handleTabChange(visibleTabs[prevIndex].id);
      } else if (e.key === "Home") {
        handleTabChange(visibleTabs[0].id);
      } else if (e.key === "End") {
        handleTabChange(visibleTabs[visibleTabs.length - 1].id);
      }
    },
    [visibleTabs, handleTabChange]
  );

  return (
    <div
      className="sticky top-[calc(var(--header-height)+1px)] z-30 -mt-px border-b border-rule/10 bg-bg/90 backdrop-blur-sm"
      role="tablist"
      aria-label="Navigation des onglets"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative flex gap-1">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              data-tab-id={tab.id}
              onClick={() => handleTabChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, tab.id)}
              role="tab"
              aria-selected={currentActiveTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={currentActiveTab === tab.id ? 0 : -1}
              className={`relative px-6 py-4 font-display text-sm uppercase tracking-[0.14em] transition-colors duration-200
                ${currentActiveTab === tab.id ? "text-ink" : "text-ink-muted hover:text-ink"}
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
