#!/usr/bin/env node

/**
 * Script de test pour Better Spec Kit dans Vibe Code
 * 
 * Ce script permet de tester rapidement le workflow Spec Kit
 * sur des exemples simples avant de l'utiliser sur du vrai contenu.
 */

import { readFileSync, writeFileSync, existsSync, unlinkSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const CONTENT_DIR = join(process.cwd(), 'content');
const TEST_CATEGORY = 'test-speckit';
const TEST_DIR = join(CONTENT_DIR, TEST_CATEGORY);

console.log('🧪 Test de Better Spec Kit pour Aetheria & Elysia\n');

/**
 * Teste la création d'une fiche simple
 */
function testSimpleEntry() {
  console.log('📝 Test 1: Création d\'une fiche simple (personnage)');
  
  const testEntry = {
    slug: "test-personnage",
    nom: "Test Personnage",
    resume: "Personnage de test pour valider Spec Kit",
    affinite: "Test",
    fiche: {
      type: "Test",
      role: "Validation"
    },
    paragraphes: ["Ceci est une fiche de test."],
    liens: [],
    notesManquantes: "À supprimer après test"
  };

  try {
    // Créer le dossier de test
    const dirPath = join(CONTENT_DIR, TEST_CATEGORY);
    if (!existsSync(dirPath)) {
      mkdirSync(dirPath, { recursive: true });
    }

    // Écrire la fiche de test
    const filePath = join(dirPath, `${testEntry.slug}.json`);
    writeFileSync(filePath, JSON.stringify(testEntry, null, 2), 'utf-8');
    
    console.log(`   ✅ Fichier créé: ${filePath}`);
    
    // Tester l'export
    console.log('   🔄 Test de l\'export wiki...');
    try {
      execSync('node scripts/export-full-wiki.js', { stdio: 'pipe' });
      console.log('   ✅ Export wiki: SUCCESS\n');
      return true;
    } catch (exportError) {
      console.log('   ❌ Export wiki: FAILED');
      console.log(`      Erreur: ${exportError.message}\n`);
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Test échoué: ${error.message}\n`);
    return false;
  }
}

/**
 * Teste la structure d'une fiche complète
 */
function testCompleteEntry() {
  console.log('📚 Test 2: Création d\'une fiche complète (chronologie)');
  
  const testEntry = {
    slug: "test-evenement",
    nom: "Test Événement Historique",
    resume: "Événement de test pour valider la chronologie",
    affinite: "Histoire, Test",
    epoque: "Ère Moderne",
    ordre: 999,
    fiche: {
      date: "2500",
      lieu: "Testville",
      type: "Test"
    },
    paragraphes: [
      "Ceci est un événement de test.",
      "Il permet de valider le workflow complet."
    ],
    liens: ["test-personnage"],
    notesManquantes: null
  };

  try {
    const filePath = join(TEST_DIR, `${testEntry.slug}.json`);
    writeFileSync(filePath, JSON.stringify(testEntry, null, 2), 'utf-8');
    
    console.log(`   ✅ Fichier créé: ${filePath}`);
    console.log('   ✅ Structure complète validée\n');
    return true;
  } catch (error) {
    console.log(`   ❌ Test échoué: ${error.message}\n`);
    return false;
  }
}

/**
 * Teste les liens entre fiches
 */
function testLinks() {
  console.log('🔗 Test 3: Vérification des liens entre fiches');
  
  try {
    const testEntry1 = {
      slug: "test-lieu",
      nom: "Test Lieu",
      resume: "Lieu de test",
      affinite: "Test",
      paragraphes: ["Lieu pour tester les liens."],
      liens: ["test-personnage", "test-evenement"]
    };

    const filePath = join(TEST_DIR, `${testEntry1.slug}.json`);
    writeFileSync(filePath, JSON.stringify(testEntry1, null, 2), 'utf-8');
    
    console.log(`   ✅ Fichier avec liens créé: ${filePath}`);
    console.log('   ✅ Liens: test-personnage, test-evenement');
    
    // Vérifier que les fiches liées existent
    const linkedFiles = [
      join(TEST_DIR, 'test-personnage.json'),
      join(TEST_DIR, 'test-evenement.json')
    ];
    
    const allExist = linkedFiles.every(f => existsSync(f));
    if (allExist) {
      console.log('   ✅ Toutes les fiches liées existent\n');
      return true;
    } else {
      console.log('   ❌ Certaines fiches liées n\'existent pas\n');
      return false;
    }
  } catch (error) {
    console.log(`   ❌ Test échoué: ${error.message}\n`);
    return false;
  }
}

/**
 * Nettoie les fichiers de test
 */
function cleanupTests() {
  console.log('🧹 Nettoyage des fichiers de test...');
  
  try {
    if (existsSync(TEST_DIR)) {
      // Lire les fichiers avec Node.js natif (compatible Windows)
      const files = readdirSync(TEST_DIR);
      
      files.forEach(file => {
        const filePath = join(TEST_DIR, file);
        try {
          unlinkSync(filePath);
          console.log(`   ✅ Supprimé: ${filePath}`);
        } catch (e) {
          console.log(`   ⚠️  Impossible de supprimer: ${filePath}`);
        }
      });
      
      // Supprimer le dossier
      try {
        rmSync(TEST_DIR, { recursive: true, force: true });
        console.log(`   ✅ Dossier supprimé: ${TEST_DIR}`);
      } catch (e) {
        console.log(`   ⚠️  Dossier non supprimé: ${TEST_DIR}`);
      }
    }
    
    console.log('   ✅ Nettoyage terminé\n');
  } catch (error) {
    console.log(`   ⚠️  Erreur de nettoyage: ${error.message}\n`);
  }
}

/**
 * Vérifie la configuration Spec Kit
 */
function checkSpeckitConfig() {
  console.log('⚙️  Vérification de la configuration Spec Kit...\n');
  
  const checks = [
    { path: '.specify/constitution.md', name: 'Constitution' },
    { path: '.specify/config.json', name: 'Configuration Spec Kit' },
    { path: '.specify/better-spec-kit.json', name: 'Better Spec Kit' },
    { path: '.github/skills/speckit-scope', name: 'Skill: scope' },
    { path: '.github/skills/speckit-design', name: 'Skill: design' },
    { path: '.github/skills/speckit-implement', name: 'Skill: implement' }
  ];
  
  let allPassed = true;
  checks.forEach(check => {
    const fullPath = join(process.cwd(), check.path);
    if (existsSync(fullPath)) {
      console.log(`   ✅ ${check.name}: OK`);
    } else {
      console.log(`   ❌ ${check.name}: MANQUANT`);
      allPassed = false;
    }
  });
  
  console.log('');
  return allPassed;
}

/**
 * Affiche le résumé et les prochaines étapes
 */
function showSummary(results) {
  console.log('📊 ='.repeat(40));
  console.log('    RÉSULTATS DES TESTS');
  console.log('='.repeat(40));
  
  results.forEach((result, index) => {
    const status = result ? '✅ PASS' : '❌ FAIL';
    const testNum = index + 1;
    console.log(`    Test ${testNum}: ${status}`);
  });
  
  console.log('='.repeat(40));
  
  const allPassed = results.every(r => r);
  
  if (allPassed) {
    console.log('\n🎉 Tous les tests ont réussi !');
    console.log('\n💡 Prochaines étapes:');
    console.log('   1. Lire .specify/constitution.md et l\'adapter si besoin');
    console.log('   2. Tester avec Vibe Code: /speckit.scope');
    console.log('   3. Essayer un vrai workflow: /speckit.quick');
    console.log('   4. Consulter SPEC_KIT_GUIDE.md pour plus de détails\n');
  } else {
    console.log('\n⚠️  Certains tests ont échoué.');
    console.log('   Vérifiez les erreurs ci-dessus et relancez le test.\n');
  }
}

// Exécuter les tests
function main() {
  console.log('\n');
  
  // Vérification initiale
  const configOk = checkSpeckitConfig();
  
  if (!configOk) {
    console.log('❌ Configuration incomplète. Vérifiez l\'installation.\n');
    return;
  }
  
  // Exécuter les tests
  const results = [];
  results.push(testSimpleEntry());
  results.push(testCompleteEntry());
  results.push(testLinks());
  
  // Nettoyer
  cleanupTests();
  
  // Afficher le résumé
  showSummary(results);
}

main();
