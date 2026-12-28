import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.js';
import { watchErrors } from './helpers.js';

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

test('the old address of the ideas page still works', async ({ page }) => {
  await page.goto('ideas/');
  await expect(page).toHaveURL(/\/how-to-play\/$/);
  await expect(page.locator('h1')).toHaveText(LANGUAGES.de.howToPlay.title);
});
