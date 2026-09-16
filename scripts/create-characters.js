import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// 🎯 Données des personnages à créer (ADAPTÉES À TES BESOINS)
const characters = [
  {
    slug: "eldrin-veythas",
    nom: "Eldrin Veythas",
    categorie: "personnages",
    resume: "Astralin aveugle traumatisé par une vision dimensionnelle, voyageant avec Nyx Dravik.",
    affinite: "elysia",
    fiche: {
      "Espèce": "Astralin",
      "Âge": "Inconnu (adulte)",
      "Localisation": "Élysia",
      "Pouvoirs": "Résistance mentale (passif)",
      "Faiblesses": "Crises de panique, dépendance à Nyx",
      "Particularités": "Voyage avec un bâton en bois de Voile, compte les dimensions perçues"
    },
    paragraphes: [
      "Eldrin Veythas était autrefois un Astralin capable de percevoir les dimensions supérieures. Après avoir vu quelque chose au-delà du Voile, il s'est crevé les yeux pour ne plus jamais revivre cette horreur.",
      "Il voyage maintenant avec Nyx Dravik, qu'il considère comme son petit-fils, et relativise ses crises en comptant les dimensions qu'il a perçues. Il évite soigneusement tout sujet lié à sa vision traumatique."
    ],
    liens: ["nyx-dravik"]
  },
  {
    slug: "nyx-dravik",
    nom: "Nyx Dravik",
    categorie: "personnages",
    resume: "Jeune Astralin insouciant, compagnon d'Eldrin Veythas, capable de se transformer en poussière noire.",
    affinite: "elysia",
    fiche: {
      "Espèce": "Astralin",
      "Âge": "20-25 ans",
      "Localisation": "Élysia",
      "Pouvoirs": "Corps poussière noire, manipulation corporelle",
      "Faiblesses": "Trop confiant, dépendance à Eldrin",
      "Particularités": "Porte une bourse de poudre noire, pose des questions sur les dimensions"
    },
    paragraphes: [
      "Nyx Dravik est un jeune Astralin laxiste, toujours prêt à aider son compagnon Eldrin Veythas, qu'il considère comme son grand-père.",
      "Il utilise son pouvoir de transformation en poussière noire pour explorer ou échapper aux dangers, mais sous-estime souvent les risques. Son âme reste intacte tant qu'il ne se disperse pas trop."
    ],
    liens: ["eldrin-veythas"]
  },
  {
    slug: "lior-maelor",
    nom: "Lior Maëlor",
    categorie: "personnages",
    resume: "Conseiller de la fête à Élysia, capable d'entendre les âmes et le destin à travers des mélodies.",
    affinite: "elysia",
    fiche: {
      "Espèce": "Élysien",
      "Âge": "30-40 ans",
      "Localisation": "Élysia",
      "Pouvoirs": "Écoute des âmes, destin en symphonie (concentration extrême)",
      "Faiblesses": "Trop optimiste, dépendant de son assistant Rylas",
      "Accessoires": "Casque en métal d'Élysia, oreillettes pour couper les sons"
    },
    paragraphes: [
      "Lior Maëlor est un Élysien enjoué, toujours souriant et prêt à apaiser les tensions avec ses mélodies.",
      "Il porte un casque en métal d'Élysia pour filtrer les sons quand il veut se reposer, et son assistant Rylas gère sa vie administrative. Son pouvoir de 'destin en symphonie' nécessite une concentration extrême mais n'a pas de contrecoup physique."
    ],
    liens: ["rylas"]
  },
  {
    slug: "elara-veythar",
    nom: "Elara Veythar",
    categorie: "personnages",
    resume: "Ingénieure élysienne dirigeante d'une communauté de survivants, avec une perception du temps ralentie.",
    affinite: "elysia",
    fiche: {
      "Espèce": "Élysienne",
      "Âge": "35-45 ans",
      "Localisation": "Élysia",
      "Pouvoirs": "Perception ralentie (œil droit, 10x plus lent), précision absolue",
      "Faiblesses": "Froide, dépendance au fragment d'Astralithe",
      "Accessoires": "Cache-œil stylisé, canon à énergie (avant-bras droit)",
      "Rôle": "Dirigeante d'une communauté de survivants"
    },
    paragraphes: [
      "Elara Veythar dirige une communauté de survivants dans un manoir caché en forêt dense d'Élysia.",
      "Avec son œil droit modifié, elle voit le monde 10 fois plus lentement, ce qui lui donne une précision parfaite avec son canon à énergie. Son manoir est protégé par des pièges de sa confection et a accueilli la famille de Kaelen."
    ],
    liens: ["kaelen"]
  },
  {
    slug: "valerius-sylvar",
    nom: "Valerius Sylvar",
    categorie: "personnages",
    resume: "Mage d'Aetheria, mentor de Kaelen, capable de contrôler les animaux.",
    affinite: "aetheria",
    fiche: {
      "Espèce": "Aetherien",
      "Âge": "50-60 ans",
      "Localisation": "Aetheria",
      "Pouvoirs": "Contrôle des animaux (vision à travers leurs yeux, contrôle partiel)",
      "Faiblesses": "Dépendance aux animaux, épuisement mental (1h max en continu)",
      "Rôle": "Mentor de Kaelen, enseignant à l'Académie d'Aethergard"
    },
    paragraphes: [
      "Valerius Sylvar est un mage respecté d'Aetheria, mentor de Kaelen.",
      "Il peut lier son esprit à un animal pour voir à travers ses yeux ou le contrôler partiellement, mais ce pouvoir est limité à un animal à la fois. Son chat est en réalité l'esprit de Magnolia, mais il l'ignore encore."
    ],
    liens: ["kaelen", "magnolia-bloodraven"]
  },
  {
    slug: "rylas",
    nom: "Rylas",
    categorie: "personnages",
    resume: "Assistant strict de Lior Maëlor, gérant les tâches administratives et logistiques.",
    affinite: "elysia",
    fiche: {
      "Espèce": "Élysien",
      "Âge": "25-30 ans",
      "Localisation": "Élysia",
      "Rôle": "Assistant personnel",
      "Spécialité": "Organisation, logistique",
      "Particularités": "Toujours exaspéré par Lior, mais fidèle"
    },
    paragraphes: [
      "Rylas est l'assistant dévoué de Lior Maëlor. Il gère toutes les tâches administratives et logistiques pour permettre à Lior de se concentrer sur ses mélodies et ses conseils.",
      "Sans lui, Lior serait probablement perdu dans le chaos d'Élysia. Il compense le manque de sérieux de son maître par une rigueur extrême."
    ],
    liens: ["lior-maelor"]
  }
];

// 📁 Règles de validation des localisations (Espèce → Affinité attendue)
const LOCALIZATION_RULES = {
  "Astralin": "elysia",
  "Élysien": "elysia",
  "Aetherien": "aetheria",
  "Mage": "aetheria"
};

/**
 * Valide la cohérence entre l'espèce et l'affinité
 */
function validateLocation(character) {
  if (!character.fiche || !character.fiche["Espèce"]) return true;
  const espece = character.fiche["Espèce"];
  const affinite = character.affinite;
  return !(LOCALIZATION_RULES[espece] && LOCALIZATION_RULES[espece] !== affinite);
}

/**
 * Génère les fiches JSON dans content/personnages/
 */
function generateCharacterFiles() {
  const dirPath = join(process.cwd(), 'content', 'personnages');

  // Crée le dossier s'il n'existe pas
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
    console.log(`📁 Dossier créé : ${dirPath}`);
  }

  let validCount = 0;
  let invalidCount = 0;
  const invalidCharacters = [];

  // Génère chaque fiche
  characters.forEach(char => {
    // Vérifie la localisation
    if (!validateLocation(char)) {
      console.log(`⚠️  Incohérence pour ${char.nom} (${char.slug}) :
      - Espèce : ${char.fiche["Espèce"]} → Doit être sur ${LOCALIZATION_RULES[char.fiche["Espèce"]]}
      - Affinité actuelle : ${char.affinite}`);
      invalidCharacters.push(char.slug);
      invalidCount++;
    } else {
      validCount++;
    }

    // Écrit le fichier JSON
    const filePath = join(dirPath, `${char.slug}.json`);
    writeFileSync(filePath, JSON.stringify(char, null, 2) + '\n', 'utf-8');
    console.log(`✅ Fiche créée/modifiée : ${filePath}`);
  });

  // Résumé
  console.log('\n📊 Résumé :');
  console.log(`✅ ${validCount} fiches valides.`);
  if (invalidCount > 0) {
    console.log(`❌ ${invalidCount} fiches avec incohérence : ${invalidCharacters.join(', ')}`);
    console.log('\n💡 Conseil : Corrige les affinités ou les espèces dans le tableau `characters`.');
  } else {
    console.log('🎉 Toutes les fiches respectent les règles de localisation !');
  }
}

// Exécute le script
generateCharacterFiles();cd 