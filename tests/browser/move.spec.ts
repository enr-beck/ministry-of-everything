/* The way from the old address to the new one, with the settings. */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { type BrowserContext, expect, type Page } from '@playwright/test';
import { ADDRESS } from '../../src/address.ts';
import { expectToFit, watchErrors } from './helpers.ts';
import { DIST, test, TYPES } from './server.ts';

const MOVE = `${DIST}-move`;
const get = (page: Page, name: string) =>
  page.evaluate((key) => localStorage.getItem(key), `ministry-of-everything-${name}`);
const put = (page: Page, settings: Record<string, string>) =>
  page.evaluate((entries) => {
    for (const [name, value] of Object.entries(entries))
      localStorage.setItem(`ministry-of-everything-${name}`, value);
  }, settings);
const pretendToBeInstalled = (context: BrowserContext) =>
  context.addInitScript(() => {
    const real = window.matchMedia.bind(window);
    window.matchMedia = (q) =>
      q.includes('standalone') ? ({ matches: true } as MediaQueryList) : real(q);
  });

/* The new address answers with the game that was just built. */
test.beforeEach(async ({ page, server }) => {
  watchErrors(page);
  server.root = MOVE;
  await page.route(`${ADDRESS}**`, async (route) => {
    const name = new URL(route.request().url()).pathname.replace(/\/$/, '/index.html');
    /* A service worker would get past this and ask the real address. */
    const body =
      name === '/service-worker.js'
        ? null
        : await readFile(path.join(DIST, name)).catch(() => null);
    if (!body) return route.fulfill({ status: 404 });
    await route.fulfill({ body, contentType: TYPES[path.extname(name)] ?? 'text/plain' });
  });
});

test('the old address leads to the new one and takes the settings along', async ({
  page,
  server,
}) => {
  await page.goto(`${server.url}icons/icon-192.png`);
  await put(page, { language: 'en', colours: 'mint', 'seen-version': '0.1.20' });
  await page.goto(server.url);
  await expect(page).toHaveURL(ADDRESS);
  await expect(page.locator('h1')).toHaveText('Ministry of Everything');
  await expect(page.locator('html')).toHaveAttribute('data-colours', 'mint');
  expect(await get(page, 'seen-version')).toBe('0.1.20');

  /* What was chosen at the new address stays, also on the way to the other page and from old links. */
  await page.locator('#colours').selectOption('lilac');
  for (const old of ['how-to-play/', 'ideas/']) {
    await page.goto(server.url + old);
    await expect(page).toHaveURL(`${ADDRESS}how-to-play/`);
    await expect(page.locator('html')).toHaveAttribute('data-colours', 'lilac');
  }
});

test('the installed app gets rid of its old copy and explains the move', async ({
  page,
  context,
  server,
}) => {
  await pretendToBeInstalled(context);
  server.root = DIST;
  await page.goto(server.url);
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');

  server.root = MOVE;
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await page.locator('#reload').click();
  await expect(page.locator('h1')).toHaveText('Das Amt ist umgezogen');
  await expect(page.locator('#go')).toHaveAttribute('href', /^https:\/\/ministry-of-everything\./);
  await expect.poll(() => page.evaluate(() => caches.keys())).toEqual([]);
  await expectToFit(page);
});

test('the imprint and the privacy notice open outside the game', async ({
  page,
  context,
  server,
}) => {
  await context.route('https://www.softcapgames.com/**', (route) =>
    route.fulfill({ body: 'Soft Cap Games' }),
  );
  const check = async () => {
    const before = page.url();
    for (const name of ['imprint', 'privacy']) {
      const popup = page.waitForEvent('popup');
      await page.locator(`[data-legal=${name}]`).click();
      const website = await popup;
      await expect(website).toHaveURL(`https://www.softcapgames.com/de/${name}/`);
      await website.close();
    }
    expect(page.url()).toBe(before);
  };
  server.root = DIST;
  for (const place of ['', 'how-to-play/']) {
    await page.goto(server.url + place);
    await check();
  }
  await pretendToBeInstalled(context);
  server.root = MOVE;
  await page.goto(`${server.url}icons/icon-192.png`);
  await page.evaluate(async () => {
    for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister();
  });
  await page.goto(server.url);
  await check();
});

test('forged settings change nothing', async ({ page }) => {
  await page.goto(`${ADDRESS}#moved=1&colours=%22%3Cb%3E&language=xx`);
  await expect(page).toHaveURL(ADDRESS);
  await expect(page.locator('h1')).toHaveText('Amt für Alles');
  expect(await get(page, 'colours')).toBeNull();
});
