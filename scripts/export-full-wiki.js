import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// 📌 Ordre des catégories pour le sommaire
const CATEGORY_ORDER = [
  'pantheon',
  'chronologie',
  'personnages',
  'lieux',
  'institutions',
  'glossaire'
];

// 📌 Noms des catégories pour l'affichage
const CATEGORY_NAMES = {
  pantheon: '🏛️ Panthéon',
  chronologie: '📅 Chronologie',
  personnages: '👥 Personnages',
  lieux: '🌍 Lieux',
  institutions: '🏛️ Institutions',
  glossaire: '📖 Glossaire'
};

// 📌 Formate un slug pour l'affichage (remplace les tirets par des espaces)
function formatSlug(slug) {
  return slug.replace(/-/g, ' ');
}

/**
 * Génère le contenu Markdown pour une fiche
 */
function generateEntryMarkdown(entry, category) {
  const {
    slug,
    nom,
    resume,
    affinite,
    fiche,
    paragraphes = [],
    liens = [],
    notesManquantes,
    epoque,
    ordre
  } = entry;

  let md = `### ${nom}\n`;
  md += `*Résumé : ${resume}*\n\n`;

  // Affinité
  md += `**🎨 Affinité** : ${affinite}\n\n`;

  // Champs spécifiques à la chronologie
  if (category === 'chronologie') {
    if (epoque) md += `**⏳ Époque** : ${epoque}\n\n`;
    if (ordre !== undefined) md += `**📌 Ordre** : ${ordre}\n\n`;
  }

  // Fiche technique (tableau)
  if (fiche && Object.keys(fiche).length > 0) {
    md += `**📋 Fiche Technique**\n\n| Clé | Valeur |\n|-----|--------|\n`;
    for (const [key, value] of Object.entries(fiche)) {
      md += `| **${key}** | ${value} |\n`;
    }
    md += '\n';
  }

  // Contenu (paragraphes)
  md += `**📄 Contenu**\n\n`;
  paragraphes.forEach(p => {
    md += `${p}\n\n`;
  });

  // Liens
  if (liens && liens.length > 0) {
    md += `**🔗 Liens**\n\n`;
    liens.forEach(link => {
      const linkName = formatSlug(link);
      md += `- [[${linkName}](#${link})]\n`;
    });
    md += '\n';
  }

  // Notes manquantes
  if (notesManquantes) {
    md += `**⚠️ Notes manquantes**\n\n${notesManquantes}\n\n`;
  }

  return md;
}

/**
 * Compte le nombre total d'entrées
 */
function countAllEntries() {
  const contentDir = join(process.cwd(), 'content');
  const categories = readdirSync(contentDir);
  let count = 0;

  for (const category of categories) {
    const categoryPath = join(contentDir, category);
    if (!existsSync(categoryPath)) continue;
    const files = readdirSync(categoryPath).filter(f => f.endsWith('.json'));
    count += files.length;
  }
  return count;
}

/**
 * Génère le wiki complet en Markdown
 */
function exportFullWiki() {
  const contentDir = join(process.cwd(), 'content');
  const exportDir = process.cwd();
  const categories = readdirSync(contentDir).filter(cat => CATEGORY_ORDER.includes(cat));
  let totalEntries = 0;
  let mdContent = `# 🌍 DOUBLE-RÉFRACTION – WIKI COMPLET\n`;
  mdContent += `*Dernière mise à jour : ${new Date().toLocaleDateString('fr-FR')} – ${countAllEntries()} fiches*\n\n`;
  mdContent += `---\n\n`;

  // TABLE DES MATIÈRES
  mdContent += `## 📚 TABLE DES MATIÈRES\n`;
  CATEGORY_ORDER.forEach(cat => {
    if (categories.includes(cat)) {
      const catName = CATEGORY_NAMES[cat] || cat;
      mdContent += `- [${catName}](#${cat})\n`;
    }
  });
  mdContent += `\n---\n\n`;

  // Pour chaque catégorie
  for (const category of CATEGORY_ORDER) {
    if (!categories.includes(category)) continue;

    const catName = CATEGORY_NAMES[category] || category;
    const categoryPath = join(contentDir, category);
    const files = readdirSync(categoryPath)
      .filter(f => f.endsWith('.json'))
      .sort((a, b) => {
        // Tri spécial pour la chronologie (par ordre)
        if (category === 'chronologie') {
          const getOrder = (file) => {
            try {
              const filePath = join(categoryPath, file);
              const raw = readFileSync(filePath, 'utf-8');
              const entry = JSON.parse(raw);
              return entry.ordre || 999;
            } catch {
              return 999;
            }
          };
          return getOrder(a) - getOrder(b);
        }
        // Tri alphabétique pour les autres catégories
        return a.localeCompare(b, 'fr');
      });

    // En-tête de catégorie
    mdContent += `## ${catName}\n\n`;
    mdContent += `---\n\n`;

    // Pour chaque fiche de la catégorie
    for (const file of files) {
      try {
        const filePath = join(categoryPath, file);
        const raw = readFileSync(filePath, 'utf-8');
        const entry = JSON.parse(raw);
        mdContent += generateEntryMarkdown(entry, category);
        totalEntries++;
      } catch (err) {
        console.error(`⚠️ Erreur dans ${join(category, file)}: ${err.message}`);
      }
    }
    mdContent += `\n---\n\n`;
  }

  // Écrit le fichier de sortie
  const outputPath = join(exportDir, 'DOUBLE_REFRACTION_WIKI_COMPLET.md');
  writeFileSync(outputPath, mdContent, 'utf-8');

  console.log(`✅ Wiki complet généré : ${outputPath}`);
  console.log(`   → ${totalEntries} fiches incluses.`);
}

// Exécute le script
exportFullWiki();