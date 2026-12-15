import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const titles = new Set();
const detailRoutes = ['depannage-informatique', 'cours-informatique', 'montage-pc'];
const routes = ['', 'services', 'contact', 'legal-notice', ...detailRoutes];
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes('Sitemap: https://moncoinpc.fr/sitemap.xml'));
assert.ok(!sitemap.includes('www.moncoinpc.fr'));
assert.equal((sitemap.match(/<loc>/g) ?? []).length, routes.length);
for (const route of routes) {
  const html = await readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `H1: ${route}`);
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
  assert.equal(schema.email, 'contact@moncoinpc.fr');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title);
  titles.add(title);
  assert.ok(sitemap.includes(`https://moncoinpc.fr/${route}`), `Sitemap: ${route}`);
  for (const related of detailRoutes) {
    assert.ok(html.includes(`href="/${related}"`), `Internal link: ${route} -> ${related}`);
  }
  if (detailRoutes.includes(route)) {
    assert.equal((html.match(/<details\b/g) ?? []).length, 3, `FAQ: ${route}`);
    assert.ok(html.includes('40 minutes de trajet aller'));
    const category = {
      'depannage-informatique': 'Reparation',
      'cours-informatique': 'Formation',
      'montage-pc': 'Assemblage',
    }[route];
    assert.ok(html.includes(`/contact?category=${category}#devis`));
    assert.ok(html.includes('aria-label="Fil d’Ariane"'));
  }
  if (route === 'services') {
    assert.equal((html.match(/<article\b/g) ?? []).length, 14);
    assert.ok(html.includes('diagnostic gratuit si vous faites réaliser'));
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
    for (const category of ['Formation', 'MontageAccompagne']) {
      assert.ok(html.includes(`value="${category}"`));
    }
    assert.ok(html.includes('<form'));
    assert.match(html, /<form\b[^>]*action="https:\/\/formspree\.io\/f\/mjkylbaq"/);
    assert.match(html, /<form\b[^>]*method="post"/);
  }
}
assert.equal(titles.size, routes.length);
const notFound = await readFile('dist/404.html', 'utf8');
assert.ok(notFound.includes('name="robots" content="noindex"'));
assert.ok(!notFound.includes('rel="canonical"'));
console.log(
  'Prérendu : 7 pages, maillage interne, sitemap, 14 services, FAQ, formulaire, métadonnées et 404 validés.',
);
