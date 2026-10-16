# Guide d'Utilisation de Better Spec Kit avec Vibe Code

Ce guide explique comment utiliser **Better Spec Kit** (une extension communautaire de GitHub Spec Kit) dans vos chats Vibe Code pour développer et maintenir le wiki Aetheria & Elysia.

> ⚠️ **Note importante** : Cette installation utilise **better-spec-kit** (v0.5.6), un package npm communautaire, et non l'outil officiel GitHub Spec Kit. Les commandes sont légèrement différentes mais offrent un workflow plus complet et fonctionne avec n'importe quel agent IA, sans dépendre de GitHub Copilot.

## 📋 Table des Matières

- [Prérequis](#prérequis)
- [Installation](#installation)
- [Différences avec l'officiel GitHub Spec Kit](#différences-avec-lofficiel-github-spec-kit)
- [Structure du Projet](#structure-du-projet)
- [Workflows Better Spec Kit](#workflows-better-spec-kit)
- [Commandes Disponibles](#commandes-disponibles)
- [Utilisation dans Vibe Code](#utilisation-dans-vibe-code)
- [Exemples Concrets](#exemples-concrets)
- [Bonnes Pratiques](#bonnes-pratiques)
- [Dépannage](#dépannage)

---

## 🔧 Prérequis

- Node.js 20+ (recommandé pour Better Spec Kit)
- GitHub Copilot activé (optionnel mais recommandé pour l'intégration complète)
- Un projet avec une structure claire (déjà configuré pour Aetheria & Elysia)

---

## ✅ Installation

GitHub Spec Kit et Better Spec Kit sont déjà installés dans ce projet. Voici ce qui a été configuré :

### Paquets installés
```json
{
  "devDependencies": {
    "better-spec-kit": "^0.5.6"
  }
}
```

### Structure créée
```
.specify/
├── constitution.md          # Constitution du projet
├── better-spec-kit.json     # Configuration Better Spec Kit
└── skills/                  # Skills personnalisés (optionnel)

.github/
└── skills/                  # Skills Spec Kit officiels
    ├── speckit-scope/
    ├── speckit-design/
    ├── speckit-plan/
    ├── speckit-tasks/
    ├── speckit-analyze/
    ├── speckit-implement/
    ├── speckit-converge/
    ├── speckit-review/
    └── speckit-remediate/
```

### Scripts npm disponibles
```bash
npm run speckit              # Lancer l'interface interactive
npm run speckit:install     # Réinstaller Better Spec Kit
npm run speckit:update      # Mettre à jour Better Spec Kit
npm run speckit:status      # Voir le status d'installation
npm run speckit:doctor      # Diagnostiquer les problèmes
npm run wiki:export         # Exporter le wiki complet
```

---

## 🔄 Différences avec l'officiel GitHub Spec Kit

| Aspect | GitHub Spec Kit (Officiel) | Better Spec Kit (Installé) |
|--------|----------------------------|-----------------------------|
| **Type** | Outil officiel GitHub | Package communautaire npm |
| **Dépendance** | GitHub Copilot | Fonctionne avec n'importe quel IA |
| **Commandes** | `/speckit.constitution`, `/speckit.specify`, `/speckit.clarify` | `/speckit.scope`, `/speckit.design`, `/speckit.converge` |
| **Étapes** | Constitution → Specify → Clarify → Analyze → Implement | Scope → Design → Plan → Tasks → Analyze → Implement → Converge → Review → Remediate |
| **Avantages** | Intégration native GitHub | Workflow plus complet, indépendant |
| **Inconvénients** | Requiert Copilot | Moins éprouvé, communautaire |

**Conclusion** : Better Spec Kit est une **surcouche enrichie** qui ajoute des étapes utiles (Converge, Review, Remediate) et fonctionne de manière autonome. C'est un excellent choix pour Vibe Code !

---

## 🏗️ Structure du Projet

Le projet Aetheria & Elysia utilise cette structure :

```
aetheria-wiki/
├── content/                    # Contenu du wiki
│   ├── pantheon/              # Dieux et divinités
│   │   └── {slug}.json        # Fiches individuelles
│   ├── chronologie/           # Événements historiques
│   ├── personnages/           # Personnages
│   ├── lieux/                 # Lieux
│   ├── institutions/          # Institutions
│   └── glossaire/             # Termes et définitions
├── scripts/
│   └── export-full-wiki.js    # Script d'export Markdown
├── .specify/                  # Configuration Spec Kit
└── .github/skills/            # Skills Spec Kit
```

Chaque fiche dans `content/{category}/` est un fichier JSON avec cette structure :

```json
{
  "slug": "nom-de-la-fiche",
  "nom": "Nom Affiché",
  "resume": "Résumé court",
  "affinite": "Type/Affinités",
  "fiche": { "clé": "valeur" },
  "paragraphes": ["Paragraphe 1", "Paragraphe 2"],
  "liens": ["autre-fiche", "une-autre"],
  "notesManquantes": "Notes à compléter",
  "epoque": "Pour la chronologie",
  "ordre": 1
}
```

---

## 🔄 Workflows Spec Kit

Better Spec Kit propose un workflow structuré en **9 étapes** :

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   SCOPE      │────▶│   DESIGN    │────▶│    PLAN     │
└─────────────┘     └─────────────┘     └─────────────┘
                          │                   │
                          ▼                   ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   CLARIFY    │     │    TASKS    │     │  ANALYZE     │
└─────────────┘     └─────────────┘     └─────────────┘
                                                    │
                                                    ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  IMPLEMENT   │────▶│   CONVERGE   │────▶│   REVIEW    │
└─────────────┘     └─────────────┘     └─────────────┘
                          │
                          ▼
                    ┌─────────────┐
                    │  REMEDIATE   │
                    └─────────────┘
```

### Description des étapes

| Étape | Commande | Objectif |
|-------|----------|----------|
| **scope** | `/speckit.scope` | Déterminer la portée : bug, feature, initiative |
| **clarify** | `/speckit.clarify` | Clarifier les exigences et ambiguïtés |
| **design** | `/speckit.design` | Concevoir la solution (architecture, API, UI) |
| **plan** | `/speckit.plan` | Créer un plan de mise en œuvre |
| **tasks** | `/speckit.tasks` | Générer la liste des tâches |
| **analyze** | `/speckit.analyze` | Vérifier la cohérence des artefacts |
| **implement** | `/speckit.implement` | Implémenter la solution |
| **converge** | `/speckit.converge` | Vérifier que tout est complet |
| **review** | `/speckit.review` | Revue finale et validation |
| **remediate** | `/speckit.remediate` | Corriger les problèmes identifiés |

---

## 💻 Commandes Disponibles

### Via npm

```bash
# Interface interactive
npm run speckit

# Installation/Mise à jour
npm run speckit:install
npm run speckit:update

# Diagnostic
npm run speckit:status
npm run speckit:doctor
```

### Via CLI directe

```bash
# Utiliser Better Spec Kit directement
npx better-spec-kit
npx better-spec-kit install
npx better-spec-kit status
```

### Dans GitHub Copilot / Vibe Code

Utilisez ces commandes dans vos chats :

```
/speckit.scope - Déterminer le type de travail
/speckit.design - Concevoir une solution
/speckit.plan - Créer un plan
/speckit.tasks - Générer des tâches
/speckit.analyze - Analyser la cohérence
/speckit.implement - Implémenter
/speckit.converge - Vérifier la complétude
/speckit.review - Revue finale
/speckit.remediate - Corriger les problèmes
/speckit.quick - Solution rapide
```

---

## 💬 Utilisation dans Vibe Code

### 1. Initialiser une nouvelle fiche

**Prompt :**
```
Je veux ajouter une nouvelle fiche pour un personnage nommé "Aelric le Sage" 
qui est un mage de l'ordre des Arcanes. Il a vécue pendant l'Ère des Lumières.
Peux-tu m'aider à créer cette fiche en suivant le workflow Spec Kit ?
```

**Réponse attendue :**
```
Très bien ! Commençons par déterminer la portée de cette demande.

/speckit.scope
```

Le système déterminera qu'il s'agit d'une **feature** (ajout de nouvelle fonctionnalité/contenu) et vous guidera à travers les étapes.

### 2. Concevoir une nouvelle catégorie

**Prompt :**
```
Je veux ajouter une nouvelle catégorie "Artefacts" pour documenter 
les objets magiques. Comment structurer cela avec Spec Kit ?
```

**Workflow :**
1. `/speckit.scope` → Identifie comme une **initiative** (changement majeur)
2. `/speckit.design` → Conçoit la structure de la nouvelle catégorie
3. `/speckit.plan` → Crée un plan de migration/exécution
4. `/speckit.tasks` → Génère les tâches spécifiques

### 3. Corriger une incohérence

**Prompt :**
```
J'ai remarqué que la fiche "Temple d'Elysia" a une date incorrecte 
par rapport à la chronologie établie. Comment corriger cela ?
```

**Workflow :**
1. `/speckit.scope` → Identifie comme un **bug**
2. `/speckit.clarify` → Clarifie quel est le problème exact
3. `/speckit.tasks` → Génère les tâches de correction
4. `/speckit.implement` → Applique les corrections
5. `/speckit.converge` → Vérifie que tout est cohérent

### 4. Ajouter un champ à toutes les fiches

**Prompt :**
```
Je veux ajouter un champ "pouvoirs" à toutes les fiches de personnages.
Comment procéder de manière systématique ?
```

**Workflow :**
1. `/speckit.scope` → Initiative (changement structurel)
2. `/speckit.design` → Conçoit le schéma du nouveau champ
3. `/speckit.plan` → Planifie la migration
4. `/speckit.tasks` → Crée les tâches pour chaque fiche
5. `/speckit.analyze` → Vérifie la cohérence après modification

---

## 📝 Exemples Concrets pour Aetheria & Elysia

### Exemple 1 : Ajouter un nouveau dieu au Panthéon

**Contexte :** Vous voulez ajouter "Nyx, Déesse de la Nuit" au panthéon.

**Chat Vibe Code :**
```
Utilisateur: Je veux ajouter Nyx, Déesse de la Nuit, au panthéon. 
Elle est la sœur d'Erebus, dieu des Ténèbres. Ses attributs sont 
la nuit, les rêves, et les mystères. Son symbole est une lune croissante.

Vibe: /speckit.scope

[Le système détermine : Nouvelle fiche → Feature]

Vibe: /speckit.design

[Le système propose :]
- Nom: Nyx
- Catégorie: pantheon
- Affinité: Nuit, Rêves, Mystères
- Symbole: Lune croissante
- Relations: Frère - Erebus
- Fiche technique: Domaine, Symboles, Attributs

Vibe: /speckit.plan

[Plan généré :]
1. Créer content/pantheon/nyx.json
2. Ajouter les champs requis
3. Vérifier les liens avec Erebus
4. Exporter et tester le wiki

Vibe: /speckit.tasks

[Tâches générées :]
- [ ] Créer le fichier JSON avec la structure de base
- [ ] Remplir les champs obligatoires (nom, resume, affinite)
- [ ] Ajouter le champ fiche avec les attributs
- [ ] Créer un lien bidirectionnel avec Erebus
- [ ] Vérifier que le script d'export fonctionne

Vibe: /speckit.implement

[Le système crée le fichier :]
```json
{
  "slug": "nyx",
  "nom": "Nyx",
  "resume": "Déesse de la Nuit, sœur d'Erebus, governante des rêves et des mystères",
  "affinite": "Nuit, Rêves, Mystères, Obscurité",
  "fiche": {
    "domaine": "Nuit",
    "symbole": "Lune croissante",
    "attributs": ["Rêves", "Mystères", "Secret"],
    "frere": "Erebus"
  },
  "paragraphes": [
    "Nyx est la déesse primordiale de la nuit...",
    "Elle est souvent représentée comme..."
  ],
  "liens": ["erebus"],
  "notesManquantes": null
}
```

Vibe: /speckit.converge

[Vérification :]
✓ Fichier créé
✓ Structure valide
✓ Lien avec Erebus existe
✓ Export wiki fonctionne

Vibe: /speckit.review

[Revue finale :]
- Cohérence avec le panthéon existant: ✓
- Format respecté: ✓
- Intégration complète: ✓
```

### Exemple 2 : Corriger une incohérence chronologique

**Contexte :** La fiche "Bataille d'Aetheria" a une date qui ne correspond pas à l'ère indiquée.

**Chat Vibe Code :**
```
Utilisateur: La fiche "Bataille d'Aetheria" indique l'année 1245 mais 
l'ère des Conflits est de 1200-1300. La bataille devrait être en 1278.

Vibe: /speckit.scope

[Type: Bug - Incohérence de données]

Vibe: /speckit.clarify

[Questions de clarification :]
- Quelle est la source de l'erreur ? (saisie manuelle)
- Y a-t-il d'autres fiches impactées ? (à vérifier)
- Quelle est la date correcte ? (1278)

Vibe: /speckit.tasks

[Tâches :]
- [ ] Modifier content/chronologie/bataille-aetheria.json
- [ ] Changer année de 1245 à 1278
- [ ] Vérifier que 1278 est bien dans l'ère des Conflits
- [ ] Mettre à jour les liens si nécessaire
- [ ] Exporter et tester le wiki

Vibe: /speckit.implement

[Modifications appliquées :]
```json
{
  "slug": "bataille-aetheria",
  "nom": "Bataille d'Aetheria",
  "resume": "Affrontement majeur pendant l'ère des Conflits",
  "affinite": "Histoire, Guerre",
  "epoque": "Ère des Conflits",
  "ordre": 15,
  "fiche": {
    "date": "1278",  // Modifié de 1245
    "lieu": "Plaine d'Aetheria",
    "resultat": "Victoire des forces d'Elysia"
  },
  ...
}
```

Vibe: /speckit.converge

[Vérification :]
✓ Date corrigée
✓ Cohérence avec l'ère: 1278 ∈ [1200, 1300] ✓
✓ Export wiki valide

Vibe: /speckit.review

[Revue :]
- Problème résolu: ✓
- Pas de régression: ✓
- Documentation mise à jour: ✓
```

### Exemple 3 : Créer une nouvelle catégorie "Artefacts"

**Chat Vibe Code :**
```
Utilisateur: Je veux créer une nouvelle catégorie "Artefacts" pour documenter 
les objets magiques comme l'Épée de Luminis ou le Sceau d'Erebus.

Vibe: /speckit.scope

[Type: Initiative - Changement structurel majeur]

Vibe: /speckit.design

[Conception :]
- Nouvelle catégorie: artefacts
- Structure des fiches:
  - nom, resume, affinite
  - fiche: {type, pouvoir, rareté, propriétaire}
  - paragraphes: histoire, légendes
  - liens: personnages, lieux associés
- Ordre dans CATEGORY_ORDER: après "institutions", avant "glossaire"

Vibe: /speckit.plan

[Plan en 5 phases :]
1. Mettre à jour CATEGORY_ORDER dans export-full-wiki.js
2. Créer le dossier content/artefacts/
3. Créer un template pour les artefacts
4. Migrer les artefacts existants (s'il y en a)
5. Tester l'export complet

Vibe: /speckit.tasks

[Tâches détaillées :]
- [ ] Modifier scripts/export-full-wiki.js
  - Ajouter "artefacts" à CATEGORY_ORDER
  - Ajouter "artefacts" à CATEGORY_NAMES
- [ ] Créer content/artefacts/
- [ ] Créer content/artefacts/epee-luminis.json
- [ ] Créer content/artefacts/sceau-erebus.json
- [ ] Tester: npm run wiki:export

Vibe: /speckit.implement

[Implémentation :]
1. Modification de export-full-wiki.js:
```javascript
const CATEGORY_ORDER = [
  'pantheon',
  'chronologie',
  'personnages',
  'lieux',
  'institutions',
  'artefacts',  // Nouveau
  'glossaire'
];

const CATEGORY_NAMES = {
  // ... existants
  artefacts: '🗝️ Artefacts'
};
```

2. Création des fiches artefacts...

Vibe: /speckit.converge

[Vérification :]
✓ CATEGORY_ORDER mis à jour
✓ Dossier créé
✓ 2 fiches artefacts créées
✓ Export wiki fonctionne avec la nouvelle catégorie

Vibe: /speckit.review

[Revue finale :]
- Intégration complète: ✓
- Cohérence avec le reste du wiki: ✓
- Documentation: Ajouter à METHODE_REDACTION.md
```

---

## ✨ Bonnes Pratiques

### 1. Toujours commencer par `/speckit.scope`

Même pour des petites modifications, utilisez le scope pour :
- Identifier correctement le type de travail
- Obtenir le bon workflow
- Éviter de sauter des étapes importantes

### 2. Documenter les décisions

Dans le workflow Spec Kit :
- Les fiches `analysis.md` contiennent les décisions techniques
- Les fiches `review.md` contiennent les validations
- Les fiches `tasks.md` sont le registres des travaux

Pour Aetheria & Elysia :
- Mettez à jour `CHANGES.md` pour les changements majeurs
- Utilisez les champs `notesManquantes` pour les TODO dans les fiches

### 3. Vérifier la cohérence

Avant de finaliser une modification :
```bash
npm run wiki:export  # Vérifier que l'export fonctionne
npm run speckit:status  # Vérifier l'état de Spec Kit
```

### 4. Travailler par petites itérations

Pour les grandes initiatives :
1. Décomposez en features plus petites
2. Utilisez `/speckit.scope` pour chaque feature
3. Implémentez et validez chaque feature individuellement
4. Convergez à la fin

### 5. Utiliser les liens entre fiches

Dans le wiki Aetheria & Elysia :
- Toujours créer des liens bidirectionnels quand c'est pertinent
- Utilisez le champ `liens` dans les fiches JSON
- Vérifiez que les liens pointent vers des fiches existantes

### 6. Maintenir la qualité des données

Pour chaque fiche :
- ✓ `slug` : unique, en minuscules, sans espaces
- ✓ `nom` : clair et descriptif
- ✓ `resume` : court mais informatif
- ✓ `affinite` : termes normalisés (voir les fiches existantes)
- ✓ `fiche` : complète et cohérente
- ✓ `paragraphes` : bien structurés

---

## 🎯 Conseils Pratiques (Recommandé par l'utilisateur)

### 1. Adapter la Constitution AVANT tout

**La constitution (`.specify/constitution.md`) est le cœur du système.**

C'est ce fichier qui discipline tout le reste. Avant de commencer à utiliser Spec Kit :

✅ **Fais maintenant** :
- Ouvre `.specify/constitution.md`
- Lis-le attentivement
- Ajoute tes règles spécifiques Aetheria & Elysia
- Définis le vocabulaire standardisé
- Établis les ères chronologiques exactes

**Pourquoi ?** Sans une bonne constitution, les skills ne sauront pas comment prendre des décisions cohérentes.

### 2. Tester le Workflow sur une Petite Fiche

Ne commence pas par une initiative complexe. **Teste d'abord sur une petite fiche** :

```
Exemple de test rapide :
1. Crée une fiche simple pour "Test - Personnage de Test"
2. Utilise : /speckit.quick
3. Vérifie que tout fonctionne
4. Supprime la fiche de test
```

**Fiches idéales pour tester** :
- Un personnage mineur
- Un lieu secondaire
- Un terme de glossaire simple

### 3. Vérifier la Cohérence Après Chaque Modification

Après chaque utilisation de Spec Kit :
```bash
npm run wiki:export  # Vérifier que l'export fonctionne
npm run speckit:status  # Vérifier l'état de Spec Kit
```

### 4. Quand Utiliser /speckit.quick ?

Pour les **petits changements** (bugs simples, corrections mineures) :
- Une faute d'orthographe
- Une date à corriger
- Un champ à ajouter
- Un lien à mettre à jour

Pour les **gros travaux** (features, initiatives) :
- Nouvelle catégorie
- Nouvelle fiche complexe
- Modification structurelle
- Refactoring majeur

---

## 🚨 Dépannage

### Problème : Spec Kit n'est pas détecté

**Solution :**
```bash
# Vérifier que les dossiers existent
ls -la .specify/
ls -la .github/skills/

# Réinstaller Better Spec Kit
npm run speckit:install
```

### Problème : Les commandes /speckit.* ne fonctionnent pas dans Vibe Code

**Solutions :**
1. Vérifiez que GitHub Copilot est activé
2. Assurez-vous que le projet est bien configuré
3. Essayez de mentionner explicitement : "Utilise le workflow Spec Kit pour..."
4. Utilisez les scripts npm en alternative : `npm run speckit`

### Problème : Erreurs lors de l'export du wiki

**Solution :**
```bash
# Vérifier les fiches JSON invalides
node -e "const fs = require('fs'); const path = require('path'); \
const contentDir = path.join(__dirname, 'content'); \
const dirs = fs.readdirSync(contentDir); \
dirs.forEach(dir => { \
  const files = fs.readdirSync(path.join(contentDir, dir)).filter(f => f.endsWith('.json')); \
  files.forEach(f => { \
    try { JSON.parse(fs.readFileSync(path.join(contentDir, dir, f), 'utf8')); } \
    catch(e) { console.log('ERREUR:', dir, f, e.message); } \
  }); \
});"
```

### Problème : Conflits entre versions

**Solution :**
```bash
# Mettre à jour Better Spec Kit
npm run speckit:update

# Vérifier le status
npm run speckit:status

# En cas de problème, réinstaller complètement
rm -rf .specify/ .github/skills/
npm run speckit:install
```

### Problème : La constitution n'est pas trouvée

**Solution :**
Le message "Constitution not found" peut apparaître mais n'empêche pas le fonctionnement.
Pour ajouter une constitution :

1. Créez `.specify/constitution.md` avec vos principes
2. Ou installez la constitution par défaut :
```bash
npm run speckit:install
# Choisir "Yes" quand on demande d'installer la constitution
```

---

## 📚 Ressources Additionnelles

- [Better Spec Kit Documentation](https://github.com/mattjohns92/better-spec-kits)
- [GitHub Spec Kit (Official)](https://github.com/github/spec-kit)
- [Spec-Driven Development](https://github.com/spec-kit/spec-kit-sdk)

---

## 🎯 Résumé des Commandes Clés

| Action | Commande CLI | Commande Vibe Code | Script npm |
|--------|---------------|---------------------|------------|
| Lancer Spec Kit | `npx better-spec-kit` | N/A | `npm run speckit` |
| Déterminer la portée | N/A | `/speckit.scope` | N/A |
| Concevoir | N/A | `/speckit.design` | N/A |
| Planifier | N/A | `/speckit.plan` | N/A |
| Créer des tâches | N/A | `/speckit.tasks` | N/A |
| Analyser | N/A | `/speckit.analyze` | N/A |
| Implémenter | N/A | `/speckit.implement` | N/A |
| Converger | N/A | `/speckit.converge` | N/A |
| Revue | N/A | `/speckit.review` | N/A |
| Corriger | N/A | `/speckit.remediate` | N/A |
| Status | `better-spec-kit status` | N/A | `npm run speckit:status` |
| Installation | `better-spec-kit install` | N/A | `npm run speckit:install` |
| Mise à jour | `better-spec-kit update` | N/A | `npm run speckit:update` |
| Diagnostic | `better-spec-kit doctor` | N/A | `npm run speckit:doctor` |
| Exporter wiki | `node scripts/export-full-wiki.js` | N/A | `npm run wiki:export` |

---

## ✅ Checklist de Vérification

Avant de commencer à utiliser Spec Kit dans vos chats Vibe Code :

### Installation
- [x] Better Spec Kit est installé (`npm run speckit:status`)
- [x] Les skills sont dans `.github/skills/`
- [x] La constitution existe (`.specify/constitution.md`)
- [x] Les scripts npm sont configurés
- [x] Le projet compile sans erreur (`npm run wiki:export`)

### Configuration
- [ ] La constitution est adaptée à Aetheria & Elysia (vocabulaire, ères, règles)
- [ ] Les ères chronologiques sont clairement définies
- [ ] Les affinités standardisées sont documentées
- [ ] Les champs obligatoires par catégorie sont spécifiés

### Test
- [ ] Test de `/speckit.scope` sur une demande simple
- [ ] Test de `/speckit.quick` sur une correction mineure
- [ ] Vérification que l'export wiki fonctionne après modification

### Optionnel
- [ ] GitHub Copilot est activé (pour une intégration complète)

---

## 📚 Documentation de la Constitution

La constitution (`.specify/constitution.md`) contient maintenant :

✅ **Règles non-négociables** (Canonicité, Cohérence, Qualité)
✅ **Structure des fiches** (champs requis, optionnels)
✅ **Vocabulaire standardisé** (affinités, ères chronologiques)
✅ **Règles techniques** (nommage, format des dates, liens)
✅ **Workflows approuvés** (pour chaque type de travail)
✅ **Interdictions absolues** (ce que l'IA ne doit JAMAIS faire)
✅ **Vérifications obligatoires** (checklist avant validation)
✅ **Exemples concrets** (fiches valides pour chaque catégorie)

**→ C'est LA référence que Spec Kit utilisera pour toutes ses décisions !**

---

**Félicitations !** Votre projet Aetheria & Elysia est maintenant prêt à utiliser GitHub Spec Kit avec Better Spec Kit dans vos chats Vibe Code. 🎉

Commencez par tester avec :
```
/speckit.scope
```

Et demandez à Vibe Code : "Je veux ajouter une nouvelle fiche pour un lieu, peux-tu me guider ?"
