# Mon Coin PC — audit SEO et conversion 2027

## Décision

Conserver la structure React, TypeScript, Vite et Tailwind avec prérendu HTML. La priorité est de rendre l’offre réelle accessible depuis une recherche et de permettre au visiteur de décrire son besoin sans connaître le vocabulaire technique. Le travail est local. Aucun transfert OVH, changement de fiche ou envoi de formulaire.

## État initial et priorités

Référence Git `f938eac`. Le test HTTP sur le domaine public a réussi avant les changements. Les sept URL répondaient en 200 avec canonique et og:url sans www. Les variantes HTTP et www contrôlées arrivaient en une 301 avec paramètres conservés. Sitemap, robots et vraie 404 avec noindex validés. Cela établit l’accessibilité technique. Seule la Search Console du propriétaire permettra de confirmer l’indexation et les requêtes. Aucun blocage critique détecté dans ces contrôles.

| Priorité | Page ou sujet             | Constat et suite                                                                                                                                                                                                                       |
| -------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Haute    | Accueil                   | Le slogan est reconnaissable. Le secteur et la vente étaient peu visibles. Slogan conservé, introduction locale et liens vers les projets d’achat et de caméras ajoutés.                                                               |
| Haute    | Services                  | 14 cartes. Aucun parcours pour acheter un PC complet. Les caméras, données et l’entretien tenaient en quelques lignes. 15 cartes désormais, dont une nouvelle pour le neuf et le reconditionné. Installation et migration explicitées. |
| Haute    | Contact                   | Le devis pouvait être prérempli sauf pour l’achat d’un ordinateur. Nouvelle catégorie, aide et exemple. Sur tablette le numéro disparaissait du bandeau entre 768 et 1 023 px. Il est maintenant visible.                              |
| Haute    | Proximité                 | Pas de liste utile des communes. Une section unique sur l’accueil distingue le secteur habituel des demandes à confirmer. Un lien depuis les fiches évite de répéter la liste.                                                         |
| Moyenne  | Dépannage                 | La possibilité d’aide à distance était mentionnée plusieurs fois. Une section liée explique désormais les prérequis, les limites et la prise de contact.                                                                               |
| Moyenne  | Cours et montage          | Deux intentions déjà bien séparées. Maintien des cours individuels et du montage accompagné chez le client. Pas de nouvelle page de formation ou de certification revendiquée.                                                         |
| Moyenne  | Métadonnées et navigation | Le prérendu et les liens de pied de page existaient. Ajout du balisage Service et BreadcrumbList sur les sept fiches, liens vers deux offres connexes et appel direct. Services reste repéré dans le menu.                             |
| Moyenne  | Sitemap                   | Le générateur indiquait la date du build pour toutes les pages. Le script de build reprend les canoniques indexables, sans date fictive, priorité uniforme ni fréquence quotidienne. Extension retirée.                                |
| Suivi    | Mentions légales et 404   | Mentions conservées. La 404 reste exclue du sitemap, sans canonique et en noindex.                                                                                                                                                     |
| Suivi    | Accessibilité             | Le grand texte orange sur fond clair reste sous le seuil de contraste de 3:1. L’orange demandé est conservé. Un fin liseré améliore le détourage. Le contraste du remplissage seul reste insuffisant. Aucun certificat de conformité.  |

[Le site de Lagaly Informatique](https://lagaly-informatique.com/) donne une place visible à la pédagogie, au secteur et aux travaux réalisés. Pour Mon Coin PC, garder les prix d’entrée, l’accompagnement au montage et les critères de choix d’un PC comme points de comparaison. Aucune conclusion sur les classements, volumes ou parts de marché. Ne pas reprendre les promesses commerciales ou fiscales du concurrent.

## Choix de contenu et confiance

| Nouvelle URL              | Décision que la page aide à prendre                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/vente-ordinateurs`      | Fixe ou portable, neuf ou reconditionné, selon les usages, le matériel à garder et le budget. Sur commande et sur rendez-vous. |
| `/installation-cameras`   | Emplacement, alimentation, Wi-Fi, matériel existant et configuration.                                                          |
| `/recuperation-donnees`   | Distinguer une perte, un transfert et une sauvegarde. Aucun succès garanti.                                                    |
| `/entretien-optimisation` | Distinguer chauffe, lenteurs et besoin d’évolution du matériel.                                                                |

Les deux autres besoins ont une destination directe, `/#secteur` et `/depannage-informatique#assistance-distance`. Ces ancres renvoient à leur page canonique. Aucune série de pages par commune. Le secteur habituel correspond à environ 40 minutes de trajet aller. Les communes sont des exemples. Les déplacements plus éloignés sont étudiés par téléphone au cas par cas et les frais éventuels au-delà de 15 km sont conservés. Le périmètre national concerne les services à distance compatibles.

Le titre de l’accueil précise la proximité de Corbeny et Guignicourt. Les fiches renvoient à des solutions complémentaires dans leur contenu. Le balisage WebSite identifie le site sur l’accueil. La page Services décrit les 15 prestations dans un OfferCatalog. Le balisage LocalBusiness inclut le logo, le mois de création et utilise un identifiant partagé avec les fiches, les zones de proximité et les profils Google et Facebook fournis. Téléphone, e-mail, horaires et adresse déjà publique inchangés. Aucun établissement ajouté. Les avis Google et leur cache PHP restent en place, sans ajout de notes structurées ni de témoignages. La création en avril 2025 reste distinguée de l’expérience personnelle.

## Recette locale

- `npm run validate` réussi, incluant TypeScript, ESLint, build client et serveur et tests HTML. Compilation de tsconfig.node.json et contrôle des espaces Git réussis.
- 11 pages dans le sitemap. Un H1 par page, aucun saut détecté dans les titres, titres et descriptions distincts. Canoniques, Open Graph, Twitter, données structurées, destinations internes, ancres, catégories de devis, quatre listes de routes Apache et 404 contrôlées. Les 14 tarifs précédents sont identiques. La vente sur commande est sur devis.
- Brave en mode automatisé sur le build local, 320, 390, 768, 1 024 et 1 440 px. 11 pages et une route inconnue à chaque largeur. Aucun débordement horizontal global, image cassée ni exception JavaScript observés. Contrôle du téléphone, des FAQ au clavier, de l’indépendance des deux volets de préparation, de l’ancre secteur, des sept devis préremplis, du refus sans moyen de contact et des alias locaux avec paramètres. Captures relues sur mobile, tablette et ordinateur.
- 11 scénarios PHP isolés réussis pour les avis, sans appel externe. Les APIs sont simulées dans les tests navigateur. Aucun test de livraison d’e-mail ou d’avis réel dans cette passe.
- La prévisualisation Vite ne fait pas tourner Apache. Le script de production a été étendu aux 11 routes et reste à exécuter après publication.

Les devis mobiles conservent la prestation, y compris le montage accompagné. L’essai a aussi vérifié le maintien des modifications du formulaire, le refus d’un téléphone alphabétique, la reprise après un échec simulé et la confirmation de succès simulée. Contrôle du menu au clavier et d’un avis sans note, sans étoiles ajoutées. 33 vérifications supplémentaires à 1 152, 960 et 720 px, équivalents de largeur d’un écran de 1 440 px avec zoom à 125, 150 et 200 %. Ces simulations ne couvrent pas les claviers virtuels des appareils physiques.

Le mode de contraste renforcé du système active une version foncée de la deuxième ligne du slogan. Le rendu standard conserve l’orange. Après correction ciblée de semver 6.3.1 vers 6.3.2, npm audit ne signale plus de vulnérabilité connue.

### Accessibilité

Le nom du site n’est plus annoncé deux fois à cause du logo. Les libellés des avis correspondent au texte visible, le changement d’avis est annoncé avec sa position et les boutons restent en dehors de la zone d’annonce. Le focus est renforcé sur fond clair et sombre. Le menu mobile se ferme lorsque le focus sort du bandeau. Le formulaire précise les champs obligatoires, associe les erreurs aux champs concernés et place le focus sur la confirmation après envoi. Le champ de demande remonte au-dessus de la barre mobile lors de la prise de focus.

Recette complémentaire sur le build local avec axe-core à 375 et 1 440 px, avis simulés, 11 pages et 404. Vérification du lien d’évitement et du parcours de tabulation sur accueil, services, contact et vente à 320 × 568, 667 × 375 et 1 440 × 900. Le contrôle automatique ne couvre pas tous les contrastes sur dégradé. Prévoir une relecture avec lecteur d’écran et clavier virtuel sur appareil réel.

### Performances avant la passe d’accessibilité

Accueil local, trois essais par version, médianes. Brave 390 × 844, densité 2, cache froid, 200 kO/s, latence 150 ms, processeur ralenti quatre fois, avis sans données.

| Indicateur            |     Avant |     Après |
| --------------------- | --------: | --------: |
| Premier affichage FCP |    964 ms |    796 ms |
| Élément principal LCP |  1 048 ms |  1 096 ms |
| Décalage cumulé CLS   |    0,0017 |    0,0017 |
| JavaScript compressé  | 104,61 ko | 111,06 ko |

La feuille de police est découverte directement dans le HTML. Images WebP responsives, dimensions, priorité de l’image principale et attributs alt conservés ou affinés. Les changements ajoutent environ 6,5 ko au JavaScript commun. Premier affichage plus tôt dans cet échantillon, LCP médian supérieur de 48 ms. Trois essais ne démontrent pas un gain durable. Les avis réels peuvent modifier la stabilité. Pas de mesure INP de terrain. Vérifier les [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=fr) dans Search Console si le trafic fournit assez de données.

## Recette finale avant publication

Les six parcours ont été rejoués dans Brave à 320, 768 et 1 440 px depuis l’accueil, via Services et la fiche détaillée. Les 18 scénarios ont transmis la catégorie attendue à un formulaire simulé, puis affiché et ciblé la confirmation. Aucun envoi réel. Ces simulations ne mesurent pas la compréhension de vrais utilisateurs.

| Besoin                             | Catégorie reçue | Point contrôlé                                                                    |
| ---------------------------------- | --------------- | --------------------------------------------------------------------------------- |
| PC qui ne démarre plus             | Reparation      | Demande avec téléphone seul                                                       |
| PC gamer à 1 200 €                 | Assemblage      | Budget du client distinct du prix de montage                                      |
| Messagerie professionnelle bloquée | Assistance      | Accès au devis à distance et essai complémentaire du bouton mobile depuis l’ancre |
| Portable reconditionné             | Ordinateurs     | Achat sur commande                                                                |
| Caméras extérieures                | Cameras         | Aide à la description de l’installation                                           |
| Photos disparues                   | Donnees         | Orientation vers la récupération plutôt que le seul transfert                     |

Les quatre raccourcis passent sur deux colonnes en dessous de 1 024 px. À 320 px la première carte commence environ 80 px plus haut. La configuration des avis et les tarifs restent inchangés.

### Lighthouse 13.9.1 sur le build local

| Page               | Performance | Accessibilité | Bonnes pratiques | SEO |   LCP |   CLS |
| ------------------ | ----------: | ------------: | ---------------: | --: | ----: | ----: |
| Accueil mobile     |          99 |           100 |               96 | 100 | 1,6 s | 0,036 |
| Services mobile    |         100 |           100 |              100 | 100 | 1,4 s | 0,001 |
| Contact mobile     |         100 |           100 |              100 | 100 | 1,4 s |     0 |
| Accueil ordinateur |         100 |           100 |               96 | 100 | 0,4 s | 0,002 |

Une mesure par configuration, réseau mobile simulé à 1 638 kbit/s, latence 150 ms et processeur ralenti quatre fois pour les essais mobiles. Sur l’accueil, le serveur local Vite répond volontairement 503 à l’API PHP des avis. Cela explique l’erreur console relevée. Les notes ne prédisent ni les performances terrain, ni le classement dans Google. Le JavaScript final représente 111,56 ko compressés.

### Partages et recherches de proximité

Les 11 pages ont des titres et descriptions Open Graph et Twitter cohérents avec leurs métadonnées. Le visuel commun de 1 200 × 630 et le favicon 48 × 48 répondent en HTTP 200 sur OVH et correspondent aux fichiers locaux. Le visuel met surtout en avant le dépannage et le montage. Les textes alternatifs sont ajoutés. Le rendu final et le cache propres à Facebook, WhatsApp ou Messenger restent à contrôler après publication.

L’échantillon de recherche web a retrouvé [Lagaly](https://lagaly-informatique.com/) pour le dépannage autour de Guignicourt et Corbeny, le montage gamer vers Villeneuve-sur-Aisne et les cours à domicile vers Guignicourt et Pontavert. Pour les caméras, des annuaires ressortent. Le domaine Mon Coin PC n’apparaissait dans aucun des quatre échantillons. Ce constat est limité aux résultats renvoyés par l’outil avant publication. Aucun relevé géolocalisé Google Maps ni accès aux données privées de Search Console.

## Après accord de publication

1. Sauvegarder la version en ligne. Transférer le contenu de `dist/`, y compris les quatre dossiers et le fichier caché `.htaccess`, en préservant la configuration PHP, le cache, le verrou des avis et les fichiers de suivi existants sur OVH. Exécuter `node scripts/check-canonical-live.mjs`.
2. Dans Search Console, vérifier la lecture de [sitemap.xml](https://moncoinpc.fr/sitemap.xml) et ses 11 URL, inspecter les quatre nouvelles pages et l’accueil, tester les URL actives et demander l’indexation si nécessaire. Comparer les canoniques après réexploration. Tester aussi le fil d’Ariane dans le [test des résultats enrichis](https://search.google.com/test/rich-results). Aucun affichage enrichi garanti.
3. Enregistrer les 28 jours précédant la mise en ligne. Comparer ensuite deux périodes de 28 jours, puis examiner la tendance à 90 jours. Séparer marque et hors marque, mobile et ordinateur, pages, impressions, clics et requêtes de service ou de commune. Rapprocher ces données des demandes qualifiées, devis acceptés et interventions. Un clic sur le téléphone ne prouve pas qu’un appel a abouti.
4. Sur Google Business Profile, confirmer l’URL sans www, les coordonnées, horaires et services réellement proposés. Prioriser les communes habituellement desservies. Si les clients ne sont pas accueillis à l’adresse, la masquer sur la fiche selon les [règles Google pour les zones desservies](https://support.google.com/business/answer/9157481?hl=fr). Vérifier le cas des dépôts sur rendez-vous avant de décider. Ne pas ouvrir de fiches par ville.
5. Pour une rubrique Réalisations, réunir des interventions réelles avec autorisation de publication, problème initial, solution et résultat vérifiable. Retirer données personnelles, numéros de série et détails sensibles des photos. Attendre ces éléments avant publication. Faire confirmer toute précision supplémentaire sur les garanties, délais ou matériel inclus dans les ventes.

## Fichiers

Créés : `src/content/business.ts` et `docs/SEO_AUDIT_2027.md`.

Modifiés :

- `src/App.tsx`, `src/content/servicePages.ts`, `src/index.css`, `index.html`.
- Dans `src/components/` : `Header.tsx`, `Footer.tsx`, `Hero.tsx`, `GoogleReviews.tsx`, `ServiceArea.tsx`, `MobileContactBar.tsx`, `PricingTerms.tsx`, `ScrollToTop.tsx`.
- Dans `src/pages/` : `Home.tsx`, `Services.tsx`, `ServiceDetail.tsx`, `Contact.tsx`, `LegalNotice.tsx` (soulignement du lien de l’hébergeur uniquement).
- `public/.htaccess`, `vite.config.ts`, `package.json`, `package-lock.json`, `scripts/build.mjs`, `scripts/check-prerender.mjs`, `scripts/check-canonical-live.mjs`, `README.md`, `PRODUCT.md`.

Le build régénère les HTML et le sitemap dans `dist/`. Les mesures, captures et le script de recette temporaire restent dans `.performance.local/`, hors Git et hors déploiement.
