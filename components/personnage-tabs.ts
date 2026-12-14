/** Identifiants d'onglets ASCII (aucun accent dans l'adresse). */
export type TabId = "histoire" | "stats" | "pouvoirs";

export const TAB_IDS: TabId[] = ["histoire", "stats", "pouvoirs"];

export function isTabId(v: string | null): v is TabId {
  return v !== null && (TAB_IDS as string[]).includes(v);
}
