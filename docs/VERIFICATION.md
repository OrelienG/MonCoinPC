# Vérification complète — 18 octobre 2026

## Cinq avis dans le carrousel

L’API conserve désormais jusqu’à cinq avis renvoyés par Google au lieu de trois.
Le carrousel existant en affiche toujours un à la fois et adapte ses commandes
au nombre disponible. Le nombre total d’avis et la note restent issus des champs
Google distincts. Aucun champ supplémentaire ni appel Google ajouté : cache 24 h,
verrou et repli inchangés. Le cache existant reste utilisable ; il accueillera
jusqu’à cinq avis au prochain rafraîchissement normal. Les scénarios PHP existants
vérifient également la conservation des cinq avis simulés dans la réponse et le
fichier cache, sans requête réelle Google.

## Comparaison de l’ancien code des avis — 15 décembre 2026

Comparaison effectuée avec le parent de `cb2dd76`. L’ancien code conservait un
cache frais 24 h d’après son `filemtime`, puis tentait Text Search et Place Details.
En cas d’erreur, il renvoyait le cache sans limite d’âge. Le correctif `cb2dd76`
avait limité ce repli à 48 h : c’est la cause identifiée de la disparition des
anciens avis après son déploiement. Cela ne démontre ni la date d’apparition ni
la cause du refus Google, qui est confirmé par le log HTTP 403 fourni par le
propriétaire. Le fichier cache est lu localement et n’est pas transmis à Google.

Correction de cette régression : le cache valide est de nouveau conservé en
secours, sans modifier son compteur ni sa date d’origine. La réponse le marque
`cacheStatus: stale`. Le rafraîchissement est limité à une tentative par 24 h,
réussie ou non, commune à tous les visiteurs. Le verrou doit être enregistré
avant tout appel ; son contenu, plutôt que son mtime, fixe la temporisation.
Un mode `refreshEnabled: false` permet de ne faire aucun nouvel appel Google.

La requête Place Details retrouve exactement les champs historiques, dont
`displayName`. Les tests capturent l’URL, les en-têtes et le masque de champs
attendus, avec une clé fictive. L’identifiant vérifié de l’établissement reste
utilisé directement, évitant la recherche préalable. Les logs exposent désormais
les seuls codes techniques de refus Google, jamais la clé ni le message brut.

Onze scénarios PHP isolés vérifient le cache de secours, les requêtes simulées,
le plafond à 24 h, les diagnostics 403 sans secrets et le mode zéro appel. Aucun
appel réel Google Places ni consultation de la configuration privée n’a été fait
pendant cette comparaison. La raison exacte du 403 reste à établir depuis les
codes Google ou la configuration Cloud ; aucun changement Cloud n’a été effectué.
La limite d’une tentative par jour vise un faible usage ; elle ne garantit pas
la gratuité d’autres usages du compte Google. Le mode cache seul interdit les
nouveaux appels de cet endpoint, au prix d’un compteur non actualisé.

## Actualisation du compteur d’avis — 15 décembre 2026

La fiche publique affichait 12 avis, alors que l’API du site renvoyait 10 avis
avec `updatedAt` au 30 novembre, même en contournant le cache HTTP. Le code
acceptait un repli ancien sans limite en cas d’erreur Google et évaluait la
fraîcheur par `filemtime`, qui peut changer lors d’un transfert FTP. L’erreur
Google précise n’a pas pu être déterminée depuis la réponse publique.

Correction : accès direct à Place Details avec l’identifiant public vérifié de
Mon Coin PC, cache évalué par la date des données, fraîcheur 24 h et repli limité
à 48 h. Un verrou espace les tentatives de cinq minutes. Les réponses périmées
ou en erreur ne sont plus conservées en cache HTTP ; le statut des réponses
fraîches et de repli est explicité par `X-Reviews-Cache`. Les erreurs Google
sont consignées côté serveur sans clé. Aucun compteur fixe n’a été introduit.

La syntaxe a été contrôlée avec PHP 8.4.28 officiel (archive vérifiée par SHA-256,
outil temporaire hors Git). Huit scénarios PHP isolés vérifient cache frais,
cache expiré malgré un fichier récent, cache trop ancien avec erreur Google,
repli limité, JSON invalide, cache absent, date future, réponse Google incomplète
et temporisation des tentatives. Aucune clé réelle ni requête Google utilisée.
Le script reproductible est `scripts/check-google-reviews.mjs`.
`npm run validate` (types, lint, build et prérendu), TypeScript de la configuration
Node et contrôle du diff réussis ; `dist/` contient le correctif PHP.

Le correctif doit être transféré sur OVH avant de confirmer l’actualisation du
nombre réel. Si le rafraîchissement échoue, consulter les logs PHP et vérifier
la configuration Google Cloud existante ; ne pas supprimer le cache à l’aveugle.

## Origine canonique sans www — 15 décembre 2026

Adresse retenue : `https://moncoinpc.fr/`. Les canoniques des sept pages,
`og:url`, images Open Graph et Twitter, URL du LocalBusiness JSON-LD, `homepage`
du package, hostname du générateur de sitemap et déclaration Sitemap de robots
utilisent cette origine. Les titres/descriptions Twitter restent propres à chaque
page. Aucun `twitter:url` n’est nécessaire pour la carte existante.
Les liens internes sont relatifs ; e-mails, téléphone, liens Google, Formspree
et services externes restent inchangés. Aucun fichier `.env` n’a été trouvé ;
les configurations suivies ont été recherchées, sans consulter les secrets PHP.
L’ancien domaine cité dans les rapports historiques ci-dessous est conservé.

Le `.htaccess` conserve `Options -MultiViews`, `DirectorySlash Off`, la 404,
les réécritures vers les pages prérendues et le refus des routes inconnues.
Les redirections des variantes `index.html` et barres finales pointent directement
vers le HTTPS sans www, avant la normalisation du protocole et de l’hôte.
Cette dernière utilise une destination fixe (sans port `:443`) et conserve
le chemin encodé et les paramètres. Les réécritures internes restent protégées
par `THE_REQUEST` pour éviter de rediriger leurs propres fichiers index.

Contrôles effectués :

- `npm run validate` réussi : types, lint, build et tests du prérendu étendus
  aux URL canoniques, `og:url`, images sociales, JSON-LD et robots.
- TypeScript de la configuration Node et contrôle du diff réussis.
- Sept pages servies en HTTP 200 dans l’aperçu local, y compris avec paramètres ;
  canonique sans paramètres propre à chaque page. URL inconnue en 404/noindex.
- Modélisation des règles externes lues dans le `.htaccess` : 128 cas HTTP/HTTPS,
  www/sans www, alias, chemins encodés et paramètres, sans seconde redirection.
  Cette modélisation ne remplace pas l’exécution réelle de `mod_rewrite`.
- Aucun Apache/Docker disponible pour exécuter ces règles localement.
  Le contrôle public `node scripts/check-canonical-live.mjs` est fourni pour
  l’après-déploiement : redirections 301 directes, sept pages, sitemap, robots, 404.

État public observé avant transfert : les deux variantes HTTPS répondent en 200
et déclarent encore le www comme canonique ; HTTP redirige vers HTTPS sur le même
hôte. Ce fonctionnement confirme l’écart à corriger, pas le succès de la migration.
Les nouveaux fichiers sont dans `dist/` ; aucune modification d’OVH ou de Search
Console n’a été réalisée. Après FTP, vérifier le multisite, le SSL des deux noms,
les redirections et le formulaire autorisé pour le domaine sans www. Soumettre
le sitemap sans www dans Search Console, inspecter les sept nouvelles canoniques
et surveiller leur adoption par Google. Conserver les redirections durablement.

Ne pas utiliser l’outil Changement d’adresse pour ce passage www/sans www :
[consigne Google](https://support.google.com/webmasters/answer/9370220?hl=fr).
Le README détaille les actions OVH et Search Console ; références OVH :
[redirections](https://docs.ovhcloud.com/fr/guides/web-cloud/domains/redirect-domain-name),
[multisite](https://docs.ovhcloud.com/fr/guides/web-cloud/web-hosting/multisites-configure-multisite).
Aucune autre anomalie SEO bloquante n’a été identifiée dans les fichiers examinés ;
ce contrôle technique ne mesure pas les positions ni le trafic organique.

## Correctifs des dépendances — 15 décembre 2026

L’audit npm effectué après les cinq alertes signalées par GitHub identifiait
10 paquets affectés, dépendances indirectes comprises. Les versions corrigées
compatibles ont été installées sans changement de version majeure des dépendances
directes ni modification du code du site : Vite 6.4.6, React Router/DOM 7.18.7,
cross-spawn 7.1.2, typescript-eslint 8.76.0 et leurs dépendances indirectes.
Le fichier `package-lock.json` enregistre les versions et leurs empreintes.

- `npm audit fix --ignore-scripts` : zéro vulnérabilité connue signalée.
- Installation propre par `npm ci --ignore-scripts` : réussie, audit à zéro.
- `npm run validate` : types, lint, build et contrôles du prérendu réussis.
- Contrôle TypeScript de la configuration Node : réussi.
- `dist/` régénéré avec les nouvelles dépendances, à transférer par FTP.

Les avis consultés comprennent ceux de [React Router](https://github.com/advisories/GHSA-2rq8-3rm6-2w8f),
de [Vite](https://github.com/advisories/GHSA-587h-7wmj-h5pm) et de
[cross-spawn](https://github.com/advisories/GHSA-w3gc-668g-rf8f).
Le résultat de l’audit concerne les vulnérabilités connues du registre au moment
du contrôle ; il ne constitue pas un audit complet de sécurité du site ou du PHP.
La revue visuelle précédente reste distincte : aucun nouveau contrôle visuel
n’a été réalisé pour cette mise à jour des dépendances.

## Extension des contenus SEO — 15 décembre 2026

Trois pages détaillées complètent les services : `/depannage-informatique`,
`/cours-informatique` et `/montage-pc`. Elles présentent les besoins couverts,
le déroulement, les conditions tarifaires et trois questions fréquentes chacune.
Les cartes, couleurs et composants existants sont conservés. Les services et le
pied de page donnent accès à ces pages ; chacune propose aussi les prestations
associées et un lien de devis avec la catégorie adaptée.

Le secteur habituel à domicile est précisé : environ 40 minutes de trajet aller
depuis La Ville-aux-Bois-lès-Pontavert, plus loin sur demande. Au-delà de 15 km,
les éventuels frais sont annoncés avant accord. Les cours et l’assistance logicielle
compatibles restent possibles à distance. Le diagnostic est offert si la prestation
est réalisée ; sinon, 30 € pour la première heure, puis 45 €/h pour des recherches
supplémentaires avec accord préalable. Pièces et licences sont en supplément ;
cours et montage accompagné restent sur devis.

Les pages ont chacune leur titre, description et URL canonique. Le prérendu et
le sitemap couvrent désormais sept pages publiques, avec une page 404 distincte.
Les règles Apache incluent les nouvelles routes et leurs redirections canoniques.

Vérifications locales finales :

- `npm run validate` réussi après la dernière retouche de texte : types, lint,
  build, prérendu des sept pages et de la 404, puis contrôle du HTML généré.
  Contrôle TypeScript de la configuration Node et `git diff --check` réussis.
- Sept pages contrôlées à 320, 768 et 1024 px : 21 combinaisons sans débordement
  horizontal, image cassée ni erreur JavaScript. Après raccourcissement des
  introductions, les trois nouvelles pages ont été revérifiées aux trois largeurs.
- Première question de la FAQ des cours ouverte avec Entrée, les deux autres
  restant fermées.
  Liens vers le formulaire vérifiés, notamment les catégories `Reparation`,
  `Formation` et `MontageAccompagne`. Aucun message réel envoyé.
- Sur la prévisualisation du build (port 4191), les sept routes répondent en 200,
  les douze variantes avec barre finale ou `index.html` testées redirigent en 301
  en conservant les paramètres, et une route inconnue répond en 404 avec `noindex`.
- Détecteur Impeccable exécuté une fois avant le dernier raccourcissement des
  introductions : aucun résultat. La revue indépendante finale des sources et
  des neuf captures complètes des nouvelles pages n’a relevé aucun défaut matériel
  dans le périmètre examiné. Captures temporaires hors Git dans
  `.performance.local/seo-review/full-{slug}-{320,768,1024}.jpg`.

Le dossier `dist/` est reconstruit, prêt pour le transfert FTP. Le déploiement
sur l’hébergement reste à effectuer après ces contrôles. Vite ne permet pas de vérifier
l’exécution Apache/PHP de l’hébergement : les réponses HTTP ci-dessus concernent
la prévisualisation locale. Les cadres de navigateur ne remplacent pas un essai
sur appareil physique. Aucun effet sur le trafic, l’indexation ou le classement
Google n’a été mesuré ni garanti. Les sections suivantes conservent l’historique
des contrôles précédents.

## Ajout des cours et du montage accompagné — 14 décembre 2026

Deux prestations ont été ajoutées aux 12 existantes, dans une quatrième catégorie
« Apprendre et monter son PC ensemble », en conservant les cartes et la palette :
cours individuels chez le client ou à distance, montage de PC avec le client chez
lui, du choix des composants au premier démarrage. L’assemblage réalisé pour le
client reste une prestation distincte. Les deux nouveautés sont sur devis, sans
tarif ni durée inventés ; les pièces sont en supplément pour le montage accompagné.
Le tarif horaire du diagnostic ne s’applique pas aux cours.

Une navigation compacte en haut des services donne accès aux quatre familles,
dont les cours et le montage accompagné. Elle fait défiler vers les sections
sans masquer de prestation. Les deux nouvelles cartes contiennent un volet
natif « Préparer la séance » : niveau, sujet et format pour les cours ; usages,
budget, pièces déjà possédées et espace de montage pour l’assemblage accompagné.
Le contenu, le déroulement et le devis sont convenus avant la séance. Aucune
prestation existante n’a été reclassée comme occasionnelle sans confirmation.

L’accueil présente les cours et propose un lien direct vers ces offres. Les
descriptions SEO ont été actualisées. Le formulaire comprend les deux catégories,
leurs exemples et une explication adaptée du déroulement. La possibilité de dépôt
sur rendez-vous est explicitement rattachée aux réparations, pas aux cours.

Vérifications :

- `npm run validate` réussi : types, lint, build et prérendu de 14 prestations.
- Contrôle structurel des deux offres, des liens et des catégories du formulaire.
- Détecteur Impeccable exécuté une fois sur les fichiers UI modifiés : aucun résultat.
- Accueil, offres et deux formulaires contrôlés dans des cadres locaux de 320, 768
  et 1024 px : 12 vues sans débordement horizontal ni image cassée.
- Liens de devis testés, catégories et exemples corrects. Changer de catégorie
  conserve le message saisi. Aucun message réel envoyé.
- Mesures temporaires hors Git dans `.performance.local/training-checks.json`.
- Navigation rapide et deux volets ouverts contrôlés aux trois largeurs :
  liens de 44 px de haut, cibles présentes, ouverture/fermeture au clavier et
  aucun débordement. Mesures dans `.performance.local/service-shortcuts-checks.json`.
- Correction après retour utilisateur : les deux cartes d’apprentissage sont alignées
  en haut de leur grille et ne s’étirent plus ensemble. Contrôle séparé de chaque
  volet : carte fermée à 341 px, carte ouverte à 498 px, hauteur de la voisine
  inchangée dans les deux sens. Capture : `.performance.local/cartes-independantes.jpg`.

Ces changements sont locaux et le dossier `dist/` est reconstruit. Aucun commit,
push ou transfert FTP n’a été réalisé. Les contrôles dans des cadres de navigateur
ne remplacent pas un essai sur téléphone physique.

## Contrôle après mise en ligne

La version transférée par le propriétaire a été contrôlée sur
`https://www.moncoinpc.fr` le 18 octobre 2026 :

- Accueil, services, contact et mentions légales : HTTP 200, contenu présent dans
  le HTML initial, un H1 et un titre/canonique propres à chaque page.
- Les 12 prestations sont présentes ; diagnostic à 30 € pour la première heure,
  recherches supplémentaires à 45 €/h après accord et pièces/licences en supplément
  sont bien publiés sur services et contact.
- Les 12 liens de devis ont été ouverts : la bonne catégorie est présélectionnée.
- Sans téléphone ni e-mail, le formulaire affiche l’erreur attendue et place le
  focus sur l’e-mail. Aucun nouveau message réel n’a été envoyé.
- Avis Google : API HTTP 200, note 5/5, 10 avis au total, 3 avis renvoyés. Le bandeau
  du haut et la section d’avis affichent bien ces données en production.
- HTTPS et les redirections des URL `index.html` et des barres finales fonctionnent
  en HTTP 301 ; le paramètre de catégorie est conservé.
- Une page inconnue et un fichier JS inexistant renvoient HTTP 404 avec la page
  dédiée et `noindex`. `robots.txt` et `sitemap.xml` répondent HTTP 200.
- Le compteur accepte un événement de contrôle en HTTP 204. Sa lecture sans clé
  reste protégée par une réponse 404. La lecture avec la clé privée n’a pas été
  vérifiée ; elle nécessite la configuration décrite dans le README.

Deux corrections supplémentaires restent **locales, à retransférer par FTP** :
le badge Google affiche désormais les étoiles au-dessus du nombre d’avis ; la
largeur minimale fixe du corps de page a été retirée pour éviter un débordement
sur les fenêtres étroites avec barre de défilement.

Après correction, les cinq pages ont été contrôlées dans des cadres de navigateur
de 320, 768 et 1024 px (largeur utile parfois réduite de 15 px par la barre de
défilement), plus le composant d’avis à 320 px : 16 vues, aucun débordement et aucune
image cassée. Le menu mobile s’ouvre avec Entrée et se ferme avec Échap. Il s’agit
de tests de mise en page dans des cadres locaux, pas d’une certification sur
téléphones physiques ni d’un nouveau test Safari iOS.

`npm run validate` passe. Le dossier `dist/` et l’archive locale ont été actualisés.
Preuves temporaires hors Git : `.performance.local/live-http.json`,
`live-responsive.json` et `badge-google-corrige.jpg` dans le même dossier.

## Verdict

L’identité reste cohérente : orange `#f56b2a`, sombre `#17242c`, cartes blanches et
vocabulaire d’un interlocuteur individuel. Le parcours des 12 prestations est
fonctionnel. Aucun blocage n’a été relevé dans les scénarios finaux testés.
Le bilan initial ci-dessous concerne la version locale ; le contrôle du déploiement
réel et les deux dernières corrections sont détaillés au début de ce document.

### Ajustements visuels après comparaison avec le site publié

L’accueil reprend une largeur maximale de 1 280 px, une introduction courte et
moins d’espace vertical sur ordinateur. Les pages services et contact gardent
leur organisation, avec des fonds légèrement nuancés inspirés de la version en
ligne. Le bloc expertise retrouve le bleu-noir `#17242c`, des textes clairs et
des icônes orange.

Le haut de l’accueil peut afficher les étoiles, la note et le nombre d’avis
renvoyés par Google. Une seule réponse, chargée au niveau de la page, alimente
ce bandeau et la section d’avis. Aucune note n’est affichée si les données sont
absentes ou invalides ; le lien Google reste accessible. Les variantes de note,
de nombre, les données vides et invalides ont été contrôlées par rendu du composant.
L’API publique renvoyait 5/5 et 10 avis au moment du contrôle.

Cette dernière passe a été inspectée visuellement à 1 280 px, sans débordement ni
image cassée. L’émulation mobile de l’outil navigateur n’a pas appliqué la taille
demandée : les contrôles aux six largeurs décrits plus bas concernent la passe
précédente. Le dernier ajustement reste à confirmer sur un véritable téléphone.
Capture du bloc expertise : `.performance.local/expertise-final.jpg`, hors Git.
Le build final contient environ 98,92 ko de JavaScript gzip et 8,45 ko de CSS gzip.

| Dimension          | Appréciation /4 | Conclusion                                                                                        |
| ------------------ | --------------: | ------------------------------------------------------------------------------------------------- |
| Accessibilité      |               2 | Clavier, libellés et agrandissement vérifiés ; contraste du slogan orange encore insuffisant      |
| Performance        |               3 | JS initial 98,79 ko gzip, CSS 8,31 ko gzip ; images adaptées aux écrans, mesure locale ci-dessous |
| Responsive         |               4 | Six largeurs et texte agrandi contrôlés sans débordement final                                    |
| Couleurs et styles |               3 | Palette commune ; quelques valeurs de styles restent locales                                      |
| Intégrité          |               4 | Prestations, navigation, tarifs et vocabulaire cohérents                                          |
| **Total interne**  |       **16/20** | **Bonne base, sans nouvelle refonte nécessaire**                                                  |

Ce score est une appréciation interne, pas une certification WCAG ou un score
Lighthouse. Les recettes et captures ont été produites dans un navigateur de test
Brave isolé. Le détecteur Impeccable exécuté précédemment n’avait signalé aucun
résultat ; les contrôles fonctionnels détaillés ci-dessous sont distincts.

## Périmètre vérifié

- Accueil, services, contact, mentions légales et page introuvable.
- Largeurs 320, 360, 390, 768, 1024 et 1440 px : 30 combinaisons.
- Captures complètes en mobile, tablette et ordinateur.
- Aucun débordement horizontal, un H1 par page, images chargées et attributs alt présents.
- Texte agrandi à 200 % à 768 px : aucune des cinq pages ne déborde après correction.
- Palette de marque identique sur toutes les pages ; pas de nouvelle couleur d’identité.
- Les 12 liens de devis arrivent sur la catégorie attendue avec son exemple adapté.
- Changer de catégorie conserve le message saisi.
- Nom, message et moyen de contact : validation locale avec erreur explicite et focus sur l’e-mail si les coordonnées manquent.
- Formulaire : erreur serveur simulée, saisie conservée, nouvelle tentative, bouton désactivé pendant l’envoi et confirmation de réussite simulée.
- Lien d’évitement, navigation au clavier et fermeture du menu mobile avec Échap vérifiés lors de la recette précédente sur les mêmes composants.
- Un échec de l’API de statistiques n’interrompt pas le parcours vers le devis.
- Aucun nouveau message réel envoyé pendant cette passe.

## Corrections issues de cette vérification

1. **Grilles à texte agrandi.** Les cartes Services et le dernier bloc de l’accueil
   débordaient lorsque le texte était doublé. Le nombre de colonnes s’adapte
   maintenant à la place nécessaire au contenu.
2. **URL alternatives.** Les URL `index.html` et les pages inconnues avec extension
   pouvaient provoquer une erreur React dans l’aperçu de production. Les premières
   redirigent en 301 vers les URL publiques ; les secondes renvoient une vraie 404.
   Les paramètres de requête sont conservés. Les règles Apache correspondantes
   ont également été ajoutées ; elles restent à valider sur l’hébergement.
3. **Statistiques non bloquantes.** Si `sendBeacon` refuse l’envoi, un repli est
   tenté. Les échecs de réseau sont absorbés sans erreur non gérée dans le parcours.
4. **Erreurs du formulaire.** Une erreur de transport ne marque plus les coordonnées
   comme invalides : erreurs de saisie et erreurs d’envoi sont séparées.
5. **Navigation accessible.** Le lien du logo a désormais un nom explicite indiquant
   le retour à l’accueil.
6. **Envoi natif du formulaire.** La méthode POST et l’action Formspree sont
   déclarées dans le HTML : en l’absence de JavaScript, les données ne partent pas
   par défaut dans les paramètres d’une URL GET. Cette propriété est vérifiée par
   le contrôle du prérendu et un envoi intercepté avec et sans JavaScript, tous deux en POST.

## SEO et réponses HTTP

Les cinq pages ont été ouvertes sans JavaScript : contenu et titre disponibles
immédiatement. Les quatre pages publiques possèdent leur canonique et répondent 200. La page inconnue répond 404, possède noindex et n’a pas de canonique.

Contrôles supplémentaires réussis :

- `/index.html` → 301 vers `/` ;
- `/services/index.html?x=1` → 301 vers `/services?x=1` ;
- `/contact/` → 301 vers `/contact` ;
- page inconnue avec extension et asset absent → 404 ;
- aucune erreur JavaScript détectée dans la série finale, y compris les URL atypiques ;
- titres, descriptions, canoniques, sitemap et contenu prérendu présents ;
- en aperçu local, `/api/` répond 503 plutôt que servir du code PHP non exécuté.

## Vérifications techniques et nettoyage

- `npm run validate` a réussi : TypeScript, ESLint, build et contrôle du prérendu.
- La configuration Vite passe également son contrôle TypeScript dédié.
- `npm audit` : 0 vulnérabilité connue après six mises à jour compatibles de
  dépendances indirectes. Deux alertes élevées avaient été signalées avant correction.
- Retrait de `react-helmet-async` et `react-hot-toast`, plus importés par l’application,
  et de l’ancien override React Helmet.
- Suppression du composant `HeroBackground`, sans référence, et des trois anciennes
  captures à la racine.
- Les trois rapports historiques et l’ancienne critique ont été remplacés par ce
  bilan unique. Les faits métier utiles restent dans `PRODUCT.md`.
- README réécrit : Node 22 minimum, commandes actuelles, prérendu, contraintes
  Apache/PHP, configuration privée Google et compteurs.
- Les fichiers privés, le build, les intermédiaires et les captures temporaires
  restent ignorés par Git. Aucun secret n’a été ajouté à la documentation.

Les captures et résultats détaillés de cette recette restent temporairement dans
`.visual-check.local/final-2026-10-18/`, hors Git.

## Intégrations et conversion

L’API publique des avis Google a répondu HTTP 200 le 18 octobre : note 5, 10 avis au
total et 3 avis renvoyés. Ces valeurs restent dynamiques dans le site.

Le message réel « TEST TECHNIQUE Mon Coin PC » envoyé lors de la recette du
16 octobre avait été accepté par Formspree et sa réception a été confirmée par le
propriétaire. Cette passe utilise des réponses simulées pour tester les états de
l’interface sans multiplier les messages.

Le site facilite le choix du service, l’appel, l’e-mail et la demande de devis.
Les compteurs agrégés ne permettent pas de calculer un taux de conversion par
visiteur ni de connaître les ventes. L’effet des changements doit être évalué
avec les demandes qualifiées et les prestations effectivement acceptées.

## Complément : images et conditions tarifaires

Les images WebP remplacent les téléchargements des originaux. La photo possède
trois largeurs (480, 960 et 1440 px), le logo deux (128 et 192 px). Le navigateur
choisit avec `srcset` et `sizes`. Le logo est encodé sans perte et une favicon de
48 px évite de télécharger à nouveau le logo original pour l’onglet. Les originaux
restent les sources de travail, sans être inclus dans les pages construites.

Mesure du 18 octobre sur la version de production locale : Brave isolé, écran
390 × 844, densité 2, cache froid, débit descendant 200 000 octets/s, latence
150 ms, processeur ralenti ×4 ; trois chargements avant et trois après.

| Mesure                        |          Avant |                   Après |
| ----------------------------- | -------------: | ----------------------: |
| Images et favicon transférées | 354 316 octets | 73 546 octets (−79,2 %) |
| LCP médian                    |       2 496 ms |                1 080 ms |
| CLS                           |         0,0017 |                  0,0017 |

Les API sont simulées et le serveur est local : ces valeurs comparent le poids
des images dans un même scénario. Ce ne sont ni un score Lighthouse, ni des
Core Web Vitals terrain, ni une promesse de conversion. Captures et mesures brutes :
`.performance.local/`, hors Git.

Conditions confirmées par le propriétaire le 18 octobre : prix des prestations
hors pièces et licences éventuelles, ajoutées au devis. Diagnostic offert si la
prestation est réalisée ; sinon 30 € pour la première heure. Recherches
supplémentaires à 45 €/h seulement après information et accord du client.
Ces textes sont partagés entre services et contact pour éviter les divergences.

Après ces ajouts, accueil, services et contact ont été revérifiés à 320, 768 et
1440 px (densité 2) : neuf combinaisons, aucun débordement, aucune image cassée,
aucune erreur JavaScript. Les variantes WebP attendues sont effectivement chargées
et les conditions tarifaires sont présentes sur les deux pages concernées.
Les captures des tarifs et de l’accueil sont dans `.performance.local/`.
`npm run validate` et `git diff --check` passent.

Le modèle `docs/templates/suivi-demandes.csv` sert à suivre les demandes qualifiées,
les devis et les prestations acceptées. Sa copie remplie reste privée hors du
projet ; le README précise le calcul et ses limites.

## Limites et points conservés

- **[P1 connu, accessibilité]** La deuxième ligne orange du slogan sur fond clair
  reste autour de 2,74:1, sous le seuil des grands textes. Le titre entièrement sombre
  a été essayé le 18 octobre puis retiré à la suite du retour du propriétaire.
  L’orange d’origine est conservé, sans contour. Une conformité WCAG complète ne
  peut pas être annoncée.
- **[P3, performance]** L’amélioration des images a été mesurée localement ; aucune
  mesure Core Web Vitals terrain n’a été établie.
- Les tailles et l’agrandissement sont simulés ; pas de certification sur appareils
  physiques, clavier virtuel, Safari iOS ou lecteur d’écran complet.
- PHP et Apache ne sont pas disponibles dans l’aperçu Vite. Leur exécution, les
  permissions d’écriture des compteurs, le cache et les redirections doivent être
  contrôlés après publication. Le GET de l’API Google publique ne valide pas le
  nouveau code PHP des compteurs.
- Aucun commit, push ou déploiement réalisé par cette passe.

Les prochaines vérifications utiles concernent le déploiement FTP réel, les essais
sur appareils physiques et les retours sur les demandes reçues. Une nouvelle refonte
n’est pas recommandée.
