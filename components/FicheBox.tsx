import LinkedText, { type NameToSlugMap } from "./LinkedText";
import { renderWorkTags } from "./WorkTags";

interface FicheBoxProps {
  fiche: Record<string, string>;
  /** Table nom vers slug : si fournie, les valeurs de l'encart contiennent des liens cliquables. */
  nameToSlug?: NameToSlugMap;
  /** Slug de la fiche courante, pour exclure l'auto-lien. */
  selfSlug?: string;
}

export default function FicheBox({ fiche, nameToSlug, selfSlug }: FicheBoxProps) {
  const entries = Object.entries(fiche);
  if (entries.length === 0) return null;

  const withText = (value: string) =>
    nameToSlug ? <LinkedText text={value} nameToSlug={nameToSlug} selfSlug={selfSlug} /> : renderWorkTags(value);

  // Faits courts dans le tableau ; Personnalité et Liens deviennent des blocs de lecture.
  const faits = entries.filter(([label]) => label !== "Personnalité" && label !== "Liens");
  const personnalite = fiche["Personnalité"];
  const liens = fiche["Liens"];
  // La liste de liens est écrite en texte, séparée par « · ».
  const itemsLiens = liens ? liens.split(" · ").map((s) => s.trim()).filter(Boolean) : [];

  return (
    <div className="card rounded-sm p-5">
      {faits.length > 0 && (
        <dl>
          {faits.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-1 gap-1 border-b border-rule/10 py-2.5 last:border-0 sm:grid-cols-[minmax(0,10rem)_1fr] sm:gap-4"
            >
              <dt className="font-display text-sm uppercase tracking-[0.1em] text-accent">{label}</dt>
              <dd className="text-ink">{withText(value)}</dd>
            </div>
          ))}
        </dl>
      )}

      {personnalite && (
        <div className={faits.length > 0 ? "border-b border-rule/10 py-3" : ""}>
          <p className="mb-1 font-display text-sm uppercase tracking-[0.1em] text-accent">
            Personnalité
          </p>
          <p className="text-ink">{withText(personnalite)}</p>
        </div>
      )}

      {itemsLiens.length > 0 && (
        <div className="py-3">
          <p className="mb-2 font-display text-sm uppercase tracking-[0.1em] text-accent">Liens</p>
          <ul className="space-y-1.5">
            {itemsLiens.map((item, i) => (
              <li key={i} className="text-ink">
                {withText(item)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
