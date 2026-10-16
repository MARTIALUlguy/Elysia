# 📜 Constitution d'Aetheria & Elysia Wiki

**Version:** 1.1  
**Dernière mise à jour:** 2026-10-16  
**Propriétaire:** ulguy  
**Type de projet:** Documentation canonique d'univers fictif

---

## 🎯 Purpose (Mission)

Ce projet est **l'autorité canonique unique** pour l'univers d'Aetheria & Elysia. 
Toute information concernant le panthéon, la chronologie, les personnages, les lieux, 
les institutions et la terminologie doit être validée, documentée et maintenue ici.

**Objectif principal :** Créer une base de connaissances cohérente, vérifiable et immersive.

---

## ⚖️ Principes Fondamentaux (Non-Négociables)

### 1. 🔒 Canonicité Absolue
- **RÈGLE 1 :** Ce wiki est la source de vérité. Aucune autre source ne prime.
- **RÈGLE 2 :** Si une information existe ailleurs et contredit ce wiki, c'est l'autre source qui a tort.
- **RÈGLE 3 :** Toute nouvelle information doit être validée contre les entrées existantes.

### 2. 🔄 Cohérence Totale
- **RÈGLE 4 :** Les dates doivent correspondre à la chronologie établie (voir `content/chronologie/`)
- **RÈGLE 5 :** Les relations entre personnages/lieux/institutions doivent être bidirectionnelles
- **RÈGLE 6 :** Les affinités doivent utiliser le vocabulaire standardisé (voir section Vocabulaire)

### 3. ✍️ Qualité du Contenu
- **RÈGLE 7 :** Chaque fiche doit avoir un `resume` clair et informatif (max 2 phrases)
- **RÈGLE 8 :** Le champ `nom` doit être le nom canonique (pas de surnoms en titre)
- **RÈGLE 9 :** Les `paragraphes` doivent être en français correct, sans fautes
- **RÈGLE 10 :** Les liens (`liens`) doivent pointer vers des fiches existantes

---

## 📋 Structure et Organisation

### Catégories (Ordre Canonique)
1. **🏛️ pantheon** - Divinités, esprits, entités divines
2. **📅 chronologie** - Événements, ères, périodes historiques
3. **👥 personnages** - Individuals (mortels, héros, antagonistes)
4. **🌍 lieux** - Villes, régions, dimensions, bâtiments
5. **🏛️ institutions** - Ordres, guildes, gouvernements, organisations
6. **📖 glossaire** - Termes, concepts, objets non-catégorisés ailleurs

### Structure d'une Fiche (JSON Schema)

```json
{
  "slug": "STRING",           // REQUIRED: identifiant unique, minuscules, tirets
  "categorie": "STRING",      // REQUIRED: pantheon|personnages|lieux|institutions|glossaire|chronologie
  "nom": "STRING",           // REQUIRED: nom canonique
  "resume": "STRING",        // REQUIRED: résumé concis (1-2 phrases)
  "affinite": "STRING",      // REQUIRED: aetheria, elysia, ou entre-deux
  "fiche": {                 // OPTIONAL: champs techniques
    "clé": "valeur"          // Format clé:valeur
  },
  "paragraphes": [           // OPTIONAL: contenu détaillé
    "STRING"
  ],
  "liens": [                // OPTIONAL: liens internes
    "STRING"                 // slugs de fiches liées (sans extension .json)
  ]
}
```

### Champs Obligatoires par Catégorie

| Catégorie | Champs Requiset | Champs Recommandés |
|-----------|-----------------|---------------------|
| pantheon | slug, nom, resume, affinite | fiche (domaine, symbole, attributs) |
| chronologie | slug, nom, resume, affinite, epoque, ordre | fiche (date, lieu, résultat) |
| personnages | slug, nom, resume, affinite | fiche (race, âge, titre), liens |
| lieux | slug, nom, resume, affinite | fiche (type, localisation), liens |
| institutions | slug, nom, resume, affinite | fiche (siège, fondateur, membres) |
| glossaire | slug, nom, resume, affinite | paragraphes |

---

## 📖 Vocabulaire Standardisé

### Affinités (à utiliser dans le champ `affinite`)

**Système d'affinités du projet Aetheria & Élysia :**

| Affinité | Utilisation | Exemples |
|----------|-------------|----------|
| `aetheria` | Tout ce qui est lié au monde d'Aetheria | dieux (Aelion, Ithariel), lieux (Aethergard), institutions (Grand Conseil) |
| `elysia` | Tout ce qui est lié au monde d'Élysia | personnages (Kaelen, Kallista), lieux, événements post-apocalyptiques |
| `entre-deux` | Espaces inter-dimensionnels | Prémisses, Voile |

**⚠️ IMPORTANT :** Utiliser UNIQUEMENT ces trois affinités principales. Aucune autre valeur n'est acceptée sans validation.

---

## ⚡ Règles Techniques

### Nommage des Fichiers
- **Format :** `{slug}.json` où slug est en minuscules
- **Exemples :** `nyx.json`, `bataille-aetheria.json`, `temple-elysia.json`
- **Interdits :** espaces, majuscules, caractères spéciaux (sauf tirets)

### Format des Dates
- **Ères :** Utiliser les noms canoniques (Ère des Origines, etc.)
- **Années :** Format numérique simple (1245, pas "l'an 1245")
- **Périodes :** "1200-1300" ou "~1250"
- **Précision :** Toujours indiquer l'ère correspondante dans le champ `epoque`

### Liens Internes
- **Format :** Tableau de slugs (sans extension .json)
- **Bidirectionnel :** Si A référence B, alors B doit référencer A (quand pertinent)
- **Vérification :** Toujours tester que `node scripts/export-full-wiki.js` fonctionne après modification

### Fiche Technique
- **Clés :** Utiliser des noms clairs et consistants
- **Valeurs :** Courtes et précises
- **Exemple :**
  ```json
  "fiche": {
    "race": "Elfe",
    "age": "342 ans",
    "titre": "Archimage des Arcanes",
    "allégeance": "Ordre des Mages"
  }
  ```

---

## ✅ Workflows Approuvés

### Workflow pour NOUVELLE FICHE
1. **scope** → Identifier le type (feature)
2. **design** → Définir la structure et le contenu
3. **plan** → Lister les étapes (création fichier, champs à remplir)
4. **tasks** → Générer les tâches détaillées
5. **implement** → Créer et remplir le fichier JSON
6. **converge** → Vérifier la cohérence avec les autres fiches
7. **review** → Validation finale

### Workflow pour CORRECTION
1. **scope** → Identifier le type (bug)
2. **clarify** → Préciser le problème exact
3. **tasks** → Lister les corrections nécessaires
4. **implement** → Appliquer les corrections
5. **converge** → Vérifier que le bug est résolu

### Workflow pour MODIFICATION MAJEURE
1. **scope** → Identifier le type (initiative)
2. **design** → Concevoir les changements
3. **plan** → Planifier la migration
4. **analyze** → Analyser les impacts
5. **tasks** → Générer les tâches
6. **implement** → Appliquer les changements
7. **converge** → Vérifier la cohérence globale
8. **review** → Validation complète

### Workflow RAPIDE (pour petits changements)
1. **quick** → Solution directe pour modifications simples

---

## 🚫 Ce que l'IA ne doit JAMAIS faire

### ❌ Interdictions Absolues
- **NE JAMAIS** inventer des informations non sourcées dans le wiki existant
- **NE JAMAIS** modifier une fiche sans vérifier les dépendances (liens)
- **NE JAMAIS** supprimer une fiche sans avis humain
- **NE JAMAIS** changer la chronologie sans vérifier toutes les références
- **NE JAMAIS** utiliser des termes non définis dans le glossaire
- **NE JAMAIS** créer des incohérences avec la constitution

### ❌ Erreurs Fréquentes à Éviter
- Oublier de mettre à jour `CHANGES.md` pour les changements majeurs
- Ne pas tester `npm run wiki:export` après modification
- Créer des liens brisés (vers des fiches non-existantes)
- Utiliser des formats de date incohérents
- Oublier les champs obligatoires

---

## 🔍 Vérifications Obligatoires

Avant toute validation (`review`), vérifier :

1. **Cohérence Chronologique**
   - [ ] Les dates correspondent aux ères définies
   - [ ] Les événements sont dans le bon ordre
   - [ ] Les références temporelles sont cohérentes

2. **Cohérence des Liens**
   - [ ] Tous les liens pointent vers des fiches existantes
   - [ ] Les liens sont bidirectionnels quand pertinent
   - [ ] Pas de liens circulaires

3. **Cohérence des Données**
   - [ ] Les noms canoniques sont utilisés partout
   - [ ] Les affinités sont normalisées
   - [ ] Les fiches techniques sont complètes

4. **Qualité du Contenu**
   - [ ] Le `resume` est clair et informatif
   - [ ] Les `paragraphes` sont bien écrits
   - [ ] Pas de fautes d'orthographe

5. **Validation Technique**
   - [ ] Le JSON est valide (pas de syntax errors)
   - [ ] Le slug correspond au nom de fichier
   - [ ] `node scripts/validate-all-locations.js` s'exécute sans erreur
   - [ ] `node scripts/export-full-wiki.js` fonctionne sans erreur

---

## 📝 Documentation de Référence

- **METHODE_REDACTION.md** - Méthodologie de rédaction
- **CHANGES.md** - Historique des changements majeurs
- **TODO.md** - Travaux en cours et planifiés
- **SPEC_KIT_GUIDE.md** - Guide complet Spec Kit

---

## 🎓 Exemples Concrets

### Exemple de Fiche Valide (Panthéon)
```json
{
  "slug": "aelion",
  "categorie": "pantheon",
  "nom": "Aelion",
  "resume": "Il a façonné la matière et choisit ses Égides parmi les humains déjà nés.",
  "affinite": "aetheria",
  "fiche": {
    "Domaine": "La matière physique",
    "Rôle": "Créateur du monde matériel et de ses lois",
    "Pouvoirs divins": "Création ou désintégration de toute matière à proximité lorsqu'en contrôle de son Égide"
  },
  "paragraphes": [
    "Aelion faisait partie des entités qui habitaient la Trame avant que le Voile ne menace tout...",
    "Avec Ithariel, il a eu une idée : créer un monde peuplé d’êtres radicalement différents des dieux..."
  ],
  "liens": ["la-trame", "le-voile", "ithariel", "maeve", "yvain"]
}
```

### Exemple de Fiche Valide (Personnage)
```json
{
  "slug": "kaelen",
  "categorie": "personnages",
  "nom": "Kaelen",
  "resume": "Astralin de 18 ans venu des ruines d’Élysia, invoqué accidentellement à Aethergard.",
  "affinite": "elysia",
  "fiche": {
    "Âge": "18 ans",
    "Statut": "Astralin",
    "Origine": "Élysia",
    "Pouvoir": "Matière Stellaire, issue de l'Astralithe"
  },
  "paragraphes": [
    "Kaelen a grandi à Élysia, monde en ruines où il combat déjà à 18 ans pour survivre...",
    "Le jour où commence le récit, il est arraché à son monde par une invocation accidentelle..."
  ],
  "liens": ["magnolia-bloodraven", "elysia", "astralithe", "premisses"]
}
```

### Exemple de Fiche Valide (Lieu)
```json
{
  "slug": "premisses",
  "categorie": "lieux",
  "nom": "Les Prémisses",
  "resume": "Un espace entre les dimensions, créé par Maeve pour échapper aux contraintes d’Aetheria.",
  "affinite": "entre-deux",
  "fiche": {
    "Type": "Espace interdimensionnel",
    "Origine": "Créé par Maeve avec ses pouvoirs d’Égide d’Aelion et les conseils d’Yvain",
    "Accès": "Kaelen seul, par contact physique direct"
  },
  "paragraphes": [
    "Les Prémisses ne font partie d’aucune dimension connue...",
    "On y trouve une pleine lune basse et brillante, un sol parfaitement lisse..."
  ],
  "liens": ["maeve", "yvain", "kaelen", "kallista"]
}
```

---

## 📞 Contact et Support

Pour toute question ou clarification sur cette constitution :
- **Propriétaire :** ulguy
- **Projet :** Aetheria & Elysia Wiki
- **Priorité :** La constitution prime sur toute autre directive

---

**Dernière révision :** Cette constitution est vivante. Toute modification doit être :
1. Discutée et validée
2. Documentée dans CHANGES.md
3. Communiquée à tous les contributeurs

*"La cohérence est la clé de l'immersion. Une seule erreur brise la magie."*
