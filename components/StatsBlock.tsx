"use client";

import { Stats } from "@/lib/types";

// Moyenne d'un humain normal, repère affiché sur chaque donut et sur le radar
export const HUMAN_AVERAGE = 30;

interface StatsBlockProps {
  stats: Stats | null;
}

// Génère la couleur de la jauge en fonction de la valeur (0-100)
// Opacité de 0.2 à 1.0 selon la valeur
const getStatColor = (value: number) => {
  const opacity = 0.2 + (value / 100) * 0.8;
  return `rgb(var(--accent) / ${opacity})`;
};

// Noms des stats pour affichage
const STAT_LABELS: Record<keyof Stats, string> = {
  force: "Force",
  vitesse: "Vitesse",
  agilite: "Agilité",
  resistance: "Résistance",
  endurance: "Endurance",
  connaissances: "Connaissances",
  intelligence: "Intelligence",
  precision: "Précision",
  puissance: "Puissance",
};

// Ordre canonique des stats ; seules celles présentes dans l'objet sont affichées.
const STAT_ORDER: (keyof Stats)[] = [
  "force",
  "vitesse",
  "agilite",
  "resistance",
  "endurance",
  "connaissances",
  "intelligence",
  "precision",
  "puissance",
];

export default function StatsBlock({ stats }: StatsBlockProps) {
  if (!stats) {
    return (
      <div className="text-center py-4">
        <p className="text-sm text-ink-muted">Statistiques à définir</p>
      </div>
    );
  }

  // Seules les stats présentes dans l'objet sont affichées (9 pour les fiches validées, 6 sinon).
  const ordre = STAT_ORDER.filter((k) => typeof stats[k] === "number");

  // Normaliser les valeurs à 0-1 pour le SVG (échelle 0-100)
  const getStrokeOffset = (value: number) => {
    const normalized = value / 100; // Convertir 0-100 à 0-1
    const circumference = 2 * Math.PI * 40;
    return circumference - normalized * circumference;
  };

  // Coordonnées pour le radar chart (un axe par stat présente)
  const radarPoints = ordre.map((statKey, index) => {
    const value = stats[statKey] ?? 0;
    const normalized = value / 100; // 0-1
    const angle = (index * 2 * Math.PI) / ordre.length - Math.PI / 2; // -90° offset pour commencer en haut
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

  // Points du repère « humain normal » sur chaque axe du radar (rayon = 30)
  const humanPoints = ordre.map((_, index) => {
    const angle = (index * 2 * Math.PI) / ordre.length - Math.PI / 2;
    return {
      x: 150 + 100 * (HUMAN_AVERAGE / 100) * Math.cos(angle),
      y: 150 + 100 * (HUMAN_AVERAGE / 100) * Math.sin(angle),
    };
  });

  return (
    <div className="space-y-8">
      {/* Donuts SVG */}
      <div className="grid grid-cols-3 gap-4">
        {ordre.map((statKey) => {
          const value = stats[statKey] ?? 0;
          const label = STAT_LABELS[statKey];
          const color = getStatColor(value);
          const circumference = 2 * Math.PI * 40;
          const offset = getStrokeOffset(value);
          // Position du repère « humain normal » sur le cercle (0 en haut, sens horaire)
          const refAngle = (HUMAN_AVERAGE / 100) * 2 * Math.PI - Math.PI / 2;
          const refX = 44 + 40 * Math.cos(refAngle);
          const refY = 44 + 40 * Math.sin(refAngle);

          return (
            <div
              key={statKey}
              className="text-center"
              role="img"
              aria-label={`${label} ${value} sur 100, humain normal ${HUMAN_AVERAGE}`}
            >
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
                  {/* Repère « humain normal » (30) */}
                  <circle cx={refX} cy={refY} r={2} fill="rgb(var(--stat-ref))" />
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

      {/* Légende du repère « humain normal » */}
      <p className="flex items-center justify-center gap-2 text-xs text-ink-muted">
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: "rgb(var(--stat-ref))" }}
        />
        {HUMAN_AVERAGE} = humain normal
      </p>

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
            {ordre.map((statKey, index) => {
              const angle = (index * 2 * Math.PI) / ordre.length - Math.PI / 2;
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

            {/* Repère « humain normal » : anneau pointillé à 30 sur chaque axe */}
            <polygon
              points={humanPoints.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke="rgb(var(--stat-ref) / 0.8)"
              strokeWidth="1.5"
              strokeDasharray="3 5"
            />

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
              const value = stats[ordre[index]] ?? 0;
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
