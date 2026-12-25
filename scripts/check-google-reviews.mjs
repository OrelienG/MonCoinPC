// Usage: node scripts/check-google-reviews.mjs /path/to/php
// Isolated fake Google responses; no secrets or real API calls.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, readFile, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const php = process.argv[2] ?? process.env.PHP_BIN ?? 'php';
// Linux can package ctype separately. Keep cURL unloaded so only the test double runs.
const modules = execFileSync(php, ['-n', '-m'], { encoding: 'utf8' }).split(/\s+/);
const phpArgs = modules.includes('ctype') ? ['-n'] : ['-n', '-d', 'extension=ctype'];
const root = await mkdtemp(join(tmpdir(), 'moncoinpc-reviews-test-'));
const runner = `<?php
$_SERVER['REQUEST_METHOD'] = 'GET';
ini_set('error_log', __DIR__ . '/error.log');
$fixture = json_decode(file_get_contents(__DIR__ . '/fixture.json'), true);
$calls = 0;
$requestUrl = null;
$requestHeaders = [];
foreach (['CURLOPT_RETURNTRANSFER','CURLOPT_TIMEOUT','CURLOPT_HTTPHEADER','CURLOPT_POST','CURLOPT_POSTFIELDS','CURLINFO_HTTP_CODE'] as $i => $name) define($name, $i + 1);
function curl_init($url) {
    $GLOBALS['requestUrl'] = $url;
    if (str_contains($url, 'searchText')) throw new RuntimeException('Unexpected Text Search');
    if (!str_contains($url, '/places/ChIJNff71LGl6UcR82dWI-Wmhd4?')) throw new RuntimeException('Wrong place');
    return true;
}
function curl_setopt_array($curl, $options) { $GLOBALS['requestHeaders'] = $options[CURLOPT_HTTPHEADER]; return true; }
function curl_setopt($curl, $option, $value) { return true; }
function curl_exec($curl) { $GLOBALS['calls']++; return json_encode($GLOBALS['fixture']['place']); }
function curl_getinfo($curl, $option) { return $GLOBALS['fixture']['status']; }
function curl_close($curl) {}
ob_start();
register_shutdown_function(function () {
    $body = ob_get_clean();
    echo json_encode(['status' => http_response_code() ?: 200, 'body' => json_decode($body, true), 'calls' => $GLOBALS['calls'], 'url' => $GLOBALS['requestUrl'], 'headers' => $GLOBALS['requestHeaders']]);
});
require __DIR__ . '/api/google-reviews.php';
`;
const cache = (age, count = 10) => ({
  rating: 5,
  reviewCount: count,
  reviews: [],
  updatedAt: new Date(Date.now() - age * 3600000).toISOString(),
});
const valid = {
  rating: 5,
  userRatingCount: 12,
  reviews: Array.from({ length: 5 }, (_, index) => ({
    rating: 5,
    text: { text: `Avis de test ${index + 1}` },
    authorAttribution: { displayName: `Auteur de test ${index + 1}` },
  })),
  googleMapsUri: 'https://maps.google.com/',
};
const cases = [
  { name: 'fresh', cached: cache(1), code: 200, count: 10, calls: 0 },
  { name: 'expired-but-new-filemtime', cached: cache(25), code: 200, count: 12, calls: 1 },
  {
    name: 'old-cache-google-error',
    cached: cache(360),
    fail: true,
    code: 200,
    count: 10,
    calls: 1,
  },
  { name: 'bounded-stale-fallback', cached: cache(25), fail: true, code: 200, count: 10, calls: 1 },
  { name: 'invalid-cache', cached: 'invalid JSON', code: 200, count: 12, calls: 1 },
  { name: 'missing-cache', code: 200, count: 12, calls: 1 },
  { name: 'future-cache', cached: cache(-24), code: 200, count: 12, calls: 1 },
  {
    name: 'incomplete-google-response',
    cached: cache(360),
    incomplete: true,
    code: 200,
    count: 10,
    calls: 1,
  },
  { name: 'google-forbidden-no-cache', fail: true, googleStatus: 403, code: 502, calls: 1 },
  {
    name: 'strict-zero-requests',
    cached: cache(360),
    disabled: true,
    code: 200,
    count: 10,
    calls: 0,
  },
  { name: 'strict-zero-requests-no-cache', disabled: true, code: 503, calls: 0 },
];
try {
  for (const test of cases) {
    const directory = join(root, test.name);
    await mkdir(join(directory, 'api'), { recursive: true });
    await copyFile('public/api/google-reviews.php', join(directory, 'api/google-reviews.php'));
    await writeFile(
      join(directory, 'moncoinpc-google.php'),
      test.disabled
        ? "<?php return ['refreshEnabled' => false];"
        : "<?php return ['apiKey' => 'dummy-test-only'];",
    );
    await writeFile(
      join(directory, 'fixture.json'),
      JSON.stringify({
        status: test.googleStatus ?? (test.fail ? 503 : 200),
        place:
          test.googleStatus === 403
            ? {
                error: {
                  status: 'PERMISSION_DENIED',
                  message: 'DO_NOT_LOG_SECRET',
                  details: [{ reason: 'API_KEY_SERVICE_BLOCKED' }],
                },
              }
            : test.incomplete
              ? {}
              : valid,
      }),
    );
    await writeFile(join(directory, 'run.php'), runner);
    if (test.cached !== undefined)
      await writeFile(
        join(directory, 'moncoinpc-google-reviews-cache.json'),
        typeof test.cached === 'string' ? test.cached : JSON.stringify(test.cached),
      );
    const execute = () =>
      JSON.parse(
        execFileSync(php, [...phpArgs, join(directory, 'run.php')], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        }),
      );
    const result = execute();
    assert.equal(result.status, test.code, test.name);
    assert.equal(result.calls, test.calls, test.name);
    assert.equal(result.body.reviewCount, test.count, test.name);
    if (result.calls) {
      assert.equal(
        result.url,
        'https://places.googleapis.com/v1/places/ChIJNff71LGl6UcR82dWI-Wmhd4?languageCode=fr&regionCode=FR',
      );
      assert.deepEqual(result.headers, [
        'Content-Type: application/json',
        'X-Goog-Api-Key: dummy-test-only',
        'X-Goog-FieldMask: displayName,rating,userRatingCount,reviews,googleMapsUri',
      ]);
    }
    if (test.count === 12) {
      const saved = JSON.parse(
        await readFile(join(directory, 'moncoinpc-google-reviews-cache.json'), 'utf8'),
      );
      assert.equal(saved.reviewCount, 12);
      assert.deepEqual(result.body.reviews, valid.reviews);
      assert.deepEqual(saved.reviews, valid.reviews);
      assert.ok(Date.now() - Date.parse(saved.updatedAt) < 60000);
    }
    if (test.fail) {
      // Changing FTP/mtime cannot bypass the persisted retry timestamp.
      await writeFile(
        join(directory, 'moncoinpc-google-reviews-refresh.lock'),
        String(Math.floor(Date.now() / 1000) - 23 * 3600),
      );
      const retry = execute();
      assert.equal(retry.calls, 0, 'No repeated Google call during retry backoff');
      assert.equal(retry.status, test.count ? 200 : 503);
    }
    if (test.googleStatus === 403) {
      const log = await readFile(join(directory, 'error.log'), 'utf8');
      assert.ok(log.includes('HTTP 403 PERMISSION_DENIED API_KEY_SERVICE_BLOCKED'));
      assert.ok(!log.includes('DO_NOT_LOG_SECRET'));
    }
  }
  console.log(
    'Google reviews: 11 isolated PHP scenarios passed, including 24h retry cap, stale fallback, zero-request mode and safe 403 diagnostics. No real API call.',
  );
} finally {
  assert.ok(root.startsWith(join(tmpdir(), 'moncoinpc-reviews-test-')));
  await rm(root, { recursive: true, force: true });
}
