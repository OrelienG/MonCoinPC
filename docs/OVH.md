# Publication sur OVH

L’adresse publique canonique est **https://moncoinpc.fr/**. Le `.htaccess`
redirige HTTP et `www` vers cette origine en conservant chemins et paramètres.
Les variantes `index.html` et les barres finales des routes connues sont normalisées
directement vers la même destination, avant les réécritures internes.

1. Dans [GitHub Actions](https://github.com/OrelienG/MonCoinPC/actions/workflows/ci.yml),
   choisir l’exécution réussie du commit souhaité sur `main`. Télécharger l’artefact
   `dist` sous sept jours et extraire le ZIP. Vérifier la présence de `.htaccess`,
   `index.html`, `assets/` et `api/` à la racine. Si l’archive a expiré, relancer le
   workflow sur `main` ou construire localement avec `npm run validate`.
   Transférer tous les fichiers extraits, y compris le fichier caché `.htaccess`.
2. Le serveur doit exécuter PHP avec cURL, autoriser `mod_rewrite`,
   `Options -MultiViews`, `DirectorySlash` et `ErrorDocument` dans `.htaccess`.
   Les API livrées nécessitent PHP.
3. Envoyer `assets/` avant les fichiers HTML. Garder les anciennes ressources pendant la transition. Conserver `moncoinpc-google.php` dans la racine publique déployée, à côté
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

## Fichiers à préserver

Le transfert FTP doit fusionner les dossiers existants. Éviter la synchronisation avec suppression.
Conserver les configurations privées, le cache et son verrou, ainsi que les statistiques.
Ne jamais envoyer le dépôt complet, les maquettes ou les fichiers de développement.

Avec `mod_headers`, les fichiers JS, CSS et WebP dont le nom contient une empreinte
sont réutilisables pendant un an. Vérifier la présence de `Cache-Control: public, max-age=31536000, immutable`
sur une ressource versionnée. Cette règle ne s’applique pas au HTML.

En cas de régression, restaurer le contenu du dernier build validé, y compris son
fichier `.htaccess`, puis refaire les contrôles ci-dessus.
Voir aussi [Configuration des intégrations](INTEGRATIONS.md).
