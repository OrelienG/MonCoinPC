import { detailCategories, detailRoutes, routes } from './expected-routes.mjs';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const output = await readdir('dist', { recursive: true });
for (const file of output) {
  assert.doesNotMatch(
    file,
    /(^|[\\/])(?:moncoinpc-.*|\.env.*|\.bash_profile|maquette|.*\.lock)$/i,
    'Unexpected deployment file: ' + file,
  );
}
for (const endpoint of ['google-reviews.php', 'conversions.php']) {
  assert.equal(
    await readFile('dist/api/' + endpoint, 'utf8'),
    await readFile('public/api/' + endpoint, 'utf8'),
  );
}
const titles = new Set();
for (const [file, width, height] of [
  ['og.png', 1200, 630],
  ['favicon.png', 48, 48],
]) {
  const image = await readFile('dist/' + file);
  assert.equal(image.toString('ascii', 1, 4), 'PNG');
  assert.equal(image.readUInt32BE(16), width);
  assert.equal(image.readUInt32BE(20), height);
}

const descriptions = new Set();
const htaccess = await readFile('dist/.htaccess', 'utf8');
const privateRule = htaccess.match(/^RewriteRule (\S+) - \[F,L,NC\]$/m);
assert.ok(privateRule);
const blocked = new RegExp(privateRule[1], 'i');
for (const file of [
  'moncoinpc-google.php',
  'moncoinpc-analytics.php',
  'moncoinpc-conversions.json',
  'moncoinpc-google-reviews-cache.json',
  'moncoinpc-google-reviews-refresh.lock',
  '.bash_profile',
])
  assert.match(file, blocked);
for (const path of [
  ...routes,
  'api/google-reviews.php',
  'api/conversions.php',
  'sitemap.xml',
  'robots.txt',
])
  assert.doesNotMatch(path, blocked);
const routePatterns = [
  ...htaccess
    .replace(privateRule[0], '')
    .matchAll(/^Rewrite(?:Rule|Cond) .+?\(([^()\n]*\|[^()\n]*)\)/gm),
];
assert.equal(routePatterns.length, 4);
for (const [, pattern] of routePatterns)
  assert.deepEqual(pattern.split('|').sort(), routes.slice(1).sort());
const contact = await readFile('dist/contact/index.html', 'utf8');
const pages = new Map();
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes('Sitemap: https://moncoinpc.fr/sitemap.xml'));
assert.ok(!sitemap.includes('www.moncoinpc.fr'));
assert.equal((sitemap.match(/<loc>/g) ?? []).length, routes.length);
for (const route of routes) {
  const html = await readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `H1: ${route}`);
  assert.match(html, /<\/main>\s*<div data-nosnippet="">\s*<footer\b/, route);
  assert.ok(!html.match(/<main\b[^>]*data-nosnippet/), route);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
  assert.ok(html.includes(`href="https://moncoinpc.fr/${route}"`));
  assert.ok(!html.includes('name="robots" content="noindex"'));
  assert.ok(!html.includes('https://www.moncoinpc.fr'), `Old origin: ${route}`);
  assert.ok(html.includes(`property="og:url" content="https://moncoinpc.fr/${route}"`));
  for (const tag of ['property="og:image"', 'name="twitter:image"']) {
    assert.ok(html.includes(`${tag} content="https://moncoinpc.fr/og.png"`));
  }
  const schema = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? '{}',
  );
  assert.equal(schema.url, 'https://moncoinpc.fr');
  assert.equal(schema.foundingDate, '2025-04');
  assert.equal(schema.openingHours, undefined, route);
  assert.equal(schema.openingHoursSpecification, undefined, route);
  if (!route || route === 'contact') assert.ok(html.includes('uniquement sur rendez-vous'), route);
  const logo = new URL(schema.logo);
  assert.equal(logo.origin, 'https://moncoinpc.fr');
  assert.ok((await readFile('dist' + logo.pathname)).length > 0);
  const secondary = JSON.parse(
    [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)][1]?.[1] ?? '{}',
  );
  if (!route) {
    for (const id of ['avis', 'choix', 'diagnostic', 'secteur'])
      assert.ok(html.includes('id="' + id + '"'), id);
    assert.ok(html.includes('Lire les avis sur Google'));
    assert.doesNotMatch(html, /\d+ avis Google|Aperçu local|Maquette locale/);
    assert.ok(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'));

    assert.equal(secondary['@type'], 'WebSite');
    assert.equal(secondary.publisher['@id'], schema['@id']);
    assert.equal(secondary.url, 'https://moncoinpc.fr/');
  }
  assert.equal(schema.email, 'contact@moncoinpc.fr');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs on ' + route);
  for (const [, refs] of html.matchAll(
    /\s(?:aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g,
  )) {
    for (const id of refs.split(/\s+/))
      assert.ok(ids.includes(id), 'Missing target ' + id + ' on ' + route);
  }
  assert.ok(html.includes('href="#main-content"') && ids.includes('main-content'));
  titles.add(title);
  pages.set('/' + route, html);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description), route);
  descriptions.add(description);
  for (const [attr, prefix] of [
    ['property', 'og'],
    ['name', 'twitter'],
  ]) {
    for (const [name, value] of [
      ['title', title],
      ['description', description],
    ])
      assert.ok(
        html.includes(attr + '="' + prefix + ':' + name + '" content="' + value + '"'),
        route,
      );
    assert.match(html, new RegExp(attr + '="' + prefix + ':image:alt"\\s+content="Mon Coin PC'));
  }
  if (route === 'depannage-informatique')
    assert.ok(html.includes('href="/contact?category=Assistance#devis"'));

  assert.ok(sitemap.includes('<loc>https://moncoinpc.fr/' + route + '</loc>'));
  assert.ok(schema.areaServed.some((place) => place.name === 'Corbeny'));
  const towns = schema.areaServed.map((place) => place.name);
  assert.equal(new Set(towns).size, 20, route);
  if (!route) {
    const area = html.match(/<section[^>]*id="secteur"[^>]*>[\s\S]*?<\/section>/)?.[0];
    for (const town of towns) assert.ok(area?.includes(town), town);
  }
  assert.ok(schema.sameAs.some((url) => url.includes('facebook.com/')));
  assert.ok(html.includes('href="tel:+33666397517"'));
  for (const [, category] of html.matchAll(/href="\/contact\?category=(\w+)#devis"/g))
    assert.ok(contact.includes('value="' + category + '"'), category);
  if (!route)
    assert.ok(html.replace(/<[^>]+>/g, '').includes('Votre informatique. Votre besoin, compris.'));
  for (const related of detailRoutes) {
    assert.ok(html.includes(`href="/${related}"`), `Internal link: ${route} -> ${related}`);
  }
  if (detailRoutes.includes(route)) {
    assert.equal((html.match(/<details\b/g) ?? []).length, 3, `FAQ: ${route}`);
    assert.ok(html.includes('40 minutes de route'));
    const category = detailCategories[route];
    assert.ok(html.includes(`/contact?category=${category}#devis`));
    assert.ok(html.includes('aria-label="Fil d’Ariane"'));
    const [service, trail] = secondary['@graph'];
    assert.equal(service['@type'], 'Service');
    const mobileNav = html.match(/<nav aria-label="Contact rapide"[\s\S]*?<\/nav>/)?.[0];
    assert.ok(mobileNav?.includes('/contact?category=' + category + '#devis'), route);
    assert.equal(service.url, 'https://moncoinpc.fr/' + route);
    assert.equal(service.provider['@id'], schema['@id']);
    assert.deepEqual(service.areaServed, schema.areaServed);
    assert.ok(html.includes(service.serviceType));
    const remoteCategory = { Formation: 'Formation', Reparation: 'Assistance' }[category];
    if (remoteCategory) {
      assert.equal(service.availableChannel.servicePhone.areaServed.name, 'France');
      const target = '/contact?category=' + remoteCategory + '#devis';
      assert.equal(service.availableChannel.serviceUrl, 'https://moncoinpc.fr' + target);
      assert.ok(html.includes('href="' + target + '"'));
    } else assert.equal(service.availableChannel, undefined);
    assert.equal(trail['@type'], 'BreadcrumbList');
    assert.equal(trail.itemListElement.at(-1).item, service.url);
    assert.equal(
      (html.match(/<nav aria-label="Autres prestations"[\s\S]*?<\/nav>/)?.[0].match(/<a /g) ?? [])
        .length,
      3,
    );
  }
  if (route === 'services') {
    assert.equal((html.match(/<article\b/g) ?? []).length, 15);
    assert.ok(html.includes('Diagnostic offert si vous me confiez la réparation'));
    assert.equal(secondary['@id'], schema['@id']);
    assert.equal(secondary.hasOfferCatalog.itemListElement.length, 15);
    for (const { itemOffered } of secondary.hasOfferCatalog.itemListElement) {
      assert.ok(html.includes(itemOffered.name));
      const url = new URL(itemOffered.url);
      assert.equal(url.origin, 'https://moncoinpc.fr');
      assert.ok(routes.includes(url.pathname.slice(1)));
      if (url.hash)
        assert.ok(
          html.includes('id="' + url.hash.slice(1) + '"') ||
            (await readFile('dist' + url.pathname + '/index.html', 'utf8')).includes(
              'id="' + url.hash.slice(1) + '"',
            ),
        );
    }
    assert.ok(html.includes('Cours et accompagnement informatique'));
    assert.ok(html.includes('Montage de PC accompagné'));
    assert.ok(html.includes('aria-label="Accès rapide aux services"'));
    for (const group of ['repair', 'improve', 'install', 'learn']) {
      assert.ok(html.includes(`href="/services#services-${group}"`));
      assert.ok(html.includes(`id="services-${group}"`));
    }
    assert.equal((html.match(/<details\b/g) ?? []).length, 2);
    for (const category of ['Formation', 'MontageAccompagne']) {
      assert.ok(html.includes(`/contact?category=${category}#devis`));
    }
  }
  if (route === 'contact') {
    assert.ok(html.includes('je vous rappelle'));
    for (const category of ['Formation', 'MontageAccompagne']) {
      assert.ok(html.includes(`value="${category}"`));
    }
    assert.ok(html.includes('<form'));
    assert.match(html, /<form\b[^>]*action="https:\/\/formspree\.io\/f\/mjkylbaq"/);
    assert.match(html, /<form\b[^>]*method="post"/);
  }
}
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
    const url = new URL(href, 'https://moncoinpc.fr');
    const target = pages.get(url.pathname);
    assert.ok(target, path + ' -> ' + href);
    if (url.hash)
      assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), path + ' -> ' + href);
  }
}
assert.equal(titles.size, routes.length);
const notFound = await readFile('dist/404.html', 'utf8');
assert.ok(notFound.includes('name="robots" content="noindex"'));
assert.ok(!notFound.includes('rel="canonical"'));
console.log(
  'Prérendu : 11 pages, maillage interne, sitemap, 15 services, FAQ, formulaire, métadonnées et 404 validés.',
);
