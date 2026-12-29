import { expect, type Page, test } from '@playwright/test';
import { newCode } from '../../src/shift.ts';
import { openArchive } from './helpers.ts';

const title = (page: Page) => page.locator('h1');

test('starts in the language of the browser', async ({ page }) => {
  await page.goto('./');
  await expect(title(page)).toHaveText('Amt für Alles');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test.describe('without a translation', () => {
  test.use({ locale: 'fr-FR' });
  test('starts in English', async ({ page }) => {
    await page.goto('./');
    await expect(title(page)).toHaveText('Ministry of Everything');
  });
});

test('remembers the chosen language', async ({ page }) => {
  await page.goto('./');
  await page.locator('#language').selectOption('en');
  await expect(title(page)).toHaveText('Ministry of Everything');
  await page.reload();
  await expect(title(page)).toHaveText('Ministry of Everything');
});

test('the archive takes on the language of the code and gives it back', async ({ page }) => {
  await openArchive(page, newCode('en'));
  await expect(page.locator('[data-tab=rules]')).toHaveText('Rules');
  await page.reload();
  await expect(page.locator('[data-tab=rules]')).toHaveText('Rules');
  await page.locator('#archive .leave').click();
  await expect(page.locator('#archive .leave')).toHaveText('Really?');
  await page.locator('#archive .leave').click();
  await expect(title(page)).toHaveText('Amt für Alles');
});

test('explains a wrong code and a wrong password', async ({ page }) => {
  await page.goto('./');
  await page.locator('#code').fill('AAAAAB');
  await page.locator('#archive-form button').click();
  await expect(page.locator('#code-error')).toContainText('Diesen Code gibt es nicht');
  await openArchive(page, newCode('de'));
  await page.locator('[data-tab=circulars]').click();
  await page.locator('#password').fill('Quatsch');
  await page.locator('#password-form button').click();
  await expect(page.locator('#password-error')).toContainText('Kennwort unbekannt');
});
