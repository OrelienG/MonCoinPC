import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

// Serve only an isolated copy. The default stats path is above the web root.
const root = await mkdtemp(join(tmpdir(), 'moncoinpc-conversions-'));
const web = join(root, 'public');
const stats = join(root, 'moncoinpc-conversions.json');
let server;
try {
  await mkdir(join(web, 'api'), { recursive: true });
  await copyFile('public/api/conversions.php', join(web, 'api/conversions.php'));
  await writeFile(join(web, 'moncoinpc-analytics.php'), "<?php return ['readKey'=>'local-test'];");
  server = spawn(process.env.PHP_BIN ?? 'php', ['-n', '-S', '127.0.0.1:0', '-t', web], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  await once(server, 'spawn');
  const lines = createInterface({ input: server.stderr });
  const [line] = await once(lines, 'line', { signal: AbortSignal.timeout(5000) });
  const origin = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(origin, line);
  const url = origin + '/api/conversions.php';
  async function request(status, options = {}, query = '') {
    const response = await fetch(url + query, {
      ...options,
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    });
    assert.equal(response.status, status);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    return response.text();
  }
  const read = async () => JSON.parse(await request(200, {}, '?key=local-test'));
  const post = (event, status = 204, site = 'same-origin', dimensions = {}) =>
    request(status, {
      method: 'POST',
      headers: { 'Sec-Fetch-Site': site },
      body: JSON.stringify({ event, ...dimensions }),
    });
  await request(404);
  await request(404, {}, '?key=incorrect');
  await request(405, { method: 'PUT' });
  await post('unknown', 422);
  await post('phone_click', 403, 'cross-site');
  assert.deepEqual(await read(), { version: 1, totals: {}, days: {} });
  await writeFile(
    stats,
    JSON.stringify({
      version: 1,
      totals: { phone_click: 2 },
      days: { '2000-01-01': { phone_click: 2 } },
      byPage: { '2000-01-01': { '/': { phone_click: 2 } } },
    }),
  );
  const events = [
    'phone_click',
    'email_click',
    'quote_click',
    'service_quote_click',
    'form_start',
    'form_success',
    'google_reviews_click',
  ];
  const start = new Date().toISOString().slice(0, 10);
  for (const event of events) await post(event);
  await post('form_success', 204, 'same-origin', { page: '/contact', category: 'Formation' });
  const data = await read();
  const end = new Date().toISOString().slice(0, 10);
  assert.deepEqual(data, JSON.parse(await readFile(stats, 'utf8')));
  const expected = Object.fromEntries(events.map((event) => [event, 1]));
  expected.form_success++;
  assert.deepEqual(data.totals, { ...expected, phone_click: 3 });
  for (const day of Object.keys(data.days)) assert.ok(day === start || day === end);
  for (const event of events)
    assert.equal(
      Object.values(data.days).reduce((sum, day) => sum + (day[event] ?? 0), 0),
      expected[event],
    );
  assert.deepEqual(Object.values(data.byPage), [{ '/contact': { form_success: 1 } }]);
  assert.deepEqual(Object.values(data.byCategory), [{ Formation: { form_success: 1 } }]);
  await post('form_start', 204, 'same-origin', {
    page: '/contact?test=private',
    category: 'private',
    name: 'private',
  });
  const filtered = await read();
  assert.deepEqual(filtered.byPage, data.byPage);
  assert.deepEqual(filtered.byCategory, data.byCategory);
  assert.ok(!JSON.stringify(filtered).includes('private'));
  console.log('Conversions PHP vérifiées : compatibilité, filtrage, 7 événements et rétention.');
} finally {
  if (server?.pid && server.exitCode === null && server.signalCode === null) {
    const closed = once(server, 'close');
    server.kill();
    await closed;
  }
  await rm(root, { recursive: true, force: true });
}
