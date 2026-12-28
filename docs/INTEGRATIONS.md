# Intégrations et configuration

Le site utilise des chemins relatifs pour ses API PHP. Aucune variable d’environnement
secrète n’est nécessaire au build. Les deux fichiers PHP de configuration sont privés
et restent sur OVH, hors de Git et de `dist/`. Ne jamais mettre une clé serveur dans
une variable `VITE_*`, le code React, une capture ou un ticket.

- **Formspree** — le formulaire utilise l’identifiant public de [Contact](../src/pages/Contact.tsx).
  Une soumission manuelle peut envoyer un vrai message, même en local. Utiliser
  `npm run test:browser` pour simuler un envoi.
- **Avis** — `moncoinpc-google.php` retourne un tableau PHP contenant `apiKey`
  et, au besoin, `placeId` et `refreshEnabled`. La clé reste côté serveur.
- **Conversions** — [modèle de configuration](../moncoinpc-analytics.example.php).
  La lecture nécessite `readKey`. Le chemin `statsPath` est facultatif.

> **Point à revoir avant de pérenniser le cache.** La section suivante décrit
> l’implémentation actuelle de Places API. Le stockage des textes des avis doit
> être réexaminé au regard des [conditions Google pour l’EEE](https://cloud.google.com/terms/maps-platform/eea/maps-service-terms).
> La maquette Places UI Kit reste une expérimentation locale exclue du build.
> Aucun changement de fournisseur ou de clé n’a été intégré au site.

## Actualisation des avis Google

L’API utilise directement l’identifiant public de Mon Coin PC pour Place Details,
sans recherche préalable. Elle conserve jusqu’à cinq avis renvoyés par Google,
présentés un par un dans le carrousel.
La configuration privée peut fournir un `placeId` si
l’établissement change. Le cache est frais pendant 24 h à partir de `updatedAt`,
indépendamment des dates de transfert FTP. En cas d’erreur Google, le cache valide
est conservé comme secours, avec sa date d’origine et `cacheStatus: stale`.
Une tentative au maximum par 24 h, même en cas d’échec, est permise pour tous les
visiteurs réunis. Le verrou conserve le timestamp de la tentative ; son contenu
doit être inscriptible avant tout appel. Le cache HTTP est limité à cinq minutes
sur une réponse fraîche ; les réponses de repli ou d’erreur ne sont pas mises
en cache. L’en-tête `X-Reviews-Cache` indique `fresh`, `refreshed` ou `stale`.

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
téléphone, e-mail, devis, avis et formulaires commencés ou acceptés. Aucun cookie ou identifiant
de visiteur n’est utilisé. Ces compteurs ne mesurent ni les visiteurs uniques,
ni les appels aboutis, ni les ventes.

`totals` et `days` restent compatibles avec les anciens compteurs. Les nouvelles
ventilations quotidiennes utilisent les dates UTC. `byPage[date][chemin]` compte
les actions sur la page affichée avant navigation. `byCategory[date][catégorie]`
compte les clics de devis avec prestation présélectionnée, les premières saisies
(`form_start`, une par ouverture du formulaire modifié) et les envois acceptés
(`form_success`, catégorie au moment de l’envoi). Un changement de catégorie peut
donc répartir ces deux événements entre deux prestations. Aucune URL complète ni
donnée libre n’est conservée. Les jours antérieurs à la mise en ligne ne sont pas
ventilés. Comparer les volumes sur la même période sans en déduire un parcours
individuel ni un taux exact d’abandon.

Sur l’hébergement PHP :

1. Préparer une copie locale de `moncoinpc-analytics.example.php` sous le nom `moncoinpc-analytics.php`.
2. Remplacer `readKey` par une longue clé aléatoire privée avant de transférer la copie à la racine publique sur OVH.
3. Consulter `/api/conversions.php?key=VOTRE_CLE`, en gardant cette URL privée. La clé peut apparaître dans les journaux HTTP et l’historique du navigateur.

Le fichier de statistiques est placé par défaut un niveau au-dessus de la racine
publique. Configurer `statsPath` avec un chemin privé inscriptible si nécessaire.
La configuration et les statistiques ne doivent pas être commitées.

Pour suivre les résultats réels, copier le [modèle de suivi des demandes](templates/suivi-demandes.csv)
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
