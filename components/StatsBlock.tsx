"use client";

import { Stats } from "@/lib/types";

interface StatsBlockProps {
  stats: Stats | null;
}

// Couleurs des jauges : opacity croissante selon la valeur (1-10)
const STAT_COLORS = [
  "rgb(var(--accent) / 0.2)",
  "rgb(var(--accent) / 0.3)",
  "rgb(var(--accent) / 0.4)",
  "rgb(var(--accent) / 0.5)",
  "rgb(var(--accent) / 0.6)",
  "rgb(var(--accent) / 0.7)",
  "rgb(var(--accent) / 0.8)",
  "rgb(var(--accent) / 0.9)",
  "rgb(var(--accent))",
  "rgb(var(--accent))",
];

// Noms des stats pour affichage
const STAT_LABELS: Record<keyof Stats, string> = {
  force: "Force",
  vitesse: "Vitesse",
  intelligence: "Intelligence",
  endurance: "Endurance",
  puissance: "Puissance",
  controle: "Contrôle",
};

// Ordre d'affichage des donuts
const STAT_ORDER: (keyof Stats)[] = ["force", "vitesse", "intelligence", "endurance", "puissance", "controle"];

export default function StatsBlock({ stats }: StatsBlockProps) {
  if (!stats) {
    return (
      <div className="text-center py-4">
        <p className="text-sm text-ink-muted">Statistiques à définir</p>
      </div>
    );
  }

  // Normaliser les valeurs à 0-1 pour le SVG
  const getStrokeOffset = (value: number) => {
    const normalized = (value - 1) / 9; // Convertir 1-10 à 0-1
    const circumference = 2 * Math.PI * 40;
    return circumference - normalized * circumference;
  };

  // Coordonnées pour le radar chart (6 axes)
  const radarPoints = STAT_ORDER.map((statKey, index) => {
    const value = stats[statKey];
    const normalized = (value - 1) / 9; // 0-1
    const angle = (index * Math.PI) / 3 - Math.PI / 2; // -90° offset pour commencer en haut
    const radius = 100 * normalized;
    return {
      x: 150 + radius * Math.cos(angle),
      y: 150 + radius * Math.sin(angle),
    };
  });

  // Points pour la grille du radar (échelles)
  const gridPoints = Array.from({ length: 6 }, (_, i) => {
    const radius = 100 * (i / 5);
    const points: { x: number; y: number }[] = [];
    for (let j = 0; j < 6; j++) {
      const angle = (j * Math.PI) / 3 - Math.PI / 2;
      points.push({
        x: 150 + radius * Math.cos(angle),
        y: 150 + radius * Math.sin(angle),
      });
    }
    return points;
  });

  return (
    <div className="space-y-8">
      {/* Donuts SVG */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {STAT_ORDER.map((statKey) => {
          const value = stats[statKey];
          const label = STAT_LABELS[statKey];
          const color = STAT_COLORS[Math.max(0, Math.min(9, value - 1))];
          const circumference = 2 * Math.PI * 40;
          const offset = getStrokeOffset(value);

          return (
            <div key={statKey} className="text-center">
              <div className="relative w-20 h-20 mx-auto">
                <svg className="w-20 h-20" viewBox="0 0 88 88">
                  {/* Cercle de fond */}
                  <circle
                    className="text-rule/20"
                    cx={44}
                    cy={44}
                    r={40}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                  />
                  {/* Cercle de progression */}
                  <circle
                    cx={44}
                    cy={44}
                    r={40}
                    fill="none"
                    stroke={color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    transform="rotate(-90 44 44)"
                    style={{ transition: "stroke-dashoffset 0.5s ease-out" }}
                  />
                  {/* Valeur au centre */}
                  <text
                    x={44}
                    y={44}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="font-display text-sm fill-ink"
                    style={{ fontWeight: "600" }}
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

      {/* Radar Chart SVG */}
      <div className="card rounded-sm p-6">
        <h3 className="mb-4 font-display text-sm uppercase tracking-[0.14em] text-accent">
          Profil global
        </h3>
        <div className="relative w-full max-w-md mx-auto h-80">
          <svg className="w-full h-full" viewBox="0 0 300 300">
            {/* Grille du radar */}
            {gridPoints.map((points, i) => (
              <polygon
                key={`grid-${i}`}
                points={points.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke="rgb(var(--rule) / 0.15)"
                strokeWidth={i === 0 ? "1" : "0.5"}
              />
            ))}

            {/* Axes */}
            {STAT_ORDER.map((statKey, index) => {
              const angle = (index * Math.PI) / 3 - Math.PI / 2;
              const label = STAT_LABELS[statKey];
              return (
                <g key={`axis-${statKey}`}>
                  {/* Ligne de l'axe */}
                  <line
                    x1={150}
                    y1={150}
                    x2={150 + 100 * Math.cos(angle)}
                    y2={150 + 100 * Math.sin(angle)}
                    stroke="rgb(var(--rule) / 0.2)"
                    strokeWidth="1"
                  />
                  {/* Label de l'axe */}
                  <text
                    x={150 + 110 * Math.cos(angle)}
                    y={150 + 110 * Math.sin(angle)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-xs fill-ink-muted"
                    style={{ fontSize: "10px" }}
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Polygone du profil */}
            <polygon
              points={radarPoints.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="rgb(var(--accent) / 0.1)"
              stroke="rgb(var(--accent))"
              strokeWidth="2"
              style={{ transition: "all 0.5s ease-out" }}
            />

            {/* Points du polygone */}
            {radarPoints.map((point, index) => {
              const value = stats[STAT_ORDER[index]];
              return (
                <circle
                  key={`point-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="rgb(var(--accent))"
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
