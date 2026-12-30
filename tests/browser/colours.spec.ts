import { expect, test } from '@playwright/test';
import { COLOURS } from '../../src/colours.ts';
import { newCode } from '../../src/shift.ts';
import { contrast, expectToFit, openArchive } from './helpers.ts';

const GREY_GREEN = 'rgb(198, 208, 195)';
const PINK = 'rgb(244, 171, 184)';

test('starts in grey-green and remembers other colours everywhere', async ({ page }) => {
  const body = page.locator('body');
  const frame = page.locator('meta[name=theme-color]');
  await page.goto('./');
  await expect(body).toHaveCSS('background-color', GREY_GREEN);
  await expect(page.locator('#colours')).toHaveValue('greyGreen');
  await expect(frame).toHaveAttribute('content', '#2f3f38');

  await page.locator('#colours').selectOption('pink');
  await expect(body).toHaveCSS('background-color', PINK);
  await expect(frame).toHaveAttribute('content', '#541a14');
  await page.locator('#language').selectOption('en');
  await expect(page.locator('#colours option:checked')).toHaveText('Pink');
  await expectToFit(page);

  await page.goto('how-to-play/');
  await expect(body).toHaveCSS('background-color', PINK);
  await expect(page.locator('#colours')).toHaveValue('pink');
  await openArchive(page, newCode('de'));
  await expect(body).toHaveCSS('background-color', PINK);
});

test('everything is readable in all colours', async ({ page }) => {
  await page.goto('how-to-play/');
  const walls = new Set();
  for (const colours of COLOURS) {
    await page.locator('#colours').selectOption(colours);
    walls.add(await page.locator('body').evaluate((e) => getComputedStyle(e).backgroundColor));
    for (const [text, area] of [
      ['h1', 'body'],
      ['.talk .note', 'body'],
      ['.bar b', '.bar'],
      ['.excerpt .tab', '.excerpt .tab'],
      ['.excerpt td', '.excerpt .paper'],
      ['.line.counter', '.line.counter'],
      ['#desks dd', '#desks .card'],
      ['.result p', '.result'],
      ['#language', '#language'],
    ] as const)
      expect(await contrast(page, text, area), `${colours}: ${text}`).toBeGreaterThan(4.5);
  }
  expect(walls.size).toBe(COLOURS.length);

  await openArchive(page, newCode('de'));
  for (const colours of COLOURS) {
    await page.evaluate((k) => (document.documentElement.dataset.colours = k), colours);
    const tab = '[data-tab=files]';
    expect(await contrast(page, tab, tab), `${colours}: tab`).toBeGreaterThan(4.5);
    expect(await contrast(page, '.sheet p, .sheet li', '.sheet > div')).toBeGreaterThan(4.5);
  }
});
