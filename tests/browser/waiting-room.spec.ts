/* The start screen: applicants wait below the sign with the title */
import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { expectToFit, watchErrors } from './helpers.ts';

for (const [width, seats] of [
  [320, 3],
  [390, 3],
  [679, 3],
  [680, 7],
  [1200, 7],
] as const)
  test(`${seats} applicants wait below the sign at a width of ${width}`, async ({ page }) => {
    watchErrors(page);
    await page.setViewportSize({ width, height: 800 });
    await page.goto('./');
    for (const [id, texts] of Object.entries(LANGUAGES)) {
      await page.locator('#language').selectOption(id);
      await expect(page.locator('#start h1')).toHaveText(texts.title);
      await expect(page.locator('#picture svg')).toHaveAttribute(
        'aria-label',
        texts.start.waitingRoom,
      );
      await expectToFit(page);
      /* Whoever is only partly in the picture does not count. Nothing in it may be behind the sign. */
      const { visible, covered } = await page.evaluate(() => {
        const room = document.querySelector('.waiting-room')!.getBoundingClientRect();
        const sign = document.querySelector('.waiting-room h1')!.getBoundingClientRect();
        const parts = [...document.querySelectorAll('#picture svg > *')];
        const inside = (e: Element) => {
          const { left, right } = e.getBoundingClientRect();
          return left >= room.left - 1 && right <= room.right + 1;
        };
        return {
          visible: parts.filter((e) => e.matches('.guest') && inside(e)).length,
          covered: parts.filter((e) => e.getBoundingClientRect().top < sign.bottom).length,
        };
      });
      expect({ visible, covered }, id).toEqual({ visible: seats, covered: 0 });
    }
  });
