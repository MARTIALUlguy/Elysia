# Journal des modifications - Wiki Aetheria & Élysia

*Dernière mise à jour : 16/10/2026*
*Responsable : ulguy / Copilot*

---

## Réorganisation de la chronologie

### [16/10/2026] - CHRONOLOGIE - arcs narratifs
- **Type** : réorganisation
- **Auteur** : Copilot
- **Description** :
  - Fusionné les événements primordiaux, le réveil des dieux, la transgression de Maeve, l'histoire de l'Astralithe et la chute de Kallista en cinq fiches d'arc.
  - Conservé l'invocation de Kaelen comme fiche distincte de l'Ère présente.
  - Ajouté les dates disponibles : activation de l'Astralithe en −23, avènement de Kallista en −16, défaite en −4 et présent en 0.
- **Liens impactés** : ere-primordiale, reveil-des-quatre-dieux, transgression-de-maeve, creation-de-lastralithe, chute-de-kallista, invocation-de-kaelen
- **Notes** : Les fiches détaillées fusionnées ont été retirées après intégration de leur contenu utile. Les événements futurs restent à définir.

---

## Format des entrées

```
### [DATE] - [CATÉGORIE] - [SLUG/FICHIER]
- **Type** : [création|modification|suppression|réorganisation]
- **Auteur** : [nom]
- **Description** : [ce qui a été changé et pourquoi]
- **Liens impactés** : [liste des slugs à mettre à jour]
- **Notes** : [contexte, idées pour la suite]
```

---

## Modifications appliquées - Phase 1 : Fondations

### [30/09/2026] - PANTHEON - la-trame.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** : 
  - Précisé : entité sans conscience, contient toute l'existence
  - Clarifié : rôle des dieux (veillent à son intégrité)
  - Ajouté : fractionnement pour créer dimensions et sceller le Voile
  - Précisé : sur Aetheria, la Trame = la dimension elle-même
  - Ajouté : fragments de Trame = frontières entre dimensions
- **Liens impactés** : le-voile, aetheria, aelion, ithariel, vaereth, nyxthar, etoffe, repli
- **Statut** : ✅ Appliqué

### [30/09/2026] - PANTHEON - aelion.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : histoire pré-Voile, combat, création des dimensions
  - Ajouté : idée avec Ithariel de créer un monde peuplé d'êtres mortels
  - Précisé : monde physique = terrain de jeu pour trouver solution contre Voile
  - Ajouté : sélection des Égides après naissance, grande liberté
  - Corrigé : Maeve déjà amoureuse d'Yvain avant de devenir Égide
  - Ajouté : matière bloquant liens divins (Maeve/Yvain)
  - Ajouté : Hypothèse de Valerius sur Maeve vivante bloquant nouveaux Égides
  - Ajouté : pouvoir divin (créer/désintégrer matière à proximité)
- **Liens impactés** : la-trame, le-voile, ithariel, maeve, yvain, premisses, systeme-des-egides
- **Statut** : ✅ Appliqué

### [30/09/2026] - PANTHEON - ithariel.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : histoire pré-Voile, combat, création dimensions
  - Précisé : forge les âmes, cherche LA réponse contre Voile
  - Ajouté : crée âmes des Égides (sauf Aelion) avec pouvoirs divins incrustés
  - Ajouté : observe humains et maîtrise de l'Étoffe
  - Précisé : veut rendre chaque humain unique par conception
  - Ajouté : pouvoir divin (modifier nature profonde des âmes, créer nouveaux êtres)
- **Liens impactés** : la-trame, le-voile, aelion, vaereth, nyxthar, etoffe, systeme-des-egides
- **Statut** : ✅ Appliqué

### [30/09/2026] - PANTHEON - vaereth.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : histoire pré-Voile, combat, scellement du Voile
  - Précisé : après création matière/âmes, a tout relié
  - Ajouté : liens = toile du destin et limites des âmes
  - Précisé : crainte qu'humanité sans limite = nouveau Voile
  - Ajouté : hostilité envers Maeve
  - Ajouté : pouvoir divin (modifier liens/limites, couper lien corps/âme, créer lien d'obéissance)
- **Liens impactés** : la-trame, le-voile, aelion, ithariel, nyxthar, maeve, yvain, premisses, egide-de-vaereth, systeme-des-egides
- **Statut** : ✅ Appliqué

### [30/09/2026] - PANTHEON - nyxthar.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : histoire pré-Voile, combat, scellement du Voile
  - Ajouté : a vu que 3 autres dieux prenaient trop à la Trame
  - Précisé : créa temps et mort pour équilibre
  - Ajouté : comprend peur humaine de mourir, rend derniers instants moins pénibles
  - Ajouté : pouvoir divin (anéantir âmes autour, renvoyer dans Trame, stopper perception du temps)
- **Liens impactés** : la-trame, le-voile, aelion, ithariel, vaereth, repli, systeme-des-egides
- **Statut** : ✅ Appliqué

### [30/09/2026] - GLOSSAIRE - etoffe.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : substance contenant âme, pas simple énergie
  - Précisé : vient de Trame, modifiée par chaque âme = unique
  - Précisé : force vitale, ne prend forme que par volonté et sorts
  - Ajouté : cycle naturel (aura imperceptible → recharge via Trame)
  - Corrigé : pas de "texture" mais une nature différente
  - Supprimé : exemples sur Magnolia
  - Supprimé : référence à fiole
- **Liens impactés** : ithariel, la-trame, coupe, derivation, aetheria
- **Statut** : ✅ Appliqué

### [30/09/2026] - GLOSSAIRE - derivation.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : processus de lancement de sort
  - Ajouté : chaque Étoffe unique → chaque dérivation unique
  - Ajouté : 3 principes (renforcement, émission, altération)
  - Précisé : personnelle, apprentissage solitaire
  - Ajouté : exception ligne directrice (sort de Coupe analysé, standardisé)
- **Liens impactés** : etoffe, coupe, ligne-directrice
- **Statut** : ✅ Appliqué

### [30/09/2026] - GLOSSAIRE - coupe.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : sort innée de l'âme
  - Précisé : révélation progressive par pratique et chance
  - Ajouté : Égides = Coupe fixe dès désignation
  - Corrigé : âme normale = 1 Coupe seulement
  - Ajouté : cas multiple Coupes = Coupe classique + Coupe divine
- **Liens impactés** : derivation, etoffe, piece-entiere, systeme-des-egides, ithariel
- **Statut** : ✅ Appliqué

### [30/09/2026] - GLOSSAIRE - piece-entiere.json
- **Type** : réécriture complète
- **Auteur** : Mistral Vibe
- **Description** :
  - Réécrit : sommum de la Coupe
  - Précisé : quand faire et être ne font plus qu'un
  - Précisé : impossible à reproduire/atteindre consciemment
  - Précisé : puissance extrême, état bref
  - Supprimé : référence à fiole
- **Liens impactés** : coupe, etoffe, derivation, repli
- **Statut** : ✅ Appliqué

### [30/09/2026] - INSTITUTIONS - systeme-des-egides.json
- **Type** : création
- **Auteur** : Mistral Vibe
- **Description** :
  - Créé : fiche complète du système
  - Précisé : pont entre monde matériel et Trame
  - Ajouté : sélection différente pour Aelion (choix après naissance)
  - Ajouté : autres dieux = âmes spéciales dès naissance (Ithariel forge)
  - Ajouté : vie à Luminia, cœur des célébrations
  - Ajouté : devoirs de surveillance variés
  - Ajouté : pouvoirs par dieu (Aelion: créer matières, Ithariel: créer âmes, Vaereth: lire/créer liens, Nyxthar: renvoyer âme/altérer temps)
- **Liens impactés** : aelion, ithariel, vaereth, nyxthar, la-trame, luminia, maeve, egide-de-vaereth
- **Statut** : ✅ Appliqué

### [30/09/2026] - GLOSSAIRE - fiole.json
- **Type** : suppression
- **Auteur** : Mistral Vibe
- **Description** : Fichier supprimé comme demandé (concept intégré à etoffe.json)
- **Impact** : Toutes les références à "fiole" dans autres fiches à mettre à jour
- **Statut** : ✅ Supprimé

---

## Index des fiches à revoir (après Phase 1)

### ⚠️ À CORRIGER (références à "fiole" à remplacer)
- [ ] glossaire/astralithe.json (2 occurrences)
- [ ] glossaire/entretissage.json (1 occurrence)
- [ ] lieux/aetheria.json (1 occurrence)
- [ ] chronologie/apprentissage-et-progres.json (2 occurrences + lien)
- [ ] personnages/egide-de-vaereth.json (1 occurrence)
- [ ] glossaire/repli.json (3 occurrences + lien)
- [ ] personnages/magnolia-bloodraven.json (2 occurrences + lien)

### Priorité Moyenne (cohérence narrative)
- [ ] personnages/maeve.json (durée d'exil : 221 ans ? à vérifier avec chronologie)
- [ ] lieux/elysia.json (à harmoniser avec aetheria.json)

### Priorité Basse (détails)
- [ ] Vérifier tous les liens internes (slugs référencés existants)
- [ ] Uniformiser le style des résumés
- [ ] Vérifier la cohérence des dates/ordres chronologiques

---

## Modifications techniques

### [06/10/2026] - TECHNIQUE - StatsBlock.tsx
- **Type** : correction
- **Auteur** : Mistral Vibe
- **Description** :
  - Corrigé les cercles de stats coupés en augmentant viewBox de 80x80 à 88x88
  - Déplacé centre des cercles de (40,40) à (44,44)
  - Mis à jour normalisation des stats de l'échelle 1-10 à 0-100
  - Remplacé tableau STAT_COLORS par fonction getStatColor dynamique

### [06/10/2026] - TECHNIQUE - Todos les personnages JSON
- **Type** : normalisation
- **Auteur** : Mistral Vibe
- **Description** :
  - Supprimé le champ "statistiques" de tous les personnages (25 fichiers)
  - Uniformisé sur le champ "stats" avec 6 stats : force, vitesse, intelligence, endurance, puissance, controle
  - Converti valeurs de l'échelle 1-10 à 0-100

### [06/10/2026] - TECHNIQUE - LinkedText.tsx
- **Type** : correction majeure
- **Auteur** : Mistral Vibe
- **Description** :
  - Remplacé approche regex + split par approche itérative robuste
  - Corrigé gestion des word boundaries avec apostrophes (ex: "L'Astralithe")
  - Utilisation de toutes les variantes de noms de la map (normalisés, sans apostrophes, etc.)
  - Ajout gestion des chevauchements de matches (garde le match le plus long)
  - Correction du problème de liens non cliquables sur les pages personnages
  - Fix TypeScript : remplacé JSX.Element par ReactNode pour compatibilité
- **Note** : Le déploiement du commit 1f92ffc a échoué (erreur JSX), commit 26111f3 corrige le problème

### [06/10/2026] - TECHNIQUE - lib/types.ts
- **Type** : mise à jour
- **Auteur** : Mistral Vibe
- **Description** :
  - Mis à jour commentaire du type Stats : échelle 0-100 au lieu de 1-10

---

## Idées en attente

- Créer une fiche "fragment de mana" pour expliquer l'impureté de Magnolia
- Développer la fiche le-voile.json (domaine, nature)
- Clarifier la relation entre Trame, Voile, Prémisses
- Ajouter une fiche "chute de Kallista" pour détailler l'affrontement avec Kaelen
