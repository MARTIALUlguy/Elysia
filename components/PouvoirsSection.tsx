"use client";

import { Pouvoir } from "@/lib/types";

const CATEGORIE_LABELS: Record<string, string> = {
  "utilisable-plusieurs-fois": "Utilisable plusieurs fois",
  "botte-secrete": "Botte secrète",
  "capacite-unique": "Capacité unique",
  "passif": "Passif",
  "actif": "Actif",
};

const CATEGORIE_COLORS: Record<string, string> = {
  "utilisable-plusieurs-fois": "bg-green-500/20 border-green-500/40 text-green-400",
  "botte-secrete": "bg-purple-500/20 border-purple-500/40 text-purple-400",
  "capacite-unique": "bg-gold-500/20 border-gold-500/40 text-gold-400",
  "passif": "bg-blue-500/20 border-blue-500/40 text-blue-400",
  "actif": "bg-red-500/20 border-red-500/40 text-red-400",
};

export default function PouvoirsSection({ pouvoirs }: { pouvoirs?: Pouvoir[] }) {
  if (!pouvoirs || pouvoirs.length === 0) {
    return (
      <div className="text-center py-8 text-ink-muted">
        Aucun pouvoir défini
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {pouvoirs.map((pouvoir, index) => {
        const label = CATEGORIE_LABELS[pouvoir.categorie] || pouvoir.categorie;
        const colorClass = CATEGORIE_COLORS[pouvoir.categorie] || "bg-rule/10 border-rule/20 text-ink-muted";
        
        // Calcul du cercle de maîtrise
        const radius = 24;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (pouvoir.maitrise / 100) * circumference;

        return (
          <div
            key={index}
            className="card rounded-sm p-5 transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {/* Cercle de maîtrise */}
              <div className="flex-shrink-0">
                <div className="relative w-20 h-20">
                  <svg className="w-20 h-20" viewBox="0 0 60 60">
                    <circle
                      className="text-rule/30"
                      strokeWidth="6"
                      stroke="currentColor"
                      fill="none"
                      r={radius}
                      cx={30}
                      cy={30}
                    />
                    <circle
                      className="text-accent transition-all duration-1000 ease-out"
                      style={{
                        strokeDasharray: `${circumference} ${circumference}`,
                        strokeDashoffset: offset,
                        transform: "rotate(-90deg)",
                        transformOrigin: "30px 30px",
                      }}
                      strokeWidth="6"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      r={radius}
                      cx={30}
                      cy={30}
                    />
                    <text
                      x={30}
                      y={30}
                      className="font-display text-xs fill-ink"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{ fontSize: "12px", fontWeight: "600" }}
                    >
                      {pouvoir.maitrise}%
                    </text>
                  </svg>
                </div>
              </div>

              {/* Infos du pouvoir */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-display text-xl text-ink">
                    {pouvoir.nom}
                  </h3>
                  <span 
                    className={`px-2 py-0.5 text-xs rounded-full border ${colorClass}
                      font-display uppercase tracking-[0.08em]`}
                  >
                    {label}
                  </span>
                </div>
                
                <p className="text-ink-muted mb-2">{pouvoir.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="text-ink-muted">Portée:</span>
                    <span className="text-ink">{pouvoir.portee}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-ink-muted">Maîtrise:</span>
                    <span className="text-ink">{pouvoir.maitrise}/100</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
