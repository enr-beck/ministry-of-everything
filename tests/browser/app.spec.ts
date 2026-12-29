/* Installed app: starting without a network and switching to a new version. */
import { cp, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { expect, type Page, test as base } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { newCode, SHIFT_VERSION } from '../../src/shift.ts';
import { codeFromVersion, expectToFit, openArchive, openTab } from './helpers.ts';

const DIST = path.join(import.meta.dirname, '../../dist');
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

/* A server of its own for each test, which can go offline and get a new version */
interface Server {
  root: string;
  online: boolean;
  url: string;
}
const test = base.extend<{ server: Server }>({
  server: async ({}, use) => {
    const server: Server = { root: DIST, online: true, url: '' };
    const http = createServer(async (request, response) => {
      if (!server.online) return request.socket.destroy();
      const name = new URL(request.url!, 'http://x').pathname.replace(/\/$/, '/index.html');
      try {
        const body = await readFile(path.join(server.root, name));
        response.setHeader('content-type', TYPES[path.extname(name)] ?? 'text/plain');
        response.end(body);
      } catch {
        response.writeHead(404).end();
      }
    });
    await new Promise<void>((ready) => http.listen(0, '127.0.0.1', ready));
    server.url = `http://127.0.0.1:${(http.address() as AddressInfo).port}/`;
    await use(server);
    http.closeAllConnections();
    http.close();
  },
});

const waitForWorker = (page: Page) =>
  page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated');

/* Copy of the build that differs in title and version */
async function buildNewVersion(folder: string) {
  await cp(DIST, folder, { recursive: true });
  const replace = async (name: string, search: RegExp, replacement: string) => {
    const file = path.join(folder, name);
    const source = await readFile(file, 'utf8');
    expect(source).toMatch(search);
    await writeFile(file, source.replace(search, replacement));
  };
  await replace('index.html', /name="version" content="\w+"/, 'name="version" content="newer"');
  await replace('service-worker.js', /^const VERSION = .*;/, 'const VERSION = "newer";');
}

test('starts and plays without a network', async ({ page, server }) => {
  await page.goto(server.url);
  await waitForWorker(page);
  server.online = false;
  await page.reload();
  await expect(page.locator('h1')).toHaveText('Amt für Alles');
  /* The intro is part of the offline copy */
  expect(await page.evaluate(() => typeof window.softCapSplash)).toBe('object');
  await page.locator('#whats-new').click();
  await expect(page.locator('#versions details')).toHaveCount(10);
  await page.locator('#changelog-back').click();
  await page.locator('#counter-form button').click();
  await page.locator('#next').click();
  await expect(page.locator('#window svg')).toBeVisible();
  expect(
    await page.evaluate(() => document.fonts.load('900 20px Chivo').then((f) => f.length)),
  ).toBe(1);
  await page.goto(server.url + 'how-to-play/');
  await expect(page.locator('#talk > li')).toHaveCount(6);
});

test('points out a new version, but reloads only after the shift', async ({
  page,
  server,
}, testInfo) => {
  await page.goto(server.url);
  await waitForWorker(page);
  const notice = page.locator('#update');
  await expect(notice).toBeHidden();
  const before = await page.locator('#version').textContent();
  expect(before).toMatch(/Version \w{4}\./);
  await page.locator('#counter-form button').click();

  const folder = testInfo.outputPath('new-version');
  await buildNewVersion(folder);
  server.root = folder;
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect
    .poll(() => page.evaluate(() => caches.keys()))
    .toEqual(['ministry-of-everything-files-newer']);
  await waitForWorker(page);
  const reload = page.locator('#reload');
  const later = notice.getByText(LANGUAGES.de.update.later);
  await expect(page.locator('#waiting')).toBeVisible();
  await expect(later).toBeVisible();
  await expect(reload).toBeHidden();
  await expectToFit(page);
  await page.locator('#next').click();
  await expect(later).toBeVisible();
  await expect(reload).toBeHidden();

  /* Back on the start screen */
  await page.locator('#counter .leave').click();
  await page.locator('#counter .leave').click();
  await expect(reload).toBeVisible();
  await expect(later).toBeHidden();
  await expectToFit(page);

  /* After a shift, here one that ends because the time is up */
  await page.clock.install();
  await page.locator('#counter-form button').click();
  await page.locator('#next').click();
  await expect(reload).toBeHidden();
  await page.clock.fastForward('11:00');
  await expect(page.locator('#end')).toBeVisible();
  await expect(reload).toBeVisible();
  await expect(later).toBeHidden();

  /* An old result must not count as the end of the next shift, at the archive neither */
  await page.locator('#home').click();
  await page.locator('#code').fill(newCode('de', 2));
  await page.locator('#archive-form button').click();
  await expect(later).toBeVisible();
  await expect(reload).toBeHidden();
  await page.locator('#archive .leave').click();
  await page.locator('#archive .leave').click();

  await page.locator('#counter-form button').click();
  await page.locator('#next').click();
  await page.clock.fastForward('11:00');
  await reload.click();
  await expect(page.locator('#start')).toBeVisible();
  await expect(page.locator('#version')).toContainText('Version newe.');
  await expect(notice).toBeHidden();
});

test('notices a code from another version and offers to reload', async ({ page, server }) => {
  await page.goto(server.url);
  await waitForWorker(page);
  const { olderCode, newerCode } = LANGUAGES.de.start;
  const error = page.locator('#code-error');
  const enter = async (code: string) => {
    await page.locator('#code').fill(code);
    await page.locator('#archive-form button').click();
  };
  await enter(codeFromVersion(SHIFT_VERSION - 1));
  await expect(error).toHaveText(olderCode);
  await expect(page.locator('#update')).toBeHidden();
  await enter(codeFromVersion(SHIFT_VERSION + 1));
  await expect(error).toHaveText(newerCode);
  await expectToFit(page);
  await page.locator('#reload').click();
  await expect(error).toHaveText('');
  await expect(page.locator('#update')).toBeHidden();
  await enter(newCode('de'));
  await expect(page.locator('#folder')).toBeVisible();
});

test('has a manifest in the chosen language', async ({ page, server }) => {
  await page.goto(server.url);
  const name = async () => {
    const href = await page.locator('#manifest').evaluate((e: HTMLLinkElement) => e.href);
    return (await (await page.request.get(href)).json()).name;
  };
  expect(await name()).toBe(LANGUAGES.de.title);
  await page.locator('#language').selectOption('en');
  expect(await name()).toBe(LANGUAGES.en.title);
  /* Chromium's own check, whether the app can be installed */
  const cdp = await page.context().newCDPSession(page);
  await waitForWorker(page);
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
  expect(installabilityErrors.filter((e) => e.errorId !== 'in-incognito')).toEqual([]);
});

test('the installed app finds its shift again after the phone closed it', async ({ context }) => {
  await context.addInitScript(() => {
    const real = window.matchMedia.bind(window);
    window.matchMedia = (q) =>
      q.includes('standalone') ? ({ matches: true } as MediaQueryList) : real(q);
  });
  const page = await context.newPage();
  await openArchive(page, newCode('de', 4), 'caretaker');
  await openTab(page, 'quirks');
  await page.close();

  const again = await context.newPage();
  await again.goto('./');
  await expect(again.locator('#desk-name')).toHaveText('Hausmeister');
  await expect(again.locator('[data-tab=quirks]')).toHaveAttribute('aria-selected', 'true');
  await again.close();

  /* but not the next day */
  const later = await context.newPage();
  await later.clock.install({ time: Date.now() + 24 * 3600_000 });
  await later.goto('./');
  await expect(later.locator('#start')).toBeVisible();
});
