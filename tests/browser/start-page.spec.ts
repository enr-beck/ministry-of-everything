/* The start screen below the waiting room: the notices on the board and the two forms */
import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { expectToFit, watchErrors } from './helpers.ts';

for (const width of [320, 390, 680, 900, 1200])
  test(`notices and forms fit at a width of ${width}`, async ({ page }) => {
    watchErrors(page);
    await page.setViewportSize({ width, height: 800 });
    await page.goto('./');
    for (const [id, { start }] of Object.entries(LANGUAGES)) {
      await page.locator('#language').selectOption(id);
      await expect(page.locator('#hours dt')).toHaveText(start.hours.map(([day]) => day));
      await expect(page.locator('#hours dd')).toHaveText(start.hours.map(([, open]) => open));
      await expect(page.locator('.form-name')).toHaveText([start.counterForm, start.officeForm]);
      await expectToFit(page);
      /* Nothing may stick out of its paper either */
      const tooWide = await page
        .locator('#start .paper')
        .evaluateAll((papers) => papers.filter((e) => e.scrollWidth > e.clientWidth).length);
      expect(tooWide, id).toBe(0);
    }
    /* Only fills the shorter form where both are next to each other */
    await expect(page.locator('.official')).toBeVisible({ visible: width >= 680 });
  });

test('all boxes and their texts begin at the same edge', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#room-option')).toBeVisible();
  await page.locator('#with-room').check();
  const edges = await page.locator('#counter-form .choice label').evaluateAll((labels) =>
    labels.map((label) => {
      const box = label.querySelector('input')!.getBoundingClientRect();
      const text = label.querySelector('span')!.getBoundingClientRect();
      /* At the top the box may be a little lower than its text, but not in the middle of several lines */
      return [box.left, text.left, Math.abs(box.top - text.top) < 5];
    }),
  );
  expect(edges).toHaveLength(9);
  for (const edge of edges) expect(edge).toEqual([edges[0]![0], edges[0]![1], true]);
});

test('the logo of the studio is at the end', async ({ page }) => {
  await page.goto('./');
  const logo = page.getByRole('img', { name: 'Soft Cap Games' });
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
});
