/**
 * Script pour ajouter les champs statistiques et pouvoirs à toutes les fiches personnages
 * qui ne les ont pas encore.
 * 
 * Exécution : node scripts/add-stats-to-characters.js
 */

const fs = require('fs');
const path = require('path');

const CHARACTERS_DIR = path.join(__dirname, '../content/personnages');

// Statistiques par défaut (0-100)
const DEFAULT_STATS = {
  force: 50,
  vitesse: 50,
  intelligence: 50,
  endurance: 50,
  resistance: 50,
  puissance: 50,
  combat: 50,
  agilite: 50,
  magie: 50,
  precision: 50,
  charisme: 50,
  perception: 50
};

// Pouvoirs par défaut (exemples à adapter)
const DEFAULT_POUVOIRS = [
  {
    nom: "Capacité de base",
    description: "Description à compléter par l'autre chat de lore",
    portee: "À définir",
    maitrise: 50,
    categorie: "utilisable-plusieurs-fois"
  }
];

/**
 * Met à jour une fiche personnage avec les stats et pouvoirs par défaut
 */
function updateCharacterFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entry = JSON.parse(content);
  
  let modified = false;
  
  // Ajouter statistiques si absent
  if (!entry.statistiques) {
    entry.statistiques = { ...DEFAULT_STATS };
    modified = true;
  }
  
  // Ajouter pouvoirs si absent
  if (!entry.pouvoirs) {
    entry.pouvoirs = [...DEFAULT_POUVOIRS];
    modified = true;
  }
  
  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(entry, null, 2) + '\n', 'utf8');
    console.log(`✓ Mise à jour: ${path.basename(filePath)}`);
  } else {
    console.log(`  Déjà à jour: ${path.basename(filePath)}`);
  }
  
  return modified;
}

/**
 * Traite tous les fichiers personnages
 */
function processAllCharacters() {
  console.log('\n=== Ajout des statistiques et pouvoirs aux personnages ===\n');
  
  const files = fs.readdirSync(CHARACTERS_DIR).filter(f => f.endsWith('.json'));
  let totalModified = 0;
  
  files.forEach(file => {
    const filePath = path.join(CHARACTERS_DIR, file);
    if (updateCharacterFile(filePath)) {
      totalModified++;
    }
  });
  
  console.log(`\n${files.length} fichiers analysés`);
  console.log(`${totalModified} fichiers modifiés`);
  console.log(`${files.length - totalModified} fichiers déjà à jour\n`);
}

/**
 * Vérifie qu'un fichier est bien un personnage
 */
function isCharacterFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entry = JSON.parse(content);
  return entry.categorie === 'personnages';
}

// Exécution
try {
  processAllCharacters();
  console.log('✓ Script terminé avec succès\n');
} catch (error) {
  console.error('✗ Erreur:', error.message);
  process.exit(1);
}
