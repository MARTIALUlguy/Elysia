# 📁 Dossier .specify - Configuration Spec Kit

Ce dossier contient la configuration de **Better Spec Kit** pour le projet Aetheria & Elysia Wiki.

## 📄 Fichiers Principaux

### constitution.md
**La constitution est le cœur du système Spec Kit.**

C'est ce fichier qui définit :
- ✅ Les règles non-négociables du projet
- ✅ La structure des fiches JSON
- ✅ Le vocabulaire standardisé (affinités, ères)
- ✅ Les workflows approuvés
- ✅ Ce que l'IA ne doit JAMAIS faire
- ✅ Les vérifications obligatoires

**⚠️ IMPORTANT :** Lire et adapter ce fichier **AVANT** d'utiliser Spec Kit dans Vibe Code.

### config.json
Configuration technique pour Better Spec Kit :
- Nom du projet
- Type de projet
- Catégories
- Structure des entrées
- Workflows par défaut

### better-spec-kit.json
Métadonnées d'installation :
- Version installée
- Date d'installation
- Status des composants

## 🚀 Utilisation

### Dans Vibe Code
Utilisez ces commandes dans vos chats :

```
/speckit.scope      - Déterminer le type de travail
/speckit.design     - Concevoir une solution
/speckit.plan       - Créer un plan
/speckit.tasks      - Générer des tâches
/speckit.implement  - Implémenter
/speckit.converge   - Vérifier la complétude
/speckit.review     - Revue finale
/speckit.remediate   - Corriger les problèmes
/speckit.quick      - Solution rapide (pour petits changements)
```

### En ligne de commande

```bash
# Vérifier le status
npm run speckit:status

# Tester la configuration
npm run speckit:test

# Réinstaller/Mettre à jour
npm run speckit:install
npm run speckit:update

# Interface interactive
npm run speckit
```

## 📖 Documentation

- **SPEC_KIT_GUIDE.md** - Guide complet d'utilisation
- **scripts/test-speckit.js** - Script de test

## ⚠️ Notes Importantes

1. **Better Spec Kit vs GitHub Spec Kit Officiel**
   - Cette installation utilise `better-spec-kit` (v0.5.6), un package communautaire
   - L'outil officiel GitHub utilise des commandes légèrement différentes
   - Better Spec Kit fonctionne avec n'importe quel IA (pas seulement Copilot)
   - Il offre un workflow plus complet (Converge, Review, Remediate)

2. **Constitution Prioritaire**
   - La constitution prime sur toutes autres directives
   - L'IA doit la respecter absolument
   - Toute modification doit être discutée et validée

3. **Test Avant Utilisation**
   - Tester d'abord sur une petite fiche avec `/speckit.quick`
   - Vérifier que `node scripts/export-full-wiki.js` fonctionne après modification
   - Nettoyer les fiches de test après validation

## 🎯 Workflow Recommandé

Pour un **nouveau contenu** :
```
scope → design → plan → tasks → implement → converge → review
```

Pour une **correction simple** :
```
scope → quick
```

Pour une **modification majeure** :
```
scope → design → plan → tasks → analyze → implement → converge → review
```

---

**"La cohérence crée l'immersion. Une seule erreur brise la magie."**
