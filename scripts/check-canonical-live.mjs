// Run after uploading dist to OVH. Read-only requests; no form submissions.
import assert from 'node:assert/strict';

const origin = 'https://moncoinpc.fr';
const routes = [
  '',
  'services',
  'contact',
  'legal-notice',
  'depannage-informatique',
  'cours-informatique',
  'montage-pc',
  'vente-ordinateurs',
  'installation-cameras',
  'recuperation-donnees',
  'entretien-optimisation',
];
const request = (url) => fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
for (const route of routes) {
  const canonical = `${origin}/${route}`;
  const page = await request(canonical);
  assert.equal(page.status, 200, canonical);
  const html = await page.text();
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), canonical);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`), canonical);
  assert.ok(!html.includes('https://www.moncoinpc.fr'), canonical);
  const query = '?source=canonical-check&category=Assemblage';
  for (const base of [
    'http://moncoinpc.fr',
    'http://www.moncoinpc.fr',
    'https://www.moncoinpc.fr',
  ]) {
    for (const suffix of route ? ['', '/', '/index.html'] : ['', 'index.html']) {
      const source = `${base}/${route}${suffix}${query}`;
      const response = await request(source);
      assert.equal(response.status, 301, source);
      assert.equal(response.headers.get('location'), canonical + query, source);
    }
  }
  const withQuery = await request(canonical + query);
  assert.equal(withQuery.status, 200, canonical + query);
}
const sitemap = await request(`${origin}/sitemap.xml`);
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
assert.ok(!xml.includes('www.moncoinpc.fr'));
assert.equal((xml.match(/<loc>/g) ?? []).length, routes.length);
for (const route of routes) assert.ok(xml.includes(`<loc>${origin}/${route}</loc>`));
const robots = await request(`${origin}/robots.txt`);
assert.equal(robots.status, 200);
assert.ok((await robots.text()).includes(`Sitemap: ${origin}/sitemap.xml`));
const missing = await request(`${origin}/page-inconnue-controle-canonique`);
assert.equal(missing.status, 404);
assert.ok((await missing.text()).includes('content="noindex"'));
console.log(
  'Production : 11 pages canoniques, redirections directes avec paramètres, sitemap, robots et 404 validés.',
);
