# Méthodologie de Rédaction pour le Wiki Aetheria & Élysia

*Dernière mise à jour : 06/10/2026*
*Version : Finale (après itérations de raffinement)*

---

## 📜 Principes Fondamentaux

### Ordre des Priorités (absolu)
1. **Canon établi** — Ne jamais inventer, déduire ou interpréter comme fait
2. **Cohérence** — Avec les autres pages du wiki
3. **Clarté** — Le lecteur doit comprendre
4. **Style naturel** — Comme écrit par l'auteur de l'univers
5. **Élégance** — Ne vient qu'en dernier

> **Règle d'or** : *L'élégance ne doit jamais passer avant la fidélité au lore.*

---

## ✍️ Règles de Style

### Structure de Base
- **Résumé** : 1-2 phrases en haut de page pour cadrer le sujet
- **Section "fiche"** : Tableau avec informations factuelles CANONIQUES uniquement
- **Paragraphes** : Développés (3-5 phrases minimum par idée), avec rythme varié
- **Liens** : Toujours en bas, liste plate

### À Faire
✅ **Phrases naturelles** : Alterner courtes et longues
✅ **Vocabulaire de l'univers** : Privilégier "Étoffe", "Trame", "Repli" plutôt que termes génériques
✅ **Montrer par les actes** : "Il a laissé Maeve libre" > "Il était libre d'esprit"
✅ **Conserver le mystère** : "On ne sait pas comment" > "C'est un mystère insondable"
✅ **Transitions fluides** : Lier les idées naturellement
✅ **Variété de rythme** : Éviter la monotonie

### À Éviter Absolument
❌ **Interprétations présentées comme faits** : 
- "Il appréciait son refus des contraintes" (sauf si établi dans le lore)
- "Il était fasciné" (sauf citation directe)
- "Cela l'a profondément dérangé"

❌ **Structures systématiques** :
- "X, Y et Z"
- "d'un côté / de l'autre"
- "non pas X, mais Y"

❌ **Formulations génériques de fantasy** :
- "rôle essentiel"
- "équilibre cosmique"
- "terrain de jeu infini"
- "piste prometteuse"
- "responsabilité immense"
- "capacités uniques"
- "destinée à"
- "dépassant l'imagination"

❌ **Phrases trop courtes systématiques** :
- "Il a fait ça. Puis ça. Ensuite ça." (sauf pour rythme intentionnel)

❌ **Réexpliquer l'évidence** :
- "C'est pour ça que..." quand le lecteur a déjà compris
- "On comprend donc que..." 

❌ **Style "fiche RPG"** :
- "Rôle : ... / Pouvoirs : ... / Statistiques : ..."
- Transformer les dieux en liste de compétences

❌ **Ajout de lore non établi** :
- Ne JAMAIS inventer des émotions, motivations, opinions
- Ne JAMAIS déduire des raisons derrière des décisions
- Ne JAMAIS inventer des événements ou conséquences

---

## 🎭 Règles Spécifiques aux Personnages

### Dieux et Entités
- **Ne pas décrire leur personnalité** → La montrer par leurs actions
  - ❌ "Aelion est un dieu libre et aventurier"
  - ✅ "Aelion a choisi Maeve après sa naissance et l'a laissée libre"

- **Ne pas expliquer leurs motivations** → Les suggérer par les faits
  - ❌ "Il a créé le monde pour trouver une solution contre le Voile"
  - ✅ "Avec Ithariel, il a eu l'idée de créer un monde peuplé d'êtres mortels, capables de pensées différentes"

### Humains et Égides
- **Respecter les faits établis** dans les fiches personnages
- **Ne pas inventer de relations** non mentionnées
- **Ne pas inventer de pouvoirs** non confirmés

---

## 📝 Règles de Contenu

### Canon vs Interprétation
| **À FAIRE** | **À ÉVITER** |
|-------------|--------------|
| Faits établis dans le lore | Deductions non confirmées |
| "Maeve a cédé du pouvoir à Yvain" | "Maeve aimait Yvain plus que tout" |
| "Valérius pense que..." (si établi) | "Valérius doit être inquiet" |
| Hypothèses présentées COMME hypothèses | Hypothèses présentées comme faits |

### Section "fiche"
- **Contenu** : UNIQUEMENT des informations **explicitement établies** dans le lore
- **Format** : Clé-Valeur, phrases courtes et factuelles
- **Exemple valide** :
  ```json
  "fiche": {
    "Domaine": "La matière physique",
    "Rôle": "Créateur du monde matériel et de ses lois",
    "Pouvoirs divins": "Création ou désintégration de matière à proximité lorsqu'en contrôle de son Égide"
  }
  ```
- **Exemple invalide** :
  ```json
  "fiche": {
    "Domaine": "La matière physique",
    "Personnalité": "Libre et innovant",  // ← Interprétation
    "Motivation": "Trouver une solution contre le Voile"  // ← Deduction
  }
  ```

---

## 🧩 Cohérence et Liens

### Vérifications Obligatoires
- [ ] Tous les **slugs référencés** dans "liens" existent
- [ ] Les **faits** ne contredisent pas d'autres pages
- [ ] Le **vocabulaire** est consistant avec le reste du wiki
- [ ] Les **dates/ordres chronologiques** sont cohérents

### Gestion des Références
- Quand une information change dans une page, **mettre à jour toutes les pages qui la référencent**
- Vérifier avec `grep` avant de valider une modification majeure

---

## 📋 Checklist de Validation

Avant de valider une fiche :

1. **Canon**
   - [ ] Aucune information inventée
   - [ ] Aucune interprétation présentée comme fait
   - [ ] Les faits contredisent-ils d'autres pages ?

2. **Style**
   - [ ] Paragraphes développés (3-5 phrases par idée)
   - [ ] Rythme varié (courtes/longues)
   - [ ] Pas de structures en "X, Y et Z"
   - [ ] Pas de formulations génériques de fantasy
   - [ ] Vocabulaire propre à l'univers

3. **Structure**
   - [ ] Résumé clair en haut
   - [ ] Section "fiche" avec infos canoniques
   - [ ] Paragraphes logiques et fluides
   - [ ] Liens vérifiés et existants

4. **Cohérence**
   - [ ] Liens internes valides
   - [ ] Pas de contradiction avec le lore existant
   - [ ] Style homogène avec les autres pages

---

## 🎯 Processus de Rédaction

### Pour une nouvelle fiche
1. **Recueillir** toutes les informations canoniques existantes
2. **Structurer** : résumé → fiche → paragraphes → liens
3. **Écrire** les paragraphes en montrant par les faits
4. **Vérifier** : canon, style, cohérence, liens
5. **Valider** avec la checklist ci-dessus

### Pour une modification
1. **Identifier** exactement ce qui doit changer
2. **Vérifier** l'impact sur les autres fiches
3. **Modifier** en respectant le style
4. **Mettre à jour** les références croisées
5. **Valider** avec la checklist

---

## 📚 Exemples Concrets

### ❌ À ÉVITER
```
"Aelion est le dieu de la matière, un être libre et innovant qui a eu l'idée géniale de créer un monde pour vaincre le Voile. Il est fasciné par les humains et leur capacité à penser différemment des dieux. C'est pour ça qu'il a façonné les montagnes, les océans et les roches, créant ainsi un terrain de jeu infini pour l'humanité."
```

### ✅ CORRECT
```
"Aelion faisait partie des entités de la Trame avant le Voile. Avec Ithariel, il a eu une idée : créer un monde peuplé d’êtres mortels, capables de pensées que l’immortalité divine ne permettrait jamais. Pendant qu’Ithariel forgeait les âmes, Aelion a façonné la matière : les roches, les montagnes, les océans, tout ce qui possède un poids, une forme. Puis il a laissé ce monde évoluer."
```

---

## 🔍 Outils et Commandes Utiles

```bash
# Chercher toutes les références à un terme
grep -r "fiole" content/

# Vérifier les liens cassés
npm run check-links

# Valider toutes les fiches
npm run validate
node scripts/validate-all-locations.js
```

---

## 📌 Notes Finales

- **En cas de doute** : Ne pas ajouter l'information. La laisser de côté ou la présenter comme hypothèse.
- **Style > Perfection** : Mieux vaut une phrase simple et claire qu'une phrase "belle" mais ambiguë ou incorrecte.
- **Itérations** : Une fiche peut nécessiter plusieurs passes pour être parfaite. C'est normal.
- **Feedback** : Toujours se demander : "Est-ce que ça sonne comme écrit par l'auteur de l'univers ?"

---

*Ce document est évolutif. Mettre à jour au fur et à mesure des ajustements méthodologiques.*
