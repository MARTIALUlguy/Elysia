/**
 * Motif « un rayon qui se sépare en deux » : un rayon incident or
 * se divise en deux rayons (or et violet) après le point de réfraction.
 */
export default function RefractionGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
    >
      {/* Rayon incident */}
      <line x1="2" y1="12" x2="19" y2="12" stroke="rgb(212 165 60)" strokeWidth="2" />
      {/* Rayon réfracté or, vers le haut */}
      <line x1="21" y1="12" x2="45" y2="4" stroke="rgb(212 165 60)" strokeWidth="2" />
      {/* Rayon réfracté violet, vers le bas */}
      <line x1="21" y1="12" x2="45" y2="20" stroke="rgb(155 77 255)" strokeWidth="2" />
      {/* Point de réfraction */}
      <circle cx="20" cy="12" r="1.8" fill="rgb(212 165 60)" />
    </svg>
  );
}
