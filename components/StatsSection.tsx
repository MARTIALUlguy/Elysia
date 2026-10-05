"use client";

import { Statistiques } from "@/lib/types";

const STAT_LABELS: Record<string, string> = {
  force: "Force",
  vitesse: "Vitesse",
  intelligence: "Intelligence",
  endurance: "Endurance",
  resistance: "Résistance",
  puissance: "Puissance",
  combat: "Combat",
  agilite: "Agilité",
  magie: "Magie",
  precision: "Précision",
  charisme: "Charisme",
  perception: "Perception",
};

const STAT_ORDER: string[] = [
  "force", "vitesse", "agilite", "endurance", "resistance", 
  "puissance", "combat", "intelligence", "magie", "precision", 
  "perception", "charisme"
];

export default function StatsSection({ statistiques }: { statistiques?: Statistiques }) {
  if (!statistiques || Object.keys(statistiques).length === 0) {
    return (
      <div className="text-center py-8 text-ink-muted">
        Aucune statistique définie
      </div>
    );
  }

  // Filtrer et trier les stats
  const sortedStats = STAT_ORDER.filter((stat) => statistiques[stat] !== undefined);

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {sortedStats.map((statKey) => {
          const value = statistiques[statKey] || 0;
          const label = STAT_LABELS[statKey] || statKey;
          const radius = 36;
          const circumference = 2 * Math.PI * radius;
          const offset = circumference - (value / 100) * circumference;

          return (
            <div key={statKey} className="text-center">
              <div className="relative inline-block">
                <svg
                  className="w-20 h-20"
                  viewBox="0 0 80 80"
                >
                  <circle
                    className="text-rule/30"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="none"
                    r={radius}
                    cx={40}
                    cy={40}
                  />
                  <circle
                    className="text-accent transition-all duration-1000 ease-out"
                    style={{
                      strokeDasharray: `${circumference} ${circumference}`,
                      strokeDashoffset: offset,
                      transform: "rotate(-90deg)",
                      transformOrigin: "40px 40px",
                    }}
                    strokeWidth="8"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    r={radius}
                    cx={40}
                    cy={40}
                  />
                  <text
                    x={40}
                    y={40}
                    className="font-display text-sm fill-ink"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ fontSize: "14px", fontWeight: "600" }}
                  >
                    {value}
                  </text>
                </svg>
              </div>
              <p className="mt-2 font-display text-xs uppercase tracking-[0.1em] text-accent">
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
