/* What each desk looks like: the archive is a cabinet, the cashier has a cash book, the caretaker a locker. */
import { expect, test } from '@playwright/test';
import { DESKS, type Desk, furnitureOf } from '../../src/desks.ts';
import { COLOURS } from '../../src/colours.ts';
import { newCode } from '../../src/shift.ts';
import { contrast, expectToFit, openArchive, openTab } from './helpers.ts';

for (const desk of Object.keys(DESKS[4]) as Desk[])
  test(`with four players, the ${desk} has only its own furniture`, async ({ page }) => {
    await openArchive(page, newCode('de', 4), desk);
    await expect(page.locator('#desk-name svg')).toBeVisible();
    for (const tab of await page.locator('[data-tab]').all()) {
      await tab.click();
      await expect(page.locator('#folder')).toHaveAttribute('data-furniture', desk);
      await expectToFit(page);
    }
  });

test('with two players, the archive has all of it, readable in all colours', async ({ page }) => {
  await openArchive(page, newCode('de'));
  for (const tab of ['steps', 'rules', 'fees', 'quirks'] as const) {
    await openTab(page, tab);
    await expect(page.locator('#folder')).toHaveAttribute(
      'data-furniture',
      furnitureOf(tab, 'archive'),
    );
    const selected = `[data-tab=${tab}]`;
    for (const colours of COLOURS) {
      await page.evaluate((k) => (document.documentElement.dataset.colours = k), colours);
      expect(await contrast(page, selected, selected), `${colours}: ${tab}`).toBeGreaterThan(4.5);
    }
  }
});

test('on a wide screen the cash book shows two pages next to each other', async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 800 });
  await openArchive(page, newCode('de', 4), 'cashier');
  await openTab(page, 'fees');
  const pages = page.locator('#folder .sheet');
  await expect(pages).toHaveCount(2);
  const [left, right] = [(await pages.first().boundingBox())!, (await pages.last().boundingBox())!];
  expect(right.y).toBe(left.y);
  expect(right.x).toBeGreaterThan(left.x);
});
