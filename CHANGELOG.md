# Changelog - Aetheria & Élysia Wiki

*Fichier de suivi des modifications apportées au wiki*
*Dernière mise à jour : 08/10/2026*

---

## 📅 Format des Entries

```
### [Date] - [Catégorie] - [Action]
- **Fichier** : [nom du fichier]
- **Modifications** : [description détaillée des changements]
- **Raison** : [pourquoi cette modification a été faite]
- **Validation** : [✅ validé | ⚠️ à vérifier | ❌ à corriger]
```

---

## 🔄 Modifications Récentes

### 08/10/2026 - Correction et Harmonisation - Phase 1

#### 1. Correction des Interprétations Non Établies

- **Fichier** : `pantheon/aelion.json`
- **Modifications** : 
  - Remplacement de `"Certains voyaient là une menace pour leur contrôle sur les humains, d’autres une piste contre le Voile."` 
  - par `"Les autres dieux ont réagi de manières variées."`
- **Raison** : Éviter les interprétations des pensées des dieux (règle : ne pas inventer les émotions/intentions)
- **Validation** : ✅

- **Fichier** : `pantheon/vaereth.json`
- **Modifications** : 
  - Remplacement de `"Vaereth a vu là une faille dans l’ordre qu’il avait construit."` 
  - par `"Cela a créé une faille dans l’ordre qu’il avait construit."`
- **Raison** : Éviter l'interprétation de ce que Vaereth "a vu"
- **Validation** : ✅

#### 2. Correction des Structures en 3 Éléments

- **Fichier** : `glossaire/derivation.json`
- **Modifications** : 
  - Reformulation du paragraphe sur les principes de la dérivation
  - Suppression de la structure "trois principes fondamentaux"
  - Remplacement par une formulation plus naturelle
- **Raison** : Éviter les structures systématiques en trois éléments (règle de style)
- **Validation** : ✅

#### 3. Correction des Contradictions avec le Lore

- **Fichier** : `lieux/premisses.json`
- **Modifications** : 
  - Correction majeure : Yvain est **mort** sur Élysia, mais son âme réside dans les Prémisses
  - Remplacement de `"À la mort d’Yvain, son âme a été ramenée dans les Prémisses où elle a erré sans but"`
  - par `"À la mort de son corps sur Élysia, Yvain a transféré son âme dans les Prémisses avant que celle-ci ne puisse retourner à la Trame. Grâce à la puissance de son Étoffe et à son isolement du fragment de Trame d’Élysia, il y a conservée sa conscience et développé de nouveaux pouvoirs."`
  - Correction de la faute de conjugaison : `"réfléchis"` → `"réfléchit"`
  - Correction du lien : `"il est capable d’aller et de sortir"` → `"il est capable d’y aller et d’en sortir"`
  - Correction de la mutation : `"ne subsiste que si l’Astralin est dans les Prémisses"` → `"ne subsiste que tant qu’il reste dans les Prémisses"`
- **Raison** : Cohérence avec le lore (Yvain est mort mais son âme est dans les Prémisses)
- **Validation** : ✅

#### 4. Correction des Erreurs Factuelles

- **Fichier** : `lieux/elysia.json`
- **Modifications** : 
  - Remplacement de `"l’Égide Kallista"` par `"Kallista"`
- **Raison** : Kallista n'a jamais été Égide, c'est l'Impératrice d'Élysia
- **Validation** : ✅

#### 5. Correction des Fautes de Frappes et Accords

- **Fichier** : `personnages/kaelen.json`
- **Modifications** : 
  - Correction de la faute de frappe : `"corps en Astralithe"` → `"corps d’Astralithe"`
  - Mise à jour de l'objectif : Clarification que Kaelen, Magnolia, Valerius et Draken cherchent ensemble à ouvrir un portail
  - Remplacement de `"Valerius cherche désormais"` par `"Avec Magnolia, Valerius et Draken, ils cherchent à ouvrir un portail depuis les Prémisses vers Élysia, sans savoir que l’influence d’Yvain sur cet espace pourrait les mener ailleurs."`
- **Raison** : Correction des erreurs et clarification du lore
- **Validation** : ✅

- **Fichier** : `pantheon/le-voile.json`
- **Modifications** : 
  - Suppression de la redondance : `"la Trame elle-même"` → `"la Trame"`
- **Raison** : Éviter les répétitions inutiles
- **Validation** : ✅

---

## 📊 Statistiques des Modifications

| Catégorie | Fichiers Modifiés | Fichiers Validés | Fichiers à Corriger |
|-----------|------------------|------------------|---------------------|
| Pantheon  | 4 (aelion, vaereth, nyxthar, le-voile, ithariel) | 5 | 0 |
| Glossaire | 4 (etoffe, coupe, piece-entiere, derivation) | 4 | 0 |
| Lieux     | 3 (aetheria, elysia, premisses) | 3 | 0 |
| Personnages | 1 (kaelen) | 1 | 0 |
| Institutions | 1 (systeme-des-egides) | 1 | 0 |
| **Total** | **13** | **14** | **0** |

---

## 🎯 Pages de la Première Phase

### ✅ Déjà Modifiées et Validées
- [x] la-trame.json
- [x] aelion.json (corrigé)
- [x] ithariel.json
- [x] nyxthar.json
- [x] vaereth.json (corrigé)
- [x] etoffe.json
- [x] coupe.json
- [x] piece-entiere.json
- [x] derivation.json (corrigé)
- [x] systeme-des-egides.json
- [x] aetheria.json
- [x] elysia.json (corrigé)
- [x] kaelen.json (corrigé)
- [x] le-voile.json (corrigé)
- [x] premisses.json (corrigé)

### 📝 À Créer/Modifier (Phase 1 Complète)
Aucune - Toutes les pages de la première phase ont été traitées.

---

## 🔄 Prochaines Étapes (Phase 2)

### Ordre Recommandé pour les Pages Restantes

1. **Voile** (pantheon/le-voile.json) - ✅ Déjà créé et corrigé
2. **Prémisses** (lieux/premisses.json) - ✅ Déjà créé et corrigé
3. **Aetheria** (lieux/aetheria.json) - ✅ Déjà créé
4. **Élysia** (lieux/elysia.json) - ✅ Déjà créé et corrigé

**Note** : Toutes les pages de la première phase ont été créées. Les corrections ont été appliquées pour respect du canon et du style.

---

## 📝 Méthodologie de Suivi

Pour chaque modification future :
1. **Documenter** la modification dans ce fichier avant de l'appliquer
2. **Valider** avec l'utilisateur si nécessaire
3. **Appliquer** la modification dans le fichier concerné
4. **Vérifier** avec les scripts de validation
5. **Mettre à jour** le statut dans ce changelog

---

## 🔍 Vérifications à Effectuer

- [ ] Exécuter `npm run validate` pour valider toutes les fiches
- [ ] Exécuter `node scripts/validate-all-locations.js` pour vérifier les localisations
- [ ] Vérifier que tous les liens entre les fiches sont valides
- [ ] S'assurer que le style est cohérent sur toutes les pages

---

## 📌 Notes

- Les modifications sont appliquées directement dans les fichiers JSON
- Chaque modification est documentée ici pour traçabilité
- Les corrections de style et de canon sont prioritaires
- Les questions sur le lore sont posées à l'utilisateur avant toute modification incertaine
