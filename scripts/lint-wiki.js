#!/usr/bin/env node
/**
 * lint-wiki.js : contrôle automatique du contenu du wiki (sans IA, sans dépendance).
 * LECTURE SEULE : ne modifie jamais un fichier.
 *
 * Usage (depuis la racine du dépôt) :
 *   node scripts/lint-wiki.js                  rapport complet en console
 *   node scripts/lint-wiki.js --rule noms      une seule règle (voir RULES plus bas)
 *   node scripts/lint-wiki.js --json rapport-avant.json   écrit aussi le rapport en JSON
 *   node scripts/lint-wiki.js --compare rapport-avant.json   compare les comptes avec un rapport précédent
 *   node scripts/lint-wiki.js --tout           détail ligne à ligne (y compris infos)
 *   CONTENT_DIR=/autre/dossier node scripts/lint-wiki.js   pointer vers une copie de test
 *
 * Code de sortie : 1 s'il reste au moins une erreur (utilisable en CI), 0 sinon.
 */
const fs = require("node:fs");
const path = require("node:path");

const ROOT = process.cwd();
const CONTENT_DIR = process.env.CONTENT_DIR || path.join(ROOT, "content");
const CODE_DIRS = ["app", "components", "lib"].map((d) => path.join(ROOT, d));

// ---------------------------------------------------------------------------
// CONFIGURATION (à ajuster avec toi : rien ici ne touche au fond de l'univers)
// ---------------------------------------------------------------------------

/** Anciens noms et termes interdits (checklist de la sauvegarde). Casse ignorée, mots entiers. */
const FORBIDDEN = [
  { id: "Aetheria", re: "Aether(?:iennes?|iens?|ia)", vers: "Eukosmia (adjectif : Eukosmien.ne)" },
  { id: "Aethergard", re: "Aethergard", vers: "Aléthia" },
  { id: "Kaelen", re: "Kaelen", vers: "Karn (directement, jamais « Skarn »)" },
  { id: "Laura", re: "Laura", vers: "Kara" },
  { id: "Valérius", re: "Val[eé]rius", vers: "Solon Tirel" },
  { id: "Archimage", re: "Archimages?", vers: "Conseiller(s) / Conseillère(s)" },
  { id: "Fabrica", re: "Fabrica", vers: "Talos" },
  { id: "Veridian", re: "Veridian", vers: "Amadrys" },
  { id: "Hydros", re: "Hydros", vers: "Hansemar" },
  { id: "Gaya", re: "Gaya", vers: "Emblaronne" },
  { id: "Orynx", re: "Orynx", vers: "Nishiki" },
  { id: "Sideria", re: "Sideria", vers: "supprimée (absorbée par Talos)" },
  { id: "Lior Maëlor", re: "Lior(?:\\s+Ma[eë]lor)?", vers: "décanonisé (supprimer)" },
  { id: "matière stellaire", re: "mati[eè]re\\s+(?:stellaire|cristalline)(?:\\s+pourpre)?", vers: "Anankrithe (pourpre ou noire selon le cas)" },
  { id: "cristal noir", re: "cristaux?\\s+noirs?", vers: "Anankrithe noire" },
  { id: "sept provinces", re: "sept\\s+(?:provinces|archimages)", vers: "six provinces + Kashimia / six Conseillers" },
  { id: "Skarn", re: "Skarn", vers: "Karn (jamais « Skarn » sur le wiki)" },
  { id: "familier", re: "familiers?|famili[eè]res?|famili[eè]rement", vers: "« lien »" },
  { id: "221 ans", re: "221\\s+ans", vers: "400 ans (scellement de Maeve)" },
  { id: "Parvis", re: "Parvis", vers: "incident décanonisé (retirer)" },
  { id: "duel d'exhibition", re: "duels?\\s+d['’]exhibition", vers: "décanonisé (retirer)" },
  { id: "Chimère", re: "Chim[eè]res?", vers: "surnom de Magnolia décanonisé (retirer)" },
  { id: "épée en métal inconnu", re: "[eé]p[eé]es?\\s+en\\s+m[eé]tal\\s+inconnu", vers: "décanonisée (retirer)" },
  { id: "lien d'âme bidirectionnel", re: "liens?\\s+d['’]âme\\s+bidirectionnels?(?:les)?", vers: "« lien »" },
  { id: "royaume des Astralins", re: "royaumes?\\s+des\\s+astralins", vers: "empire des Astralins" },
];

/**
 * Personnages à renommer par l'auteur lui-même : le lint ne les signale pas.
 * (Le dieu Nyxthar n'est pas concerné ; « Kael » le dragon n'est jamais un
 * faux positif de « Kaelen », les motifs ci-dessus portent sur des mots entiers.)
 */
const EXCLUS_DU_LINT = new Set(["nyx-dravik", "eldrin-veythas", "elara-veythar"]);

/** Fiches dont la sauvegarde ordonne la suppression ou la fusion (slugs actuels). */
const A_SUPPRIMER = {
  "lior-maelor": "décanonisé : supprimer la fiche",
  "valerius-sylvar": "fusion dans Solon Tirel (fiche valerius.json)",
  sideria: "Sideria supprimée (absorbée par Talos)",
  "archimage-de-sideria": "supprimer avec Sideria",
  "conseiller-dorynx": "à fusionner dans la fiche Caeris",
};
/** Fiches que la sauvegarde ordonne de créer. */
const A_CREER = ["kashimia", "eryss"];

/** Champs obligatoires des personnages (clés de `fiche`, sans accents ni casse). */
const CHAMPS_OBLIGATOIRES = [
  { id: "taille", alias: ["taille"] },
  { id: "âge", alias: ["age"] },
  { id: "fun fact", alias: ["fun fact", "funfact"] },
];

const CHAMPS_RACINE = ["slug", "categorie", "nom", "resume", "affinite", "paragraphes"];
// Deux formats valides : les 9 stats du nouveau système, ou les 6 anciennes.
const STATS_NOUVELLES = ["force", "vitesse", "agilite", "resistance", "endurance", "connaissances", "intelligence", "precision", "puissance"];
const STATS_ANCIENNES = ["force", "vitesse", "intelligence", "endurance", "puissance", "precision"];

/** Blocs de la version auteur, jamais écrits dans le dépôt public. */
const BLOCS_RESERVES = ["Savoir et secrets", "Données à reporter", "Statut de validation"];

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------
const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const mot = (src) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${src})(?![\\p{L}\\p{N}])`, "giu");

function chargerFiches() {
  const fiches = [];
  for (const cat of fs.readdirSync(CONTENT_DIR)) {
    const dir = path.join(CONTENT_DIR, cat);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".json")) continue;
      const rel = `${cat}/${f}`;
      try {
        fiches.push({ rel, dossier: cat, fichier: f, d: JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) });
      } catch (e) {
        fiches.push({ rel, dossier: cat, fichier: f, d: null, erreurJson: e.message });
      }
    }
  }
  return fiches;
}

/** Tous les textes lisibles d'une fiche, avec le nom du champ (pour localiser). */
function textes(d) {
  const out = [];
  const add = (champ, v) => typeof v === "string" && v && out.push([champ, v]);
  add("nom", d.nom);
  add("resume", d.resume);
  add("epigraphe", d.epigraphe);
  add("epoque", d.epoque);
  add("notesManquantes", d.notesManquantes);
  add("statsTitre", d.statsTitre);
  add("statsNote", d.statsNote);
  Object.entries(d.fiche || {}).forEach(([k, v]) => { add(`fiche.${k}`, k); add(`fiche.${k}`, v); });
  (d.paragraphes || []).forEach((p, i) => add(`paragraphes[${i}]`, p));
  (d.pouvoirs || []).forEach((p, i) => {
    Object.entries(p).forEach(([k, v]) => {
      if (k === "details" && Array.isArray(v)) {
        v.forEach((det, j) => {
          if (det && typeof det === "object") { add(`pouvoirs[${i}].details[${j}].label`, det.label); add(`pouvoirs[${i}].details[${j}].texte`, det.texte); }
        });
        return;
      }
      add(`pouvoirs[${i}].${k}`, v);
    });
  });
  return out;
}

// ---------------------------------------------------------------------------
// Règles : chacune renvoie une liste de {niveau, fiche, champ, message, terme?}
// ---------------------------------------------------------------------------
const RULES = {};

RULES.structure = (ctx) => {
  const r = [];
  for (const f of ctx.fiches) {
    if (!f.d) { r.push({ niveau: "erreur", fiche: f.rel, message: `JSON invalide : ${f.erreurJson}` }); continue; }
    for (const c of CHAMPS_RACINE) {
      if (f.d[c] === undefined || f.d[c] === "" || (Array.isArray(f.d[c]) && !f.d[c].length))
        r.push({ niveau: "erreur", fiche: f.rel, champ: c, message: `champ racine manquant ou vide : ${c}` });
    }
    if (f.d.categorie && f.d.categorie !== f.dossier)
      r.push({ niveau: "erreur", fiche: f.rel, champ: "categorie", message: `catégorie « ${f.d.categorie} » ≠ dossier « ${f.dossier} »` });
    if (f.d.slug && f.d.slug + ".json" !== f.fichier)
      r.push({ niveau: "erreur", fiche: f.rel, champ: "slug", message: `slug « ${f.d.slug} » ≠ nom de fichier` });
  }
  const vus = new Map();
  for (const f of ctx.valides) {
    if (vus.has(f.d.slug)) r.push({ niveau: "erreur", fiche: f.rel, champ: "slug", message: `slug en double avec ${vus.get(f.d.slug)}` });
    else vus.set(f.d.slug, f.rel);
  }
  return r;
};

RULES.noms = (ctx) => {
  const r = [];
  const regs = FORBIDDEN.map((x) => ({ ...x, rx: mot(x.re) }));
  const analyser = (fiche, champ, texte, aSupprimer) => {
    for (const x of regs) {
      x.rx.lastIndex = 0;
      const n = (texte.match(x.rx) || []).length;
      if (n) r.push({ niveau: aSupprimer ? "info" : "erreur", fiche, champ, terme: x.id, occurrences: n,
        message: `ancien nom « ${x.id} » ×${n} → ${x.vers}${aSupprimer ? " (fiche à supprimer/fusionner)" : ""}` });
    }
  };
  for (const f of ctx.valides) {
    if (EXCLUS_DU_LINT.has(f.d.slug)) continue; // renommages réservés à l'auteur
    const sup = Boolean(A_SUPPRIMER[f.d.slug]);
    for (const [champ, t] of textes(f.d)) analyser(f.rel, champ, t, sup);
    analyser(f.rel, "slug", f.d.slug, sup);
    (f.d.liens || []).forEach((l, i) => analyser(f.rel, `liens[${i}]`, l, sup));
    // « royaume » appliqué à Kallista : le canon dit « empire des Astralins »
    if (/kallista/.test(f.d.slug)) {
      const corps = textes(f.d).map(([, t]) => t).join("\n");
      const n = (corps.match(/royaumes?\b/gi) || []).length;
      if (n) r.push({ niveau: "erreur", fiche: f.rel, champ: "texte", terme: "royaume", occurrences: n,
        message: `« royaume » ×${n} dans la fiche de Kallista → « empire des Astralins »` });
    }
  }
  // Code du site (titre, textes en dur) : signalé à part
  for (const dir of CODE_DIRS) {
    if (!fs.existsSync(dir)) continue;
    const parcourir = (p) => {
      for (const e of fs.readdirSync(p, { withFileTypes: true })) {
        const q = path.join(p, e.name);
        if (e.isDirectory()) parcourir(q);
        else if (/\.(tsx?|css)$/.test(e.name)) analyser(`code:${path.relative(ROOT, q)}`, "source", fs.readFileSync(q, "utf8"), false);
      }
    };
    parcourir(dir);
  }
  return r;
};

RULES.champs = (ctx) => {
  const r = [];
  for (const f of ctx.valides.filter((x) => x.d.categorie === "personnages" && !A_SUPPRIMER[x.d.slug])) {
    const cles = Object.keys(f.d.fiche || {}).map(norm);
    for (const c of CHAMPS_OBLIGATOIRES) {
      if (!c.alias.some((a) => cles.includes(a)))
        r.push({ niveau: "erreur", fiche: f.rel, champ: `fiche.${c.id}`, terme: c.id, message: `champ obligatoire manquant : ${c.id}` });
    }
  }
  return r;
};

RULES.tirets = (ctx) => {
  const r = [];
  for (const f of ctx.valides) {
    for (const [champ, t] of textes(f.d)) {
      const n = (t.match(/—/g) || []).length;
      if (n) r.push({ niveau: "erreur", fiche: f.rel, champ, occurrences: n, message: `tiret cadratin ×${n}` });
    }
  }
  return r;
};

/** Mention « ex- » dans les fiches publiées : interdite. */
RULES.ex = (ctx) => {
  const r = [];
  for (const f of ctx.valides) {
    for (const [champ, t] of textes(f.d)) {
      const m = t.match(/\bex-[A-Za-zÀ-ÿ]+/gi) || [];
      if (m.length) r.push({ niveau: "erreur", fiche: f.rel, champ, occurrences: m.length, message: `mention « ex- » ×${m.length} : ${[...new Set(m)].join(", ")}` });
    }
  }
  return r;
};

/** Élisions : « de » devant voyelle (ou Y vocalique) → « d' » ; « d' » devant h aspiré → « de ». */
const ELISIONS = [
  { re: "\\bde (Yvain|Aelion|Ithariel|Aléthia|Amadrys|Emblaronne|Élysia|Eukosmia|Anankrithe|Astralithe|Académie|Orynx)", vers: "d'$1" },
  { re: "\\bd'(Hansemar)", vers: "de $1" },
];
RULES.elisions = (ctx) => {
  const r = [];
  for (const f of ctx.valides) {
    for (const [champ, t] of textes(f.d)) {
      for (const e of ELISIONS) {
        const m = t.match(new RegExp(e.re, "gi")) || [];
        if (!m.length) continue;
        const correction = m[0].replace(new RegExp(e.re, "i"), e.vers);
        r.push({ niveau: "erreur", fiche: f.rel, champ, occurrences: m.length, message: `élision : « ${m[0]} » → « ${correction} » ×${m.length}` });
      }
    }
  }
  return r;
};

/** Anciens noms hors contenu : scripts/, package*.json et .specify/*.json. */
const HORS_CONTENU_DIRS = ["scripts", ".specify"];
const HORS_CONTENU_FICHIERS = ["package.json", "package-lock.json"];
const HORS_CONTENU_EXCLUS = new Set(["lint-wiki.js"]); // liste les anciens noms volontairement
const HORS_CONTENU_TERMES = ["Aetheria", "aetheria", "Aethergard", "Kaelen", "Valerius", "Archimage", "Fabrica", "Veridian", "Orynx", "Sideria"];
RULES.horscontenu = () => {
  const r = [];
  const analyser = (rel, t) => {
    for (const terme of HORS_CONTENU_TERMES) {
      const n = (t.match(mot(terme)) || []).length;
      if (n) r.push({ niveau: "erreur", fiche: rel, champ: "source", terme, occurrences: n, message: `ancien nom « ${terme} » ×${n} hors content/` });
    }
  };
  for (const dir of HORS_CONTENU_DIRS) {
    const p = path.join(ROOT, dir);
    if (!fs.existsSync(p)) continue;
    const parcourir = (q) => {
      for (const e of fs.readdirSync(q, { withFileTypes: true })) {
        const f = path.join(q, e.name);
        if (e.isDirectory()) parcourir(f);
        else if (/\.(js|json|md)$/.test(e.name) && !HORS_CONTENU_EXCLUS.has(e.name)) analyser(path.relative(ROOT, f), fs.readFileSync(f, "utf8"));
      }
    };
    parcourir(p);
  }
  for (const f of HORS_CONTENU_FICHIERS) {
    const p = path.join(ROOT, f);
    if (fs.existsSync(p)) analyser(f, fs.readFileSync(p, "utf8"));
  }
  return r;
};

RULES.liens = (ctx) => {
  const r = [];
  for (const f of ctx.valides) {
    for (const l of f.d.liens || []) {
      if (!ctx.slugs.has(l)) r.push({ niveau: "erreur", fiche: f.rel, champ: "liens", terme: l, message: `lien cassé → « ${l} » (aucune fiche)` });
      if (l === f.d.slug) r.push({ niveau: "avertissement", fiche: f.rel, champ: "liens", message: "la fiche se cite elle-même" });
    }
    const vus = new Set();
    for (const l of f.d.liens || []) {
      if (vus.has(l)) r.push({ niveau: "avertissement", fiche: f.rel, champ: "liens", terme: l, message: `lien en double → « ${l} »` });
      vus.add(l);
    }
  }
  return r;
};

/** Citations du nom d'une fiche dans le texte des autres (comme le fait LinkedText sur le site). */
function mentions(ctx) {
  const m = new Map(ctx.valides.map((f) => [f.d.slug, new Set()]));
  const noms = ctx.valides.filter((f) => f.d.nom && f.d.nom.length > 2).map((f) => ({ slug: f.d.slug, rx: mot(f.d.nom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }));
  for (const f of ctx.valides) {
    const corps = textes(f.d).filter(([c]) => c !== "nom").map(([, t]) => t).join("\n");
    for (const n of noms) { n.rx.lastIndex = 0; if (n.slug !== f.d.slug && n.rx.test(corps)) m.get(n.slug).add(f.d.slug); }
  }
  return m;
}

RULES.orphelines = (ctx) => {
  const r = [];
  const entrants = new Map(ctx.valides.map((f) => [f.d.slug, new Set()]));
  for (const f of ctx.valides) for (const l of f.d.liens || []) if (entrants.has(l) && l !== f.d.slug) entrants.get(l).add(f.d.slug);
  const cites = mentions(ctx);
  for (const f of ctx.valides) {
    const s = f.d.slug;
    if (!entrants.get(s).size && !cites.get(s).size)
      r.push({ niveau: "erreur", fiche: f.rel, message: "page orpheline : aucun lien explicite ni citation du nom dans une autre fiche" });
    else if (!entrants.get(s).size)
      r.push({ niveau: "avertissement", fiche: f.rel, message: `aucun lien explicite entrant (atteinte seulement par citation du nom, ${cites.get(s).size} fiche(s))` });
  }
  return r;
};

// Règle canon : les liens entre fiches sont toujours à double sens.
RULES.sensunique = (ctx) => {
  const r = [];
  const lien = new Map(ctx.valides.map((f) => [f.d.slug, new Set(f.d.liens || [])]));
  for (const f of ctx.valides) {
    for (const l of f.d.liens || []) {
      if (lien.has(l) && l !== f.d.slug && !lien.get(l).has(f.d.slug))
        r.push({ niveau: "erreur", fiche: f.rel, champ: "liens", terme: l, message: `lien à sens unique : ${f.d.slug} → ${l} (pas de retour)` });
    }
  }
  return r;
};

RULES.stats = (ctx) => {
  const r = [];
  for (const f of ctx.valides.filter((x) => x.d.categorie === "personnages" && !A_SUPPRIMER[x.d.slug])) {
    const s = f.d.stats;
    if (!s) { r.push({ niveau: "avertissement", fiche: f.rel, champ: "stats", message: "pas de bloc stats" }); continue; }
    if ("controle" in s) r.push({ niveau: "erreur", fiche: f.rel, champ: "stats.controle", message: "stat « controle » restante (le contrôle est propre à chaque pouvoir)" });
    // Format attendu : soit les 9 nouvelles stats, soit les 6 anciennes, jamais un mélange.
    // Discriminant : la présence d'une des trois clés propres au nouveau format.
    const discriminant = ["agilite", "resistance", "connaissances"].some((c) => c in s);
    const format = discriminant ? STATS_NOUVELLES : STATS_ANCIENNES;
    for (const c of format) if (!(c in s)) r.push({ niveau: "erreur", fiche: f.rel, champ: `stats.${c}`, message: `stat manquante : ${c}` });
    const inconnues = Object.keys(s).filter((c) => !STATS_NOUVELLES.includes(c));
    for (const c of inconnues) r.push({ niveau: "erreur", fiche: f.rel, champ: `stats.${c}`, message: `stat inconnue : ${c}` });
    const vals = Object.values(s);
    if (vals.length && vals.every((v) => v === 50)) r.push({ niveau: "avertissement", fiche: f.rel, champ: "stats", message: "stats placeholders (toutes à 50)" });
  }
  return r;
};

/** Blocs réservés à la version auteur : aucune occurrence dans le dépôt (hors fichiers gitignorés). */
RULES.blocsreserves = (ctx) => {
  const r = [];
  const IGNORES = ["node_modules", ".next", ".git", "out", "build", "lint-wiki.js"]; // lint-wiki.js liste les termes par nature
  const MOTIFS_GITIGNORE = [/^sauvegarde-.*\.md$/, /^fiches-5-personnages-.*\.md$/];
  const parcourir = (p) => {
    for (const e of fs.readdirSync(p, { withFileTypes: true })) {
      if (e.name.startsWith(".") && e.name !== ".specify") continue;
      if (IGNORES.includes(e.name)) continue;
      const q = path.join(p, e.name);
      if (e.isDirectory()) { parcourir(q); continue; }
      if (!/\.(json|md|tsx?|js|css|mjs)$/.test(e.name)) continue;
      const rel = path.relative(ROOT, q);
      if (MOTIFS_GITIGNORE.some((m) => m.test(e.name))) continue;
      const t = fs.readFileSync(q, "utf8");
      for (const bloc of BLOCS_RESERVES) {
        const n = (t.match(new RegExp(bloc, "gi")) || []).length;
        if (n) r.push({ niveau: "erreur", fiche: rel, champ: "source", terme: bloc, occurrences: n,
          message: `bloc réservé à la version auteur « ${bloc} » ×${n} dans le dépôt public` });
      }
    }
  };
  parcourir(ROOT);
  return r;
};

RULES.migration = (ctx) => {
  const r = [];
  const entrants = new Map();
  for (const f of ctx.valides) for (const l of f.d.liens || []) { if (!entrants.has(l)) entrants.set(l, []); entrants.get(l).push(f.d.slug); }
  for (const [slug, raison] of Object.entries(A_SUPPRIMER)) {
    const f = ctx.valides.find((x) => x.d.slug === slug);
    if (!f) { r.push({ niveau: "info", fiche: slug, message: `déjà absente (${raison})` }); continue; }
    const par = entrants.get(slug) || [];
    r.push({ niveau: "avertissement", fiche: f.rel, message: `${raison} : ${par.length} fiche(s) la citent dans leurs liens${par.length ? " → " + par.join(", ") : ""}` });
  }
  for (const slug of A_CREER) if (!ctx.slugs.has(slug)) r.push({ niveau: "avertissement", fiche: slug, message: "fiche à créer (absente du wiki)" });
  const dup = ctx.valides.filter((f) => /^val[eé]rius/.test(f.d.slug));
  if (dup.length > 1) r.push({ niveau: "avertissement", fiche: dup.map((f) => f.rel).join(" + "), message: "plusieurs fiches Valérius : valerius.json devient Solon Tirel, valerius-sylvar.json est supprimée (fusion)" });
  return r;
};

/** Compte les « [à définir] » restants (niveau info : suivi, pas une erreur). */
RULES.adefinir = (ctx) => {
  const r = [];
  for (const f of ctx.valides) {
    const corps = textes(f.d).map(([c, t]) => t).join("\n");
    const n = (corps.match(/\[?\s*à définir\s*\]?/gi) || []).length;
    if (n) r.push({ niveau: "info", fiche: f.rel, occurrences: n, message: `« [à définir] » ×${n} restant(s)` });
  }
  return r;
};

// ---------------------------------------------------------------------------
// Exécution
// ---------------------------------------------------------------------------
function main() {
  const args = process.argv.slice(2);
  const val = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : null);
  const seule = val("--rule");
  const jsonOut = val("--json");
  const comparer = val("--compare");

  if (!fs.existsSync(CONTENT_DIR)) { console.error(`Dossier introuvable : ${CONTENT_DIR}`); process.exit(2); }
  const fiches = chargerFiches();
  const valides = fiches.filter((f) => f.d);
  const ctx = { fiches, valides, slugs: new Set(valides.map((f) => f.d.slug)) };

  if (seule && !RULES[seule]) { console.error(`Règle inconnue : ${seule}. Choix : ${Object.keys(RULES).join(", ")}`); process.exit(2); }
  const noms = seule ? [seule] : Object.keys(RULES);

  const rapport = { date: new Date().toISOString(), fiches: fiches.length, regles: {}, termes: {} };
  let erreurs = 0;
  console.log(`\nLint du wiki : ${fiches.length} fiches dans ${CONTENT_DIR}\n`);

  for (const nom of noms) {
    const res = RULES[nom](ctx);
    const e = res.filter((x) => x.niveau === "erreur").length;
    const a = res.filter((x) => x.niveau === "avertissement").length;
    const i = res.filter((x) => x.niveau === "info").length;
    erreurs += e;
    rapport.regles[nom] = { erreurs: e, avertissements: a, infos: i, details: res };
    console.log(`== ${nom} : ${e} erreur(s), ${a} avertissement(s), ${i} info(s)`);
    if (nom === "noms") {
      for (const x of res) {
        if (x.niveau === "info" && !args.includes("--tout")) continue;
        const cle = x.fiche.startsWith("code:") ? `${x.terme} [code du site]` : x.terme;
        rapport.termes[cle] = rapport.termes[cle] || { occurrences: 0, fiches: new Set() };
        rapport.termes[cle].occurrences += x.occurrences;
        rapport.termes[cle].fiches.add(x.fiche);
      }
      // Résumé par terme : contenu (fiches) d'abord, code du site ensuite (détail : --tout ou JSON)
      const tri = (a, b) => (a[0].includes("[code") - b[0].includes("[code")) || b[1].occurrences - a[1].occurrences;
      for (const [t, v] of Object.entries(rapport.termes).sort(tri))
        console.log(`   ${t.padEnd(30)} ${String(v.occurrences).padStart(4)} occurrence(s) dans ${v.fiches.size} fichier(s)`);
      if (!args.includes("--tout")) console.log("   (détail ligne à ligne : --tout ; occurrences dans les fiches à supprimer comptées à part)");
    }
    if (nom !== "noms" || args.includes("--tout")) {
      for (const x of res) {
        if (x.niveau === "info" && !args.includes("--tout")) continue;
        console.log(`   [${x.niveau}] ${x.fiche}${x.champ ? " :: " + x.champ : ""} : ${x.message}`);
      }
    }
    console.log("");
  }
  for (const v of Object.values(rapport.termes)) v.fiches = [...v.fiches];

  if (jsonOut) { fs.writeFileSync(jsonOut, JSON.stringify(rapport, null, 2)); console.log(`Rapport écrit : ${jsonOut}`); }

  if (comparer) {
    const avant = JSON.parse(fs.readFileSync(comparer, "utf8"));
    console.log(`\n== Comparaison avec ${comparer} (${avant.date})`);
    for (const nom of noms) {
      const b = avant.regles[nom], a = rapport.regles[nom];
      if (b) console.log(`   ${nom.padEnd(12)} erreurs ${b.erreurs} → ${a.erreurs} ; avertissements ${b.avertissements} → ${a.avertissements}`);
    }
    const tous = new Set([...Object.keys(avant.termes || {}), ...Object.keys(rapport.termes)]);
    for (const t of tous) console.log(`   ${t.padEnd(30)} ${(avant.termes?.[t]?.occurrences ?? 0)} → ${(rapport.termes[t]?.occurrences ?? 0)} occurrence(s)`);
  }

  console.log(`\nBilan : ${erreurs} erreur(s).`);
  process.exit(erreurs ? 1 : 0);
}

main();
