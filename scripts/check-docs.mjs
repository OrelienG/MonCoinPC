import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

const { scripts } = JSON.parse(await readFile('package.json', 'utf8'));
const guides = (await readdir('docs')).filter((name) => name.endsWith('.md'));
const files = ['README.md', 'PRODUCT.md', ...guides.map((name) => join('docs', name))];
let links = 0;
for (const file of files) {
  const markdown = await readFile(file, 'utf8');
  for (const [, target] of markdown.matchAll(/\]\(([^\s)#?]+)(?:[#?][^)]*)?\)/g)) {
    if (/^[a-z]+:|^\/\//i.test(target)) continue;
    await access(resolve(dirname(file), decodeURIComponent(target))).catch(() => {
      assert.fail(`${file} — lien introuvable vers ${target}`);
    });
    links++;
  }
  for (const [, name] of markdown.matchAll(/\bnpm run ([\w:-]+)/g)) {
    assert.ok(Object.hasOwn(scripts, name), `${file} — commande inconnue npm run ${name}`);
  }
}
console.log(`Documentation vérifiée, ${files.length} fichiers et ${links} liens locaux.`);
