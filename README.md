# Mon Coin PC

Site de [Mon Coin PC](https://moncoinpc.fr/) pour consulter les prestations, les tarifs
et demander un devis. React 19, TypeScript, Vite et Tailwind CSS génèrent onze pages
prérendues et une page 404. OVH héberge les fichiers statiques et deux API PHP.

## Démarrer en local

Installer Node.js 22 ou plus et npm, puis lancer depuis la racine du dépôt ce qui suit.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite, généralement [localhost:5173](http://localhost:5173).
Aucune clé privée n’est nécessaire. Vite ne lance pas PHP. En développement,
les avis de démonstration sont signalés. Un envoi manuel du formulaire peut
contacter Formspree. Les tests automatisés simulent les services externes.

## Vérifier et publier

| Commande                               | Utilisation                                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------- |
| `npm run validate`                     | Types, lint, format, liens de documentation, build, SEO et structure du HTML     |
| `npm run preview`                      | Aperçu du dernier build avec les routes et la 404. Les API locales répondent 503 |
| `npm run ci`                           | Validation complète avec tests PHP et navigateur                                 |
| `npm run test:php`                     | Avis simulés et compteurs de conversion isolés                                   |
| `npm run test:browser`                 | Après build, contrôle des pages et des devis sur quatre formats                  |
| `npm run test:docs`                    | Liens locaux Markdown et commandes npm documentées                               |
| `npm run format` et `npm run lint:fix` | Correction des fichiers sources et de configuration                              |

Pour les tests complets, installer PHP CLI 8.3 ou ultérieur et Chrome.
Les variables facultatives `PHP_BIN` et `CHROME_BIN` acceptent un chemin absolu
vers les exécutables, par exemple pour utiliser Brave.

**Publication manuelle** — lancer `npm run validate`, puis transférer le contenu de
`dist/` par FTP selon le [guide OVH](docs/OVH.md). Préserver les fichiers privés du serveur.

[GitHub Actions](.github/workflows/ci.yml) contrôle les pull requests, les push sur
`main` et les exécutions manuelles. Le workflow vérifie les dépendances, la syntaxe PHP
et le résultat de `npm run ci`. Il ne déploie rien.
[Dependabot](.github/dependabot.yml) propose des mises à jour hebdomadaires de npm
et des actions GitHub, sans fusion automatique configurée dans le dépôt.

## Documentation

- [Architecture et modification de l’offre](docs/ARCHITECTURE.md)
- [Formspree, avis Google, configuration privée et conversions](docs/INTEGRATIONS.md)
- [Déploiement OVH, redirections et contrôles après publication](docs/OVH.md)
- [Contexte métier](PRODUCT.md) et [licence MIT](LICENSE)

Les [vérifications historiques](docs/archives/VERIFICATION.md) et l’[audit SEO 2027](docs/archives/SEO_AUDIT_2027.md)
décrivent les versions examinées à l’époque. Pour les procédures actuelles, utiliser les guides ci-dessus.
