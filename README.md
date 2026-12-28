<p align="center">
  <a href="https://moncoinpc.fr/"><img src="src/assets/optimized/logo-192.webp" width="104" alt="Logo Mon Coin PC"></a>
</p>

<h1 align="center">Mon Coin PC</h1>

<p align="center">
  <strong>Votre PC, réparé. Votre besoin, compris.</strong><br>
  Dépannage, montage sur mesure et cours informatiques autour de Corbeny et Guignicourt.<br>
  Assistance logicielle et cours à distance partout en France.
</p>

<p align="center">
  <a href="https://github.com/OrelienG/MonCoinPC/actions/workflows/ci.yml"><img src="https://github.com/OrelienG/MonCoinPC/actions/workflows/ci.yml/badge.svg?branch=main" alt="Validation de la branche principale"></a>
  <img src="https://img.shields.io/badge/React-19-17242c?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-strict-17242c?logo=typescript" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/Vite-8-f56b2a?logo=vite&amp;logoColor=white" alt="Vite 8">
</p>

<p align="center">
  <a href="https://moncoinpc.fr/"><strong>Voir le site</strong></a> ·
  <a href="https://moncoinpc.fr/services">Services et tarifs</a> ·
  <a href="https://moncoinpc.fr/contact">Demander un devis</a>
</p>

|                  [Accueil sur ordinateur](docs/images/accueil.jpg)                   |                          [Sur mobile](docs/images/mobile.jpg)                          |
| :----------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------: |
| ![Accueil sur ordinateur avec accès au devis et aux tarifs](docs/images/accueil.jpg) | ![Accueil mobile avec les raccourcis Appeler, E-mail et Devis](docs/images/mobile.jpg) |

## Du problème au devis

Un PC qui ne démarre plus, un premier ordinateur à monter ou des photos à sauvegarder ?
Les visiteurs peuvent partir de leur besoin, consulter le tarif et retrouver la prestation
déjà sélectionnée dans leur demande de devis.

Le site présente **15 prestations** et **7 guides détaillés**. Vite génère les 11 pages
publiques et la page 404 en HTML. React prend ensuite en charge la navigation et les
interactions. Tailwind CSS gère les styles. Deux API PHP sur OVH servent les avis
Google et enregistrent les conversions agrégées.

## Démarrer en local

Avec Node.js 22.12 ou plus et npm, lancer depuis la racine du dépôt les commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite, généralement [localhost:5173](http://localhost:5173).
Aucune clé privée n’est nécessaire. Vite n’exécute pas PHP et les avis de démonstration
sont signalés en développement.

> [!IMPORTANT]
> Un envoi manuel du formulaire peut contacter Formspree, même en local.
> Pour tester le parcours sans envoyer de message, utiliser `npm run ci`.

## Vérifier et publier

| Objectif                                                      | Commande           |
| ------------------------------------------------------------- | ------------------ |
| Vérifier le code, la documentation, le SEO et générer `dist/` | `npm run validate` |
| Prévisualiser le dernier build                                | `npm run preview`  |
| Lancer la validation complète avec PHP et le navigateur       | `npm run ci`       |

**Publication sur OVH** — télécharger l’archive `dist` de la dernière [validation réussie sur main](https://github.com/OrelienG/MonCoinPC/actions/workflows/ci.yml?query=branch%3Amain+is%3Asuccess)
sous sept jours, ou utiliser le dossier `dist/` généré localement.
Suivre le [guide de transfert FTP](docs/OVH.md) pour préserver les fichiers privés du serveur.

<details>
<summary><strong>Tests spécialisés et configuration de la CI</strong></summary>

Les tests complets nécessitent PHP CLI 8.3 ou ultérieur et Chrome. Les variables
`PHP_BIN` et `CHROME_BIN` permettent de préciser les chemins des exécutables,
par exemple pour utiliser Brave.

| Commande                               | Contrôles                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `npm run test:browser`                 | Après build, navigation et devis sur quatre formats, axe à 390 et 1440 px    |
| `npm run test:php`                     | Avis simulés et compteurs de conversion isolés                               |
| `npm run test:assets`                  | Fichiers livrables et budgets gzip de 130 Kio de JavaScript et 11 Kio de CSS |
| `npm run test:docs`                    | Liens Markdown locaux et commandes npm documentées                           |
| `npm run format` et `npm run lint:fix` | Correction des sources et de la configuration                                |

La prévisualisation renvoie un statut 503 sur les API PHP. Les tests navigateur
simulent les services externes. Vérifier également au clavier et au lecteur d’écran.

[GitHub Actions](.github/workflows/ci.yml) contrôle les pull requests, les push sur
`main` et les exécutions manuelles. Le contrôle `verify` est obligatoire sur `main`.
Le workflow vérifie les dépendances, la syntaxe PHP et le résultat de `npm run ci`.
Le déploiement reste manuel. [Dependabot](.github/dependabot.yml) propose des mises
à jour hebdomadaires de npm et des actions GitHub.

</details>

## Guides du projet

- [Modifier les prestations, les tarifs et les pages](docs/ARCHITECTURE.md)
- [Configurer Formspree, les avis Google et les statistiques](docs/INTEGRATIONS.md)
- [Déployer sur OVH et contrôler les redirections](docs/OVH.md)
- [Comprendre le métier et la zone d’intervention](PRODUCT.md)

[Historique des vérifications](docs/archives/VERIFICATION.md) · [Audit SEO 2027](docs/archives/SEO_AUDIT_2027.md) · [Licence MIT](LICENSE)
