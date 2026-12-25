# Architecture et maintenance

## Du code à la page

1. [App](../src/App.tsx) associe les URL aux pages React et aux composants communs.
2. [Les routes publiques](../src/content/routes.ts) alimentent le serveur de prévisualisation
   et le [rendu serveur](../src/entry-server.tsx). Les fiches proviennent de [servicePages](../src/content/servicePages.ts).
3. [Le build](../scripts/build.mjs) génère les ressources, le HTML, les métadonnées,
   le sitemap et la 404. Le dossier `.prerender/` est temporaire.
4. [Le client](../src/main.tsx) active les pages prérendues. Le serveur Apache
   assure les redirections via [les règles publiques](../public/.htaccess).
   Les [intégrations](INTEGRATIONS.md) fonctionnent séparément du rendu.

## Modifier l’offre

- [Catégories](../src/content/categories.ts) contient les identifiants stables, libellés,
  exemples et conseils du formulaire. Conserver les identifiants des liens déjà diffusés.
  Les choix Autre et Assistance ne correspondent pas à des cartes distinctes.
- [Catalogue](../src/content/services.ts) contient les cartes, tarifs et groupes.
  Choisir une icône dans [Services](../src/pages/Services.tsx). Vérifier aussi les tarifs
  présentés sur les fiches détaillées et les [conditions communes](../src/components/PricingTerms.tsx).
- Pour une nouvelle URL, mettre à jour le routage, les règles Apache et
  [les URL attendues](../scripts/expected-routes.mjs). Ce référentiel de test
  indépendant permet de détecter une suppression accidentelle.
- Adapter les nombres attendus si l’offre évolue, puis lancer `npm run ci`.
  Vérifier la catégorie présélectionnée depuis chaque nouvelle carte.

## Identité et contenus

- Zone d’intervention : `src/components/ServiceArea.tsx` ; conditions de déplacement dans `PRODUCT.md`.
- Couleurs et styles partagés : `src/index.css` et `src/home.css` ; orange de marque `#f56b2a`.
- Conditions tarifaires partagées entre services et contact : `src/components/PricingTerms.tsx`.
- Images livrées : variantes WebP dans `src/assets/optimized/`, sélectionnées selon
  la taille et la densité de l’écran ; favicon dédiée dans `public/favicon.png`.
  `src/assets/logo.png` et `src/assets/hero-workshop-v2.jpg` restent les originaux
  pour les futures déclinaisons ; ils ne sont plus téléchargés par les pages.
- Contexte métier et faits à préserver : [PRODUCT.md](../PRODUCT.md).
- Licence du code : [MIT](../LICENSE).
