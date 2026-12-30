/* The tabs of the archive: above the folder on a wide screen, a bar at the bottom on a phone. */
import { expect, type Page, test } from '@playwright/test';
import { DESKS } from '../../src/desks.ts';
import { LANGUAGES } from '../../src/lang/index.ts';
import { newCode } from '../../src/shift.ts';
import { contrast, expectToFit, openArchive, openTab } from './helpers.ts';

const { archive } = LANGUAGES.de;
const more = (page: Page) => page.locator('#more');

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('the bar stays at the bottom and has the rest behind "More"', async ({ page }) => {
    await openArchive(page, newCode('de'));
    const visible = page.locator('[data-tab]:visible');
    await expect(visible).toHaveText(
      (['rules', 'files', 'fees', 'papers'] as const).map((k) => archive.tabs[k]),
    );
    /* The first page is one of the rest */
    await expect(more(page)).toHaveClass('current');
    await more(page).click();
    await expect(visible).toHaveCount(DESKS[2].archive!.length);
    await expectToFit(page);
    for (const close of [
      () => page.keyboard.press('Escape'),
      () => page.mouse.click(180, 200),
      () => more(page).click(),
    ]) {
      await close();
      await expect(visible).toHaveCount(4);
      await more(page).click();
    }
    await page.locator('[data-tab=quirks]').click();
    await expect(visible).toHaveCount(4);
    await expect(page.locator('#folder')).toContainText(archive.quirks.dwarf);

    await page.evaluate(() => scrollTo(0, 1500));
    await page.locator('[data-tab=files]').click();
    await expect(more(page)).not.toHaveClass('current');
    expect(await page.evaluate(() => scrollY)).toBe(0);
    /* The end of the page is not hidden behind the bar */
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    const bar = (await page.locator('#tab-bar').boundingBox())!;
    const folder = (await page.locator('#folder').boundingBox())!;
    expect(Math.round(bar.y + bar.height)).toBe(740);
    expect(folder.y + folder.height).toBeLessThanOrEqual(bar.y + 1);
  });

  test('a desk with few tabs shows all of them', async ({ page }) => {
    await openArchive(page, newCode('de', 4), 'caretaker');
    await expect(more(page)).toBeHidden();
    await expect(page.locator('[data-tab]:visible')).toHaveCount(DESKS[4].caretaker!.length);
    await expectToFit(page);
    expect(await contrast(page, '[data-tab=steps]', '[data-tab=steps]')).toBeGreaterThan(4.5);
  });

  /* Without faults, the cashier has five tabs, and one of them has a long name */
  for (const width of [360, 320])
    for (const language of ['de', 'en'] as const)
      test(`five tabs fit next to each other at a width of ${width} (${language})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 740 });
        await openArchive(page, newCode(language, 3, 'internship'), 'cashier');
        await expect(more(page)).toBeHidden();
        await expect(page.locator('[data-tab]:visible')).toHaveCount(5);
        await expectToFit(page);
      });
});

test.describe('on a wide screen', () => {
  test.use({ viewport: { width: 1100, height: 760 } });

  test('all tabs are above the folder', async ({ page }) => {
    await openArchive(page, newCode('de'));
    await expect(page.locator('[data-tab]:visible')).toHaveCount(DESKS[2].archive!.length);
    await expect(more(page)).toBeHidden();
    const bar = (await page.locator('#tabs').boundingBox())!;
    expect((await page.locator('#folder').boundingBox())!.y).toBeGreaterThan(bar.y);
  });
});

test('how to read the rules is folded away, so that the requests come first', async ({ page }) => {
  await openArchive(page, newCode('de'));
  await openTab(page, 'rules');
  const text = page.getByText(archive.rules.order);
  await expect(text).toBeHidden();
  await page.getByText(archive.rules.how).click();
  await expect(text).toBeVisible();
});
