import type { ReactNode } from "react";

/**
 * Mentions de travail : [PROPOSÉ], [EN DÉBAT], [à définir], [DÉCANONISÉ]
 * sont transformées en badges discrets. La variable NEXT_PUBLIC_MASK_WORK_TAGS=1
 * (fixée à la construction) les masque, pour un futur mode lecteur.
 */
const MASK_WORK_TAGS = process.env.NEXT_PUBLIC_MASK_WORK_TAGS === "1";

const TAG_REGEX = /\[(PROPOSÉ|EN DÉBAT|à définir|DÉCANONISÉ)\]/giu;

const STYLES: Record<string, string> = {
  "proposé": "border-amber-600/40 text-amber-700 dark:text-amber-400",
  "en débat": "border-sky-600/40 text-sky-700 dark:text-sky-400",
  "à définir": "border-rule/30 text-ink-muted",
  "décanonisé": "border-red-700/40 text-red-700 dark:text-red-400",
};

function Badge({ label }: { label: string }) {
  return (
    <span
      className={`mx-0.5 inline-block whitespace-nowrap rounded-sm border px-1.5 py-px align-middle text-[11px] font-medium uppercase tracking-[0.08em] ${STYLES[label.toLowerCase()] ?? "border-rule/30 text-ink-muted"}`}
    >
      {label}
    </span>
  );
}

/** Découpe un texte en segments, les mentions de travail remplacées par des badges. */
export function renderWorkTags(text: string): ReactNode[] {
  if (!text) return [];
  if (MASK_WORK_TAGS) {
    return [text.replace(TAG_REGEX, "").replace(/\s{2,}/g, " ").trim()];
  }

  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  TAG_REGEX.lastIndex = 0;
  while ((match = TAG_REGEX.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(<Badge key={`tag-${match.index}`} label={match[1]} />);
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
