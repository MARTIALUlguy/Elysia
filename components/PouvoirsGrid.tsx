"use client";

import { Pouvoir } from "@/lib/types";
import definitionsCommunes from "@/data/definitions-pouvoirs.json";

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

/** Couleur du libellé d'un détail : les limites et les coûts ont leur teinte propre
 * (variables CSS, contrastées sur fond clair comme sur fond sombre). */
function detailLabelStyle(label: string): React.CSSProperties {
  const l = label.toLowerCase();
  if (l.includes("limite") || l.includes("contournement")) return { color: "rgb(var(--pouvoir-limites))" };
  if (l.includes("coût")) return { color: "rgb(var(--pouvoir-cout))" };
  return { color: "rgb(var(--accent-text))" };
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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {pouvoirs.map((pouvoir, index) => {
        const definition = pouvoir.definition ? definitionsCommunes[pouvoir.definition] : undefined;

        return (
          <div
            key={index}
            className="card rounded-sm p-6 transition-all duration-200 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-display text-xl text-ink">{pouvoir.nom}</h3>
              {typeof pouvoir.controle === "number" && (
                <span
                  className="shrink-0 rounded-full border border-accent/40 px-3 py-0.5 font-display text-xs uppercase tracking-[0.1em]"
                  style={{ color: "rgb(var(--accent-text))" }}
                  title="Stat de contrôle propre à ce pouvoir"
                >
                  Contrôle : {pouvoir.controle}
                </span>
              )}
            </div>

            {pouvoir.description && (
              <p className="text-ink-muted leading-relaxed mb-4">{pouvoir.description}</p>
            )}

            {/* Définition commune (Magie basique, Magie avancée), en bloc discret */}
            {definition && (
              <div className="mb-4 rounded-sm border border-rule/15 bg-surface-2 px-4 py-3">
                <p
                  className="mb-1 font-display text-xs uppercase tracking-[0.12em]"
                  style={{ color: "rgb(var(--accent-text))" }}
                >
                  {definition.titre} : définition commune
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">{definition.texte}</p>
              </div>
            )}

            {/* Détails ordonnés du pouvoir */}
            {pouvoir.details && pouvoir.details.length > 0 && (
              <div className="space-y-2.5 text-sm leading-relaxed">
                {pouvoir.details.map((detail, j) => (
                  <div key={j} className="grid grid-cols-[minmax(0,9rem)_1fr] gap-3">
                    <span
                      className="font-display text-xs uppercase tracking-[0.08em] pt-0.5"
                      style={detailLabelStyle(detail.label)}
                    >
                      {detail.label}
                    </span>
                    <span className="text-ink">{detail.texte}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Note complémentaire */}
            {pouvoir.note && (
              <p className="mt-4 text-sm italic text-ink-muted leading-relaxed">{pouvoir.note}</p>
            )}

            {/* Champs simples des anciennes fiches (portee, cout, duree, conditions, distance, limites) */}
            {(!pouvoir.details || pouvoir.details.length === 0) && (
              <div className="space-y-2 text-sm">
                {pouvoir.limites && (
                  <div className="flex items-start gap-2" style={{ color: "rgb(var(--pouvoir-limites))" }}>
                    <WarningIcon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span className="text-ink"><span className="font-display text-xs uppercase tracking-[0.08em]" style={{ color: "rgb(var(--pouvoir-limites))" }}>Limites : </span>{pouvoir.limites}</span>
                  </div>
                )}
                {pouvoir.cout && (
                  <div className="flex items-start gap-2" style={{ color: "rgb(var(--pouvoir-cout))" }}>
                    <CostIcon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span className="text-ink"><span className="font-display text-xs uppercase tracking-[0.08em]" style={{ color: "rgb(var(--pouvoir-cout))" }}>Coût : </span>{pouvoir.cout}</span>
                  </div>
                )}
                {pouvoir.duree && (
                  <div className="text-sm text-ink"><span className="font-display text-xs uppercase tracking-[0.08em]" style={{ color: "rgb(var(--accent-text))" }}>Durée : </span>{pouvoir.duree}</div>
                )}
                {pouvoir.conditions && (
                  <div className="text-sm text-ink"><span className="font-display text-xs uppercase tracking-[0.08em]" style={{ color: "rgb(var(--accent-text))" }}>Conditions : </span>{pouvoir.conditions}</div>
                )}
                {pouvoir.distance && (
                  <div className="text-sm text-ink"><span className="font-display text-xs uppercase tracking-[0.08em]" style={{ color: "rgb(var(--accent-text))" }}>Distance : </span>{pouvoir.distance}</div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
