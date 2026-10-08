# Méthode de Rédaction Globale pour le Wiki Aetheria & Élysia

*Dernière mise à jour : 08/10/2026*

---

## 📜 Principes Fondamentaux

### 1. **Style Global**
Le wiki doit avoir un style **naturel, immersif et humain**, comme s'il avait été écrit par l'auteur de l'univers lui-même. 
**Ne pas** ressembler à :
- Un texte généré par IA
- Une encyclopédie fantasy classique
- Une fiche de RPG
- Un résumé télégraphique

**Objectif** : Donner l'impression que le monde existe déjà et que le texte vient simplement le documenter.

---

## ✍️ Règles de Style

### **Structure**
- Conserver un **court résumé de cadre** au début de chaque page (1-2 phrases max) quand c'est pertinent
- Privilégier des **paragraphes développés** (plusieurs phrases par idée) plutôt qu'une succession de petits paragraphes
- Une idée importante peut être développée sur plusieurs phrases avant de passer à la suivante

### **Phrases**
- **Naturelles** : éviter les formulations artificielles
- **Rythme varié** : alterner phrases courtes et longues
- **Pas de phrases systématiquement très courtes** (sauf pour l'impact)
- **Éviter** :
  - Les structures en trois éléments systématiques (« X, Y et Z »)
  - Les oppositions artificielles (« d'un côté / de l'autre », « non pas X, mais Y »)
  - Les formulations génériques de fantasy : « rôle essentiel », « équilibre cosmique », « terrain de jeu infini », « piste prometteuse », « responsabilité immense », « capacités uniques »
  - Les introductions et conclusions de paragraphe trop parfaites

### **Clarté & Précision**
- Ne pas répéter une information sous plusieurs formulations
- Ne pas réexpliquer ce que le lecteur vient de comprendre grâce au contexte
- Éviter les redondances
- Privilégier le **vocabulaire propre à l'univers** plutôt que des termes génériques

---

## 🎭 Règles sur les Personnages et le Lore

### **Personnages**
**NE PAS** dire systématiquement au lecteur **ce qu'un personnage est**.
**PRÉFÉRER** montrer **comment il agit**.

Exemples :
- ❌ « Aelion est un dieu curieux et libre »
- ✅ « Aelion a eu l'idée avec Ithariel de créer un monde peuplé d'entités différentes... Il a l'habitude de laisser beaucoup de liberté pour ses égides »

La personnalité doit ressortir **uniquement** de :
- Ses décisions
- Ses relations avec les autres
- Ses actions concrètes

### **Lore**
- **NE JAMAIS** inventer ou déduire :
  - Les émotions d'un personnage
  - Ses intentions
  - Ses motivations
  - Ses opinions
  - Les réactions d'autres personnages ou factions
  - Les raisons précises derrière une décision
  - Des événements ou conséquences non établis

- **Conserver le mystère** quand le lore le permet :
  - Présenter des croyances comme des croyances
  - Garder des interprétations comme des hypothèses
  - Ne pas tout expliquer immédiatement

- **Distinguir strictement** :
  - **Ce qui est établi** dans le lore (faits)
  - **Ce qui est interprétation** (hypothèses, croyances)

### **Hiérarchie des Priorités**
1. **Canon établi** (le plus important)
2. **Cohérence** avec les autres pages
3. **Clarté** de l'information
4. **Style naturel**
5. **Élégance littéraire** (le moins important)

> ⚠️ **L'élégance ne doit JAMAIS passer avant la fidélité au lore.**

---

## 📝 Structure des Fiches

### **Fiche Standard**
```json
{
  "slug": "nom-en-minuscules",
  "categorie": "pantheon|glossaire|lieux|personnages|institutions",
  "nom": "Nom complet avec majuscules et apostrophes typographiques",
  "resume": "Une phrase courte et claire résumant le sujet",
  "affinite": "aetheria|elysia|entre-deux",
  "fiche": {
    "Domaine/Type/Nature": "valeur",
    "Rôle": "valeur",
    ...
  },
  "paragraphes": [
    "Premier paragraphe développant le concept...",
    "Deuxième paragraphe avec une autre idée..."
  ],
  "liens": ["slug1", "slug2"]
}
```

### **Contenu des Paragraphes**
- **Premier paragraphe** : Introduction du concept/sujet
- **Paragraphes suivants** : Développement des idées principales, une par paragraphe
- **Dernier paragraphe** : Informations complémentaires ou conséquences

---

## 🔄 Règles Spécifiques par Catégorie

### **Pantheon (Dieux)**
- **Toujours** utiliser **ils/elle** (les dieux sont asexués mais on utilise les pronoms genrés en français)
- **Montrer** leur philosophie à travers leurs actions, pas en la décrivant
- **Ne pas** :
  - Expliquer leurs émotions
  - Inventer leurs motivations
  - Décrire leur personnalité directement

### **Glossaire (Concepts)**
- **Définir** le concept de manière claire et précise
- **Expliquer** son fonctionnement et ses implications
- **Éviter** les exemples trop longs ou inutiles
- **Lier** aux autres concepts du wiki

### **Lieux**
- **Décrire** l'endroit physiquement et culturellement
- **Expliquer** son importance dans l'univers
- **Mentionner** les événements historiques qui y sont liés
- **Ne pas** se limiter à une description géographique

### **Personnages**
- **Présenter** leur histoire et leurs actions
- **Montrer** leur personnalité à travers leurs choix
- **Éviter** :
  - Les analyses psychologiques
  - Les interprétations de leurs émotions
  - Les descriptions physiques inutiles (sauf si pertinent pour le lore)

### **Institutions**
- **Expliquer** leur rôle et leur fonctionnement
- **Décrire** leur place dans la société
- **Donner** une dimension **culturelle, historique et politique**
- **Ne pas** transformer en simple fiche de RPG

---

## ⚠️ Erreurs à Éviter Absolument

### **Erreurs de Canon**
- ❌ Inventer des informations non établies
- ❌ Changer des faits établis
- ❌ Ajouter des émotions ou intentions non confirmées
- ❌ Créer des incohérences entre les pages

### **Erreurs de Style**
- ❌ Phrases trop courtes systématiquement
- ❌ Structures en trois éléments systématiques
- ❌ Formulations génériques de fantasy
- ❌ Répétitions d'informations
- ❌ Explications redondantes

### **Erreurs de Forme**
- ❌ Fautes d'orthographe ou de grammaire
- ❌ Accords incorrects
- ❌ Ponctuation incorrecte
- ❌ Guillemets typographiques non fermés

---

## ✅ Checklist avant Validation

Pour chaque fiche créée ou modifiée, vérifier :

- [ ] **Canon** : Toutes les informations sont-elles établies dans le lore ?
- [ ] **Cohérence** : La fiche est-elle cohérente avec les autres pages ?
- [ ] **Clarté** : Le texte est-il compréhensible ?
- [ ] **Style** : Le style est-il naturel et immersif ?
- [ ] **Orthographe** : Pas de fautes d'orthographe, grammaire ou ponctuation ?
- [ ] **Liens** : Tous les liens mentionnés existent-ils ?
- [ ] **Format** : Le JSON est-il valide ?

---

## 📚 Ressources et Outils

### **Validation**
- `npm run validate` : Valider toutes les fiches
- `node scripts/validate-all-locations.js` : Vérifier les localisations

### **Création de Fiches**
- `node scripts/new-entry.js --categorie [cat] --slug [slug] --nom "[nom]"`

### **Export**
- `node scripts/export-full-wiki.js` : Exporter le wiki complet

---

## 🎯 Processus de Travail

1. **Recevoir** les informations du lore de l'utilisateur
2. **Vérifier** la cohérence avec le canon établi
3. **Poser des questions** si des zones d'ombre subsistent
4. **Écrire** la fiche en respectant toutes les règles ci-dessus
5. **Relire** la fiche pour vérifier :
   - Le canon
   - La cohérence
   - Le style
   - L'orthographe
6. **Appliquer** les modifications directement dans les fichiers
7. **Valider** avec les scripts disponibles

---

## 📌 Notes Importantes

- **Ne jamais** modifier le canon établi sans validation de l'utilisateur
- **Toujours** respecter les directives de style même si cela rend le texte moins « joli »
- **Privilégier** la précision à l'élégance littéraire
- **Conserver** une part de mystère quand le lore le permet
- **Documenter** toutes les modifications dans le fichier CHANGELOG.md

---

## 🔗 Fichiers de Référence

- `TODO.md` : Liste des tâches à accomplir
- `CHANGELOG.md` : Historique des modifications (à créer)
- Ce fichier : `METHODE_REDACTION.md` : Méthodologie de rédaction
