/**
 * Script pour ajouter des stats par défaut (toutes à 5) à tous les personnages
 * qui n'ont pas encore de champ `stats`.
 * 
 * Exécution: node scripts/set-default-stats.js
 */

const fs = require('fs');
const path = require('path');

const CHARACTERS_DIR = path.join(__dirname, '../content/personnages');

// Stats par défaut (toutes à 5 = moyenne)
const DEFAULT_STATS = {
  force: 5,
  vitesse: 5,
  intelligence: 5,
  endurance: 5,
  puissance: 5,
  precision: 5,
};

function setDefaultStats(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entry = JSON.parse(content);
  
  // Vérifier que c'est un personnage
  if (entry.categorie !== 'personnages') {
    return false;
  }
  
  // Ajouter stats si absent
  if (!entry.stats) {
    entry.stats = { ...DEFAULT_STATS };
    fs.writeFileSync(filePath, JSON.stringify(entry, null, 2) + '\n', 'utf8');
    console.log(`✓ Stats ajoutées: ${path.basename(filePath)}`);
    return true;
  }
  
  console.log(`  Déjà présent: ${path.basename(filePath)}`);
  return false;
}

function processAllCharacters() {
  console.log('\n=== Ajout des stats par défaut ===\n');
  
  const files = fs.readdirSync(CHARACTERS_DIR).filter(f => f.endsWith('.json'));
  let totalModified = 0;
  
  files.forEach(file => {
    const filePath = path.join(CHARACTERS_DIR, file);
    if (setDefaultStats(filePath)) {
      totalModified++;
    }
  });
  
  console.log(`\n${files.length} fichiers analysés`);
  console.log(`${totalModified} fichiers modifiés`);
  console.log(`${files.length - totalModified} fichiers déjà avec stats\n`);
}

try {
  processAllCharacters();
  console.log('✓ Script terminé\n');
} catch (error) {
  console.error('✗ Erreur:', error.message);
  process.exit(1);
}
