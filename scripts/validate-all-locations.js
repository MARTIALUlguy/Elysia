import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// 📌 Règles de localisation
const LOCALIZATION_RULES = {
  "Astralin": "elysia",
  "Élysien": "elysia",
  "Aetherien": "aetheria",
  "Mage": "aetheria",
  "Humain": "aetheria", // Par défaut
  "Dieu": "entre-deux"
};

function validateAllLocations() {
  const contentDir = join(process.cwd(), 'content');
  const categories = readdirSync(contentDir);
  let errors = [];
  let totalChecked = 0;

  for (const category of categories) {
    const categoryPath = join(contentDir, category);
    const files = readdirSync(categoryPath).filter(f => f.endsWith('.json'));

    for (const file of files) {
      totalChecked++;
      try {
        const filePath = join(categoryPath, file);
        const raw = readFileSync(filePath, 'utf-8');
        const entry = JSON.parse(raw);

        // Vérifie si l'espèce est définie
        if (!entry.fiche || !entry.fiche["Espèce"]) continue;

        const espece = entry.fiche["Espèce"];
        const affinite = entry.affinite;

        if (LOCALIZATION_RULES[espece] && LOCALIZATION_RULES[espece] !== affinite) {
          errors.push({
            fichier: join(category, file),
            nom: entry.nom,
            espece,
            affiniteAttendue: LOCALIZATION_RULES[espece],
            affiniteActuelle: affinite
          });
        }
      } catch (err) {
        console.error(`⚠️ Erreur dans ${join(category, file)}: ${err.message}`);
      }
    }
  }

  if (errors.length === 0) {
    console.log(`✅ Toutes les ${totalChecked} fiches respectent les règles de localisation !`);
    return;
  }

  console.log(`❌ ${errors.length} incohérences trouvées sur ${totalChecked} fiches :\n`);
  errors.forEach(err => {
    console.log(`- **${err.fichier}** (${err.nom}) :
      Espèce : ${err.espece} → Doit être sur **${err.affiniteAttendue}**
      Affinité actuelle : **${err.affiniteActuelle}**`);
  });
  process.exit(1);
}

validateAllLocations();