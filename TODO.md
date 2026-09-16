# 📋 TODO - Aetheria & Élysia Wiki
*Dernière mise à jour : 16/09/2026*

---
## 🎨 **Contenu & Lore**
- [ ] **Refaire les noms des personnages** avec une logique cohérente (ex: noms élysiens = sonorités douces/mélodieuses, noms aetheriens = sonorités dures/précises).
- [ ] **Définir les échelles de puissance** pour chaque personnage (ex: Niveau 1-5 pour les pouvoirs mineurs, 6-10 pour les majeurs).
- [ ] **Développer les relations entre personnages** (ex: Elara ↔ Famille de Kaelen, Valerius ↔ Magnolia).
- [ ] **Ajouter des lieux liés aux nouveaux personnages** (ex: manoir d’Elara, route d’Eldrin et Nyx).
- [ ] **Réviser les événements de la chronologie** pour intégrer les nouveaux personnages (ex: "La Rencontre d’Eldrin et Nyx").
- [ ] **Créer des fiches pour les animaux liés à Valerius** (ex: son chat = Magnolia).

---
## 💻 **Technique & Site Web**
- [ ] **Affichage des statistiques** :
  - [ ] Ajouter un compteur de fiches par catégorie sur la page d’accueil.
  - [ ] Ajouter un graphe des affinités (aetheria/elysia/entre-deux).
  - [ ] Afficher les personnages les plus liés.
- [ ] **Améliorer la page d'accueil** :
  - [ ] Ajouter une section "Personnages récents".
  - [ ] Intégrer un système de recherche avancée (par espèce, affinités, etc.).
- [ ] **Corriger les bugs** :
  - [x] Vérifier les liens cassés (`npm run check-links`).
  - [ ] Valider toutes les fiches (`npm run validate` + `node scripts/validate-all-locations.js`).

---
## 📊 **Scripts à Créer/Améliorer**
- [x] **Script de génération de fiches** (`create-characters.js`).
- [x] **Script de validation des localisations** (`validate-all-locations.js`).
- [ ] **Script pour exporter en Markdown** (`export-full-wiki.js` → déjà fait).
- [ ] **Script pour trouver les fiches isolées** (`find-isolated.js`).

---
## 🎯 **Priorités**
1. **Contenu** :
   - [ ] Finaliser les noms des personnages.
   - [ ] Intégrer les nouveaux personnages dans la chronologie.
2. **Technique** :
   - [ ] Exécuter `validate-all-locations.js` pour vérifier les 70 fiches.
   - [ ] Ajouter les statistiques sur le site (Next.js).

---
## 📅 **Idées Futures**
- [ ] Ajouter un système de **tags** pour les fiches (ex: `#astralin`, `#mage`).
- [ ] Créer une **carte interactive** des lieux.
- [ ] Développer un **système de quêtes** pour le wiki.
- [ ] **Traduire le wiki** en anglais.

---
## 🔗 **Ressources Utiles**
- **Créer une fiche** : `node scripts/new-entry.js --categorie [cat] --slug [slug] --nom "[nom]"`
- **Valider les fiches** : `npm run validate`
- **Vérifier les localisations** : `node scripts/validate-all-locations.js`
- **Exporter le wiki** : `node scripts/export-full-wiki.js`