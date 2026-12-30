/* The intro of Soft Cap Games before the start screen. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import { newCode } from '../../src/shift.ts';
import { openArchive, watchErrors } from './helpers.ts';

const intro = (page: Page) => page.locator('#softcap-splash');
const active = (page: Page) => page.evaluate(() => window.softCapSplash.active);

/* The intro stays away from controlled browsers, so this one pretends not to be one */
const pretendToBeAPlayer = (context: BrowserContext) =>
  context.addInitScript(() =>
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }),
  );

/* Time only passes with runFor, so that a slow computer does not miss the intro */
async function stopTime(page: Page) {
  const now = Date.now();
  await page.clock.install({ time: now });
  await page.clock.pauseAt(now + 1000);
}

/* The intro ignores input in the first moment, and fades out after it */
const untilSkippable = (page: Page) => page.clock.runFor(500);
const FADE = 500;

async function openWithIntro(page: Page) {
  watchErrors(page);
  await pretendToBeAPlayer(page.context());
  await stopTime(page);
  await page.goto('./');
  await expect(intro(page)).toBeVisible();
}

test('appears, ends by itself and does not come back after a reload', async ({ page }) => {
  await openWithIntro(page);
  /* Nothing of the game lies on top of it or beside it */
  const covered = await page.evaluate(() => {
    const [w, h] = [innerWidth - 1, innerHeight - 1];
    return [0, 0.25, 0.5, 0.75, 1].every((x) =>
      [0, 0.25, 0.5, 0.75, 1].every(
        (y) => document.elementFromPoint(x * w, y * h)?.id === 'softcap-splash',
      ),
    );
  });
  expect(covered).toBe(true);
  await page.clock.runFor(2000);
  await expect(intro(page)).toBeVisible();
  await page.clock.runFor(2000);
  await expect(intro(page)).toHaveCount(0);
  expect(await active(page)).toBe(false);
  await expect(page.locator('#start')).toBeVisible();

  await page.reload();
  await expect(page.locator('h1')).toHaveText('Amt für Alles');
  expect(await active(page)).toBe(false);
  await expect(intro(page)).toHaveCount(0);
});

test('a key that skips it does not reach the game', async ({ page }) => {
  await openWithIntro(page);
  await untilSkippable(page);
  await page.locator('#whats-new').focus();
  await page.keyboard.press('Enter');
  await page.clock.runFor(FADE);
  await expect(intro(page)).toHaveCount(0);
  await expect(page.locator('#start')).toBeVisible();
  await expect(page.locator('#changelog')).toBeHidden();

  /* Without the intro, the same key does something */
  await page.keyboard.press('Enter');
  await expect(page.locator('#changelog')).toBeVisible();
});

test('a click that skips it does not reach the game', async ({ page }) => {
  await openWithIntro(page);
  await untilSkippable(page);
  /* On a phone the button is further down */
  await page.locator('#whats-new').scrollIntoViewIfNeeded();
  const box = (await page.locator('#whats-new').boundingBox())!;
  const click = () => page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await click();
  await page.clock.runFor(FADE);
  await expect(intro(page)).toHaveCount(0);
  await expect(page.locator('#start')).toBeVisible();
  await expect(page.locator('#changelog')).toBeHidden();

  await click();
  await expect(page.locator('#changelog')).toBeVisible();
});

test('covers a shift that the installed app continues', async ({ context }) => {
  await context.addInitScript(() => {
    const real = window.matchMedia.bind(window);
    window.matchMedia = (q) =>
      q.includes('standalone') ? ({ matches: true } as MediaQueryList) : real(q);
  });
  const before = await context.newPage();
  await openArchive(before, newCode('de', 4), 'caretaker');
  await before.close();

  const page = await context.newPage();
  await openWithIntro(page);
  await untilSkippable(page);
  const tab = page.locator('[data-tab=quirks]');
  const box = (await tab.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.clock.runFor(FADE);
  await expect(intro(page)).toHaveCount(0);
  await expect(page.locator('#desk-name')).toHaveText('Hausmeister');
  await expect(tab).toHaveAttribute('aria-selected', 'false');
});
