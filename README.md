# Mon Coin PC

Site vitrine de Mon Coin PC : services et tarifs, informations pratiques et demande de devis.
React 19, TypeScript, Vite et Tailwind CSS. Les pages publiques sont prérendues au build,
puis React active la navigation et le formulaire. Formspree gère les demandes ; les avis
Google et les compteurs agrégés utilisent des endpoints PHP.

## Développement

Prérequis : Node.js 22 ou plus, npm. Depuis le dossier du dépôt :

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite, habituellement `http://localhost:5173`.
Le serveur Vite n’exécute pas PHP. Les avis de démonstration sont identifiés comme
aperçu local et ne sont pas utilisés dans le build de production.

## Vérification et build

- `npm run validate` vérifie les types de l’application et de Vite, ESLint, le formatage, le build et le HTML généré. Il suffit pour préparer le dossier FTP avec Node.js.
- `npm run preview` permet de consulter ce build.
- `npm run format` et `npm run lint:fix` modifient les sources. Le formatage est limité au code et à la configuration.
- `npm run ci` lance aussi les tests PHP et navigateur. Il faut PHP CLI 8.3 ou ultérieur et Chrome. Pour utiliser un autre exécutable, définir `PHP_BIN` et/ou `CHROME_BIN` avec leurs chemins complets.
- Après le build, `npm run test:browser` vérifie les pages, les 15 choix de devis, les avis et le formulaire sur quatre formats. Les services externes sont simulés ou bloqués. `npm run test:php` teste le cache avec des réponses Google simulées.

Le workflow GitHub Actions `.github/workflows/ci.yml` se lance sur les pull requests, les push sur `main` et à la demande. Il installe les versions verrouillées, contrôle les alertes npm (échec à partir du niveau élevé), vérifie la syntaxe des deux fichiers PHP et lance `npm run ci`. Il ne publie rien sur OVH et ne nécessite aucune clé du site.

Les tests structurels vérifient les titres, canoniques, contenu, 15 services,
formulaire et page 404 générés. Le [bilan SEO 2027](docs/SEO_AUDIT_2027.md) complète les contrôles historiques. Le bilan fonctionnel est dans [docs/VERIFICATION.md](docs/VERIFICATION.md).

Le build produit `dist/` avec onze pages publiques prérendues : accueil, services,
contact, mentions légales, dépannage informatique, cours informatiques, montage de PC,
vente de PC, caméras, récupération de données et entretien.
Chaque route a son `index.html`. Il inclut aussi `404.html`, les assets, le sitemap, les fichiers PHP
et `.htaccess`. `.prerender/` est un intermédiaire généré et ignoré par Git.

Le build sépare les bibliothèques JavaScript dans un fichier `vendor`.
Avec `mod_headers`, Apache autorise un an de cache pour les fichiers JS, CSS
et WebP dont le nom contient l’empreinte du contenu. Lors du transfert FTP,
envoyer `assets/` avant les pages HTML et conserver les anciens fichiers
encore utilisés par les visiteurs.
L’aperçu local reproduit les URL publiques et les statuts 404, mais répond 503
sur `/api/` : les intégrations PHP nécessitent l’hébergement.

## Déploiement sur Apache/PHP

L’adresse publique canonique est **https://moncoinpc.fr/**. Le `.htaccess`
redirige HTTP et `www` vers cette origine en conservant chemins et paramètres.
Les variantes `index.html` et les barres finales des routes connues sont normalisées
directement vers la même destination, avant les réécritures internes.

1. Construire avec `npm run validate` et déployer **tout le contenu de `dist/`** à la
   racine du site, y compris le fichier caché `.htaccess` et les sous-dossiers.
2. Le serveur doit exécuter PHP avec cURL, autoriser `mod_rewrite`,
   `Options -MultiViews`, `DirectorySlash` et `ErrorDocument` dans `.htaccess`.
   Un hébergement purement statique ne suffit pas aux APIs livrées.
3. Conserver `moncoinpc-google.php` dans la racine publique déployée, à côté
   d’`index.html`. Ce fichier privé, ignoré par Git, ne fait pas partie de `dist/`.
   Ne pas l’écraser lors du déploiement. L’API l’utilise pour la configuration
   Google et écrit son cache au même niveau. Le fichier `.htaccess` bloque les requêtes HTTP directes vers les configurations, le cache brut, le verrou et les compteurs. PHP conserve son accès local.
4. Vérifier HTTPS, les onze pages publiques en HTTP 200, une URL inconnue en 404,
   les redirections des URL `index.html`, les métadonnées initiales, les avis et
   le formulaire sur le domaine réel. Le contrôle local ne valide pas Apache.

Le formulaire doit être autorisé pour le domaine de production dans Formspree.
Le dernier message technique a été accepté par Formspree et sa réception a été
confirmée par le propriétaire ; aucun envoi réel n’est nécessaire pour les
simulations de formulaire locales.

Pour la migration du `www`, vérifier dans OVH que les deux noms sont déclarés dans
le multisite avec le même dossier racine et un certificat SSL valide pour chacun.
Conserver le DNS et le SSL du `www` pour que les anciennes URL restent redirigées.
Éviter toute redirection OVH/CDN contraire vers `www`. Après transfert du `dist`,
exécuter `node scripts/check-canonical-live.mjs` : ce contrôle public vérifie les
onze pages, les redirections directes, les paramètres, le sitemap, robots et la 404.
Il est séparé de `validate`, car les fichiers locaux ne modifient pas l’hébergement.

Dans Search Console, conserver la propriété de domaine existante, soumettre
`https://moncoinpc.fr/sitemap.xml`, puis inspecter les onze URL sans `www`.
Comparer la canonique déclarée et celle choisie par Google après réexploration.
Ne pas utiliser l’outil « Changement d’adresse » pour un simple passage `www`
vers sans `www`, ni supprimer les anciennes URL avec l’outil de suppression.

## Actualisation des avis Google

L’API utilise directement l’identifiant public de Mon Coin PC pour Place Details,
sans recherche préalable. Elle conserve jusqu’à cinq avis renvoyés par Google,
présentés un par un dans le carrousel. Un cache contenant encore trois avis sera
complété au prochain rafraîchissement normal, sans forcer de nouvel appel.
La configuration privée peut fournir un `placeId` si
l’établissement change. Le cache est frais pendant 24 h à partir de `updatedAt`,
indépendamment des dates de transfert FTP. En cas d’erreur Google, le cache valide
est conservé comme secours, avec sa date d’origine et `cacheStatus: stale`.
Une tentative au maximum par 24 h, même en cas d’échec, est permise pour tous les
visiteurs réunis. Le verrou conserve le timestamp de la tentative ; son contenu
doit être inscriptible avant tout appel. Le cache HTTP est limité à cinq minutes
sur une réponse fraîche ; les réponses de repli ou d’erreur ne sont pas mises
en cache. L’en-tête `X-Reviews-Cache` distingue les données fraîches et de repli.

Le dossier racine doit être inscriptible par PHP pour le cache et le verrou
`moncoinpc-google-reviews-refresh.lock`. Les erreurs Google sont consignées dans
les logs PHP avec le statut HTTP, sans clé API. En cas d’échec persistant après
publication, vérifier dans Google Cloud l’activation de Places API (New), les
restrictions de la clé, les quotas et la facturation existante. Ne pas publier
la clé ni les logs bruts. Les diagnostics incluent uniquement le statut et les
raisons techniques Google (pas le message brut). Un résultat récent de l’API Google peut différer
temporairement de la fiche publique ; ne jamais corriger le nombre manuellement.

Objectif de coût : environ 31 requêtes au maximum par mois pour cet hébergement,
sans requête supplémentaire par visiteur. La gratuité dépend néanmoins du quota
mensuel disponible sur le compte Google. Pour interdire strictement tout nouvel
appel, ajouter `'refreshEnabled' => false` à la configuration privée existante :
le cache reste affiché, mais ne s’actualise plus. Ne pas supprimer ce cache ni le
verrou pour forcer un rafraîchissement. Ne pas activer de facturation ou lever des
restrictions de clé à l’aveugle pour contourner un 403.

Test isolé avec PHP installé : `node scripts/check-google-reviews.mjs /chemin/vers/php`.
Il utilise des réponses simulées, sans appel Google ni configuration privée.

## Compteurs de conversion

`public/api/conversions.php` compte uniquement des événements agrégés : clics
téléphone, e-mail, devis, avis et formulaires acceptés. Aucun cookie ou identifiant
de visiteur n’est utilisé. Ces compteurs ne mesurent ni les visiteurs uniques,
ni les appels aboutis, ni les ventes.

Sur l’hébergement PHP :

1. Copier `moncoinpc-analytics.example.php` sous le nom `moncoinpc-analytics.php`
   dans la racine publique déployée.
2. Remplacer `readKey` par une longue clé aléatoire privée.
3. Consulter `/api/conversions.php?key=VOTRE_CLE`, en gardant cette URL privée.

Le fichier de statistiques est placé par défaut un niveau au-dessus de la racine
publique. Configurer `statsPath` avec un chemin privé inscriptible si nécessaire.
La configuration et les statistiques ne doivent pas être commitées.

Pour suivre les résultats réels, copier le [modèle de suivi des demandes](docs/templates/suivi-demandes.csv)
dans un dossier privé hors du projet et l’ouvrir dans un tableur. Une ligne par
demande, même si la personne utilise plusieurs canaux ; utiliser une référence
interne sans nom, téléphone ou e-mail. Canal : formulaire, appel ou e-mail.
Renseigner oui/non pour demande qualifiée, devis envoyé et prestation acceptée ;
laisser la décision vide tant qu’elle est en attente. Une demande qualifiée porte
sur un besoin réel auquel Mon Coin PC peut répondre. L’origine est renseignée
seulement si le client l’indique (Google, recommandation, etc.).

Chaque mois, comparer les demandes qualifiées aux prestations acceptées, sur les
dossiers ayant reçu une décision. Relever les motifs de refus (prix, délai,
hors périmètre…) pour décider quoi améliorer. Ce ratio mesure la transformation
des demandes traitées en prestations, pas celle des visiteurs du site.

## Contenu et identité

- Prestations et prix : `src/pages/Services.tsx`.
- Contenu des sept pages détaillées : `src/content/servicePages.ts` ; présentation partagée : `src/pages/ServiceDetail.tsx`.
- Zone d’intervention : `src/components/ServiceArea.tsx` ; conditions de déplacement dans `PRODUCT.md`.
- Catégories et exemples du formulaire : `src/pages/Contact.tsx`.
- Couleurs et styles partagés : `src/index.css` et `src/home.css` ; orange de marque `#f56b2a`.
- Conditions tarifaires partagées entre services et contact : `src/components/PricingTerms.tsx`.
- Images livrées : variantes WebP dans `src/assets/optimized/`, sélectionnées selon
  la taille et la densité de l’écran ; favicon dédiée dans `public/favicon.png`.
  `src/assets/logo.png` et `src/assets/hero-workshop-v2.jpg` restent les originaux
  pour les futures déclinaisons ; ils ne sont plus téléchargés par les pages.
- Contexte métier et faits à préserver : [PRODUCT.md](PRODUCT.md).
- Licence du code : [MIT](LICENSE).
