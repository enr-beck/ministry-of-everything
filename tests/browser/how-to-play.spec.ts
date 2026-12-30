import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { SPECIES } from '../../src/rules.ts';
import { watchErrors } from './helpers.ts';

test('explains the game in the chosen language and leads back to it', async ({ page }) => {
  watchErrors(page);
  await page.goto('./');
  await page.getByRole('link', { name: LANGUAGES.de.start.howToPlay }).click();
  await expect(page.locator('h1')).toHaveText(LANGUAGES.de.howToPlay.title);
  await expect(page.locator('#verdict')).toContainText('Abgelehnt');
  await page.locator('#language').selectOption('en');
  await expect(page.locator('h1')).toHaveText(LANGUAGES.en.howToPlay.title);
  await expect(page.locator('#verdict')).toContainText('Rejected');
  await page.locator('.bar .to-game').click();
  await expect(page.locator('#start h1')).toHaveText(LANGUAGES.en.title);
});

test('everything that gets in the way has a picture, all of the same height', async ({ page }) => {
  await page.goto('how-to-play/');
  const cards = page.locator('#trouble .card');
  await expect(cards.first()).toBeVisible();
  const heights = await cards.evaluateAll((all) =>
    all.map((card) =>
      card.querySelector('svg') ? card.firstElementChild!.getBoundingClientRect().height : 0,
    ),
  );
  expect(Math.min(...heights)).toBeGreaterThan(100);
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1);
});

test('what gets in the way is grouped into applicants, faults and the rest', async ({ page }) => {
  await page.goto('how-to-play/');
  const { applicants, faults, more } = LANGUAGES.de.howToPlay.trouble;
  await expect(page.locator('#trouble > h3')).toHaveText([applicants.title, faults.title, more]);
  await expect(page.locator('#applicants .card')).toHaveCount(SPECIES.length);
  await expect(page.locator('#faults .card h4')).toHaveText([
    LANGUAGES.de.fax.title,
    ...Object.values(LANGUAGES.de.faults).map((x) => x.title),
  ]);
});

test('the old address of the ideas page still works', async ({ page }) => {
  await page.goto('ideas/');
  await expect(page).toHaveURL(/\/how-to-play\/$/);
  await expect(page.locator('h1')).toHaveText(LANGUAGES.de.howToPlay.title);
});
