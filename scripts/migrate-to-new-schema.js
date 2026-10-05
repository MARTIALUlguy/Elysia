/**
 * Script de migration pour passer des anciens champs (statistiques, pouvoirs) 
 * aux nouveaux champs (stats, pouvoirs) du schéma.
 * 
 * Les anciens champs:
 * - statistiques: { force: 0-100, vitesse: 0-100, ... }
 * - pouvoirs: [{ nom, description, portee, maitrise, categorie }]
 * 
 * Les nouveaux champs:
 * - stats: { force: 1-10, vitesse: 1-10, endurance: 1-10, precision: 1-10, volonte: 1-10, controle: 1-10 }
 * - pouvoirs: [{ nom, description, limites?, cout? }]
 * 
 * Exécution: node scripts/migrate-to-new-schema.js
 */

const fs = require('fs');
const path = require('path');

const CHARACTERS_DIR = path.join(__dirname, '../content/personnages');

// Mapping des anciennes stats vers les nouvelles
const STAT_MAPPING = {
  force: 'force',
  vitesse: 'vitesse', 
  endurance: 'endurance',
  precision: 'precision',
  // Les nouvelles stats qui n'existent pas dans l'ancien schéma
  // seront mises à la moyenne des stats similaires
};

// Valeurs par défaut pour les nouvelles stats si non présente dans l'ancien
const DEFAULT_STAT_VALUE = 5; // Valeur médiane 1-10

/**
 * Convertir les statistiques 0-100 en 1-10
 */
function convertStats(oldStats) {
  if (!oldStats) return null;
  
  const newStats = {
    force: DEFAULT_STAT_VALUE,
    vitesse: DEFAULT_STAT_VALUE,
    endurance: DEFAULT_STAT_VALUE,
    precision: DEFAULT_STAT_VALUE,
    volonte: DEFAULT_STAT_VALUE,
    controle: DEFAULT_STAT_VALUE,
  };
  
  // Convertir chaque stat si elle existe
  for (const [oldKey, newKey] of Object.entries(STAT_MAPPING)) {
    if (oldStats[oldKey] !== undefined) {
      // Convertir 0-100 à 1-10
      newStats[newKey] = Math.max(1, Math.min(10, Math.round(oldStats[oldKey] / 10)));
    }
  }
  
  // Pour les stats qui n'étaient pas dans l'ancien schéma mais existent dans le nouveau
  // On garde la valeur par défaut (5)
  
  return newStats;
}

/**
 * Convertir les anciens pouvoirs vers le nouveau format
 */
function convertPouvoirs(oldPouvoirs) {
  if (!oldPouvoirs || !Array.isArray(oldPouvoirs)) return [];
  
  return oldPouvoirs.map(p => {
    const newPouvoir = {
      nom: p.nom || "Inconnu",
      description: p.description || "",
    };
    
    // Si l'ancien pouvoir a des limites (décrites dans le champ description ou autre)
    if (p.limites) {
      newPouvoir.limites = p.limites;
    }
    
    // Si l'ancien pouvoir a un coût
    if (p.cout) {
      newPouvoir.cout = p.cout;
    } else if (p.portee) {
      // Convertir la portée en coût si elle existe
      newPouvoir.cout = p.portee;
    }
    
    // Si l'ancien pouvoir a une maîtrise (0-100), on pourrait l'utiliser pour autre chose
    // mais pour l'instant on ne la garde pas dans le nouveau schéma
    
    return newPouvoir;
  });
}

/**
 * Migrer un fichier personnage
 */
function migrateCharacterFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  let entry;
  
  try {
    entry = JSON.parse(content);
  } catch (error) {
    console.warn(`⚠ Impossible de parser: ${path.basename(filePath)}`);
    return false;
  }
  
  // Vérifier que c'est bien un personnage
  if (entry.categorie !== 'personnages') {
    return false;
  }
  
  let modified = false;
  
  // Migrer les statistiques
  if (entry.statistiques && !entry.stats) {
    entry.stats = convertStats(entry.statistiques);
    modified = true;
  }
  
  // Migrer les pouvoirs
  if (entry.pouvoirs && entry.pouvoirs.length > 0) {
    // Vérifier si le format est l'ancien (avec portee, maitrise, categorie)
    const firstPouvoir = entry.pouvoirs[0];
    if (firstPouvoir && (firstPouvoir.portee || firstPouvoir.maitrise || firstPouvoir.categorie)) {
      entry.pouvoirs = convertPouvoirs(entry.pouvoirs);
      modified = true;
    }
  }
  
  // Supprimer les anciens champs si la migration a réussi
  if (modified) {
    delete entry.statistiques;
    // On garde les anciens pouvoirs au cas où, mais ils seront écrasés par les nouveaux
  }
  
  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(entry, null, 2) + '\n', 'utf8');
    console.log(`✓ Migré: ${path.basename(filePath)}`);
  }
  
  return modified;
}

/**
 * Traiter tous les fichiers personnages
 */
function processAllCharacters() {
  console.log('\n=== Migration vers le nouveau schéma ===\n');
  
  const files = fs.readdirSync(CHARACTERS_DIR).filter(f => f.endsWith('.json'));
  let totalModified = 0;
  
  files.forEach(file => {
    const filePath = path.join(CHARACTERS_DIR, file);
    if (migrateCharacterFile(filePath)) {
      totalModified++;
    }
  });
  
  console.log(`\n${files.length} fichiers analysés`);
  console.log(`${totalModified} fichiers migrés`);
  console.log(`${files.length - totalModified} fichiers déjà à jour\n`);
}

// Exécution
try {
  processAllCharacters();
  console.log('✓ Migration terminée avec succès\n');
} catch (error) {
  console.error('✗ Erreur:', error.message);
  process.exit(1);
}
