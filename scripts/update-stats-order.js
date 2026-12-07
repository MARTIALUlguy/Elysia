/**
 * Script pour mettre à jour l'ordre des stats :
 * remplacer precision/volonte par intelligence/puissance
 * 
 * Exécution: node scripts/update-stats-order.js
 */

const fs = require('fs');
const path = require('path');

const CHARACTERS_DIR = path.join(__dirname, '../content/personnages');

function updateStatsOrder(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entry = JSON.parse(content);
  
  // Vérifier que c'est un personnage
  if (entry.categorie !== 'personnages') {
    return false;
  }
  
  // Vérifier si stats existe
  if (!entry.stats) {
    return false;
  }
  
  let modified = false;
  
  // Créer les nouvelles stats
  const newStats = {
    force: entry.stats.force || 5,
    vitesse: entry.stats.vitesse || 5,
    intelligence: entry.stats.precision || entry.stats.intelligence || 5, // Remplacer precision par intelligence
    endurance: entry.stats.endurance || 5,
    puissance: entry.stats.volonte || entry.stats.puissance || 5, // Remplacer volonte par puissance
    precision: entry.stats.precision || 5,
  };
  
  // Vérifier si on a fait des changements
  const statsChanged = 
    newStats.intelligence !== entry.stats.intelligence ||
    newStats.puissance !== entry.stats.puissance ||
    newStats.force !== entry.stats.force ||
    newStats.vitesse !== entry.stats.vitesse ||
    newStats.endurance !== entry.stats.endurance ||
    newStats.precision !== entry.stats.precision;
  
  if (statsChanged) {
    entry.stats = newStats;
    fs.writeFileSync(filePath, JSON.stringify(entry, null, 2) + '\n', 'utf8');
    console.log(`✓ Stats mises à jour: ${path.basename(filePath)}`);
    return true;
  }
  
  return false;
}

function processAllCharacters() {
  console.log('\n=== Mise à jour de l\'ordre des stats ===\n');
  
  const files = fs.readdirSync(CHARACTERS_DIR).filter(f => f.endsWith('.json'));
  let totalModified = 0;
  
  files.forEach(file => {
    const filePath = path.join(CHARACTERS_DIR, file);
    if (updateStatsOrder(filePath)) {
      totalModified++;
    }
  });
  
  console.log(`\n${files.length} fichiers analysés`);
  console.log(`${totalModified} fichiers modifiés`);
  console.log(`${files.length - totalModified} fichiers déjà à jour\n`);
}

try {
  processAllCharacters();
  console.log('✓ Script terminé\n');
} catch (error) {
  console.error('✗ Erreur:', error.message);
  process.exit(1);
}
