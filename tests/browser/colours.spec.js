import { expect, test } from '@playwright/test';
import { newCode } from '../../src/shift.js';
import { expectToFit, openArchive } from './helpers.js';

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
