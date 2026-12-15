import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const titles = new Set();
for (const route of ['', 'services', 'contact', 'legal-notice']) {
  const html = await readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `H1: ${route}`);
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
  assert.ok(html.includes(`href="https://www.moncoinpc.fr/${route}"`));
  assert.ok(!html.includes('name="robots" content="noindex"'));
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title);
  titles.add(title);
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
assert.equal(titles.size, 4);
const notFound = await readFile('dist/404.html', 'utf8');
assert.ok(notFound.includes('name="robots" content="noindex"'));
assert.ok(!notFound.includes('rel="canonical"'));
console.log(
  'Prérendu : contenu, 14 services, cours, montage accompagné, formulaire, métadonnées et 404 validés.',
);
