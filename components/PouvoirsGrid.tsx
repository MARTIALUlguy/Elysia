"use client";

import Link from "next/link";
import { Pouvoir, Categorie } from "@/lib/types";
import { CATEGORY_ICONS } from "./icons";

interface PouvoirsGridProps {
  pouvoirs: Pouvoir[];
  pouvoirFiche?: string; // La valeur du champ "Pouvoir" de la fiche
}

// Icône d'avertissement pour les limites
function WarningIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M12 9v4m0 4h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" />
      <path d="M12 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  );
}

// Icône de coût (mana/énergie)
function CostIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

export default function PouvoirsGrid({ pouvoirs, pouvoirFiche }: PouvoirsGridProps) {
  // Si aucun pouvoir défini
  if (!pouvoirs || pouvoirs.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-ink-muted">Aucun pouvoir documenté</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {pouvoirs.map((pouvoir, index) => (
        <div
          key={index}
          className="card rounded-sm p-6 transition-all duration-200 hover:shadow-lg"
        >
          <h3 className="font-display text-xl text-ink mb-3">{pouvoir.nom}</h3>

          {pouvoir.description && (
            <p className="text-ink-muted leading-relaxed mb-4">{pouvoir.description}</p>
          )}

          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm">
            {pouvoir.limites && (
              <div className="flex items-center gap-2 text-amber-400/80">
                <WarningIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{pouvoir.limites}</span>
              </div>
            )}
            {pouvoir.cout && (
              <div className="flex items-center gap-2 text-cyan-400/80">
                <CostIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{pouvoir.cout}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
