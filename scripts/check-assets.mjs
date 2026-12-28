import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { routes } from './expected-routes.mjs';

// GitHub includes hidden files for .htaccess. Reject unexpected files before upload.
const required = new Set([
  '.htaccess',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'favicon.png',
  'og.png',
  'api/google-reviews.php',
  'api/conversions.php',
  ...routes.map((route) => (route ? route + '/index.html' : 'index.html')),
]);
const budgets = { js: 130 * 1024, css: 11 * 1024 };
const totals = { js: 0, css: 0 };
async function inspect(dir) {
  for (const entry of await readdir('dist/' + dir, { withFileTypes: true })) {
    const path = dir + entry.name;
    if (entry.isDirectory()) {
      assert.ok(!dir && ['assets', 'api', ...routes].includes(entry.name), path);
      await inspect(path + '/');
      continue;
    }
    assert.ok(entry.isFile(), path);
    if (required.delete(path)) continue;
    const match = /^assets\/[\w-]+-[\w-]{8}\.(js|css|webp)$/.exec(path);
    assert.ok(match, 'Fichier inattendu dans dist : ' + path);
    const ext = match[1];
    if (ext in totals) totals[ext] += gzipSync(await readFile('dist/' + path)).length;
  }
}
await inspect('');
assert.deepEqual([...required], [], 'Fichiers manquants dans dist');
for (const [ext, limit] of Object.entries(budgets)) {
  const size = totals[ext];
  const result = ext + ' gzip : ' + (size / 1024).toFixed(2) + ' Kio / ' + limit / 1024 + ' Kio';
  console.log(result);
  assert.ok(size > 0 && size <= limit, result);
}
