import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import axe from 'axe-core';
import { preview } from 'vite';
import { routes } from './expected-routes.mjs';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const paths = Array.from(
  sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
  (match) => new URL(match[1]).pathname,
);
assert.deepEqual([...paths].sort(), routes.map((route) => '/' + route).sort());
const viewports = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1440, 900],
];
const fixture = {
  rating: 5,
  reviewCount: 13,
  reviews: Array.from({ length: 5 }, (_, i) => ({ rating: 5, text: { text: 'Test ' + i } })),
};

const violations = new Set();
async function checkAccessibility(page, label) {
  await page.addScriptTag({ content: axe.source });
  const issues = await page.evaluate(async () => {
    const result = await globalThis.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    });
    return result.violations.flatMap((rule) =>
      rule.nodes.map((node) =>
        [rule.id, node.target.join(' '), node.failureSummary, rule.helpUrl].join(' '),
      ),
    );
  });
  for (const issue of issues) violations.add(label + ' ' + issue);
}

async function check(browser, origin, width, height) {
  const mobile = width < 768;
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: mobile,
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  let reviewsAvailable = true;
  let submissions = 0;
  const conversions = [];
  // Only serve the local build. Never call Google, analytics or a real recipient.
  await page.context().route('**/*', (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === 'https://formspree.io') {
      if (request.method() === 'POST') submissions++;
      return route.fulfill({
        status: 200,
        headers: {
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'POST, OPTIONS',
          'access-control-allow-headers': '*',
        },
        json: { ok: true, next: '/' },
      });
    }
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/api/google-reviews.php')
      return reviewsAvailable
        ? route.fulfill({ json: fixture })
        : route.fulfill({ status: 503, json: {} });
    if (url.pathname === '/api/conversions.php') {
      conversions.push(request.postDataJSON());
      return route.fulfill({ status: 204 });
    }
    return request.method() === 'GET' ? route.continue() : route.abort();
  });
  const click = (selector) =>
    mobile ? page.locator(selector).tap() : page.locator(selector).click();
  for (const path of [...paths, '/missing-test-page']) {
    const response = await page.goto(origin + path);
    const label = width + 'px ' + path;
    assert.equal(response.status(), path === '/missing-test-page' ? 404 : 200, label);
    assert.equal(await page.locator('h1').count(), 1, label);
    if (path === '/services') {
      const shortcuts = await page
        .locator('nav[aria-label="Accès rapide aux services"] a')
        .evaluateAll((links) =>
          links.map((link) => {
            const row = link.getBoundingClientRect();
            const nav = link.parentElement.getBoundingClientRect();
            const text = link.querySelector('span').getBoundingClientRect();
            const arrow = link.querySelector('svg').getBoundingClientRect();
            const aligned =
              globalThis.innerWidth < 640
                ? row.width === nav.width && row.right - arrow.right <= 8
                : arrow.left - text.right <= 8;
            return (
              aligned &&
              row.height >= 44 &&
              arrow.left >= text.right &&
              Math.abs(arrow.top + arrow.height / 2 - text.top - text.height / 2) <= 4
            );
          }),
        );
      assert.equal(shortcuts.length, 4);
      assert.ok(shortcuts.every(Boolean), label + ' misaligned service shortcut');
    }
    if (path === '/') {
      if (width > 760) {
        const cards = await page.locator('.choices a').evaluateAll((links) =>
          links.map((link) => {
            const price = link.querySelector('div').getBoundingClientRect();
            const description = link.querySelector('p').getBoundingClientRect();
            return price.width >= link.clientWidth * 0.7 && price.top >= description.bottom - 1;
          }),
        );
        assert.equal(cards.length, 3);
        assert.ok(cards.every(Boolean), label + ' compressed home cards');
      }
      assert.equal(
        await page.locator('.actions a[href="/services"]').innerText(),
        'Voir les tarifs',
      );
    }
    if (path !== '/legal-notice' && path !== '/missing-test-page') {
      const target =
        {
          '/': '.intro .cta',
          '/services': 'main h1 + p',
          '/contact': 'main a[href^="tel:"]',
        }[path] ?? 'main header a[data-conversion="service_quote_click"]';
      const visible = await page
        .locator(target)
        .first()
        .evaluate((element) => {
          const rect = element.getBoundingClientRect();
          const bar = document.querySelector('.mobile-contact');
          const bottom = bar?.getBoundingClientRect().top || globalThis.innerHeight;
          return rect.height > 0 && rect.top >= 0 && rect.bottom <= bottom;
        });
      assert.ok(visible, label + ' initial viewport: ' + target);
    }
    if (width === 390 || width === 1440) {
      if (path === '/') await page.locator('.rating[href="/#avis"]').waitFor();
      await checkAccessibility(page, label);
    }
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      label + ' overflow',
    );
    assert.ok(
      await page.evaluate(() =>
        [...document.images].every((img) => img.naturalWidth && img.hasAttribute('alt')),
      ),
      label + ' image',
    );
  }
  await page.goto(origin + '/');
  await page.locator('.rating[href="/#avis"]').waitFor();
  assert.match(await page.locator('.rating').innerText(), /13 avis Google/);
  await click('.rating');
  await click('button[aria-label="Afficher l’avis suivant"]');
  assert.equal(await page.locator('blockquote').textContent(), 'Test 1');
  await click('#diagnostic summary');
  await click('.process a');
  assert.ok(await page.locator('#diagnostic').evaluate((el) => el.open));
  await click('#secteur details summary');
  const towns = page.locator('#secteur details');
  assert.ok(
    await towns.evaluate((element) => {
      const summary = element.querySelector('summary');
      return (
        globalThis.getComputedStyle(summary).color ===
        globalThis.getComputedStyle(document.querySelector('#secteur h2')).color
      );
    }),
    'Service area label should use the same dark text as its heading',
  );
  assert.match(await towns.innerText(), /Villeneuve-sur-Aisne \(Guignicourt\)/);
  assert.match(await towns.innerText(), /Reims/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  reviewsAvailable = false;
  await page.reload();
  await page.locator('.rating[href^="https://"]').waitFor();
  assert.equal(await page.locator('blockquote').count(), 0);
  if (mobile) {
    await click('button[aria-label="Ouvrir le menu"]');
    await page.keyboard.press('Escape');
    await page.locator('#mobile-navigation').waitFor({ state: 'hidden' });
  }
  await page.goto(origin + '/services');
  const targets = await page
    .locator('nav[aria-label="Accès rapide aux services"] a')
    .evaluateAll((links) => links.map((link) => link.hash));
  assert.equal(new Set(targets).size, 4);
  for (const hash of targets) {
    await click('a[href$="' + hash + '"]');
    await page.waitForFunction(
      (target) =>
        globalThis.location.hash === target &&
        document.activeElement === document.querySelector(target),
      hash,
      { timeout: 3000 },
    );
  }
  await page.goto(origin + '/services');
  const services = await page
    .locator('article[id]')
    .evaluateAll((cards) => cards.map((card) => card.id));
  assert.equal(services.length, 15);
  assert.equal(new Set(services).size, services.length);
  for (const id of services) {
    await click('article#' + id + ' a[data-conversion="service_quote_click"]');
    await page.waitForFunction((value) => document.querySelector('#category')?.value === value, id);
    await page.goBack();
    await page.locator('#Reparation').waitFor();
  }
  await page.goto(origin + '/montage-pc');
  await click('header a[href$="#montage-accompagne"]');
  await page.waitForURL('**/montage-pc#montage-accompagne');
  await click('#montage-accompagne a[data-conversion]');
  await page.waitForFunction(
    () => document.querySelector('#category')?.value === 'MontageAccompagne',
  );
  await page.goto(origin + '/contact?category=inconnue#devis');
  assert.equal(await page.inputValue('#category'), 'Autre');
  const options = await page
    .locator('#category option')
    .evaluateAll((items) => items.map((item) => item.value));
  assert.deepEqual(options.sort(), [...services, 'Autre', 'Assistance'].sort());
  for (const value of options) {
    await page.selectOption('#category', value);
    assert.equal(await page.inputValue('#category'), value);
    assert.match(await page.getAttribute('#message', 'placeholder'), /^Ex\./);
  }
  await page.goto(origin + '/contact?category=Assemblage#devis');
  await page.waitForFunction(() => document.querySelector('#category')?.value === 'Assemblage');
  assert.deepEqual(
    conversions.filter((item) => item.event === 'form_success'),
    [],
  );
  const firstFormEvent = conversions.length;
  await page.fill('#name', 'Test local');
  await page.fill('#message', 'Demande simulée pour le montage de mon PC.');
  const [notice] = await Promise.all([
    page.waitForEvent('popup'),
    click('form a[href="/legal-notice"]'),
  ]);
  await notice.waitForURL(origin + '/legal-notice');
  await notice.close();
  assert.equal(await page.inputValue('#message'), 'Demande simulée pour le montage de mon PC.');
  assert.equal(await page.inputValue('#category'), 'Assemblage');
  await click('form button[type=submit]');
  await page.locator('#email:focus').waitFor();
  assert.equal(submissions, 0);
  await page.fill('#email', 'test@example.invalid');
  const accepted = page.waitForRequest(
    (request) =>
      request.url() === origin + '/api/conversions.php' &&
      request.postDataJSON().event === 'form_success',
  );
  await click('form button[type=submit]');
  await page.locator('#devis [role=status]').waitFor();
  assert.deepEqual((await accepted).postDataJSON(), {
    event: 'form_success',
    page: '/contact',
    category: 'Assemblage',
  });
  assert.deepEqual(
    conversions.slice(firstFormEvent).filter((item) => item.event === 'form_start'),
    [{ event: 'form_start', page: '/contact', category: 'Assemblage' }],
  );
  assert.deepEqual(
    conversions
      .filter((item) => item.event === 'service_quote_click' && item.page === '/services')
      .map((item) => item.category)
      .sort(),
    [...services].sort(),
  );
  assert.equal(submissions, 1);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width + 'px: pages, reviews, navigation, 15 services and simulated quote OK');
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
try {
  const { origin } = new URL(server.resolvedUrls.local[0]);
  const browser = await chromium.launch(
    process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' },
  );
  try {
    for (const [width, height] of viewports) await check(browser, origin, width, height);
    assert.equal(violations.size, 0, [...violations].join('\n'));
    console.log('axe: mobile and desktop pages checked.');
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
