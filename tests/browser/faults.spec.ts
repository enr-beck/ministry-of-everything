import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import type { FaultId, Species } from '../../src/rules.ts';
import { makeShift, solve } from '../../src/shift.ts';
import { codeWith, expectToFit, openArchive, openCounter, openTab, stamp } from './helpers.ts';

const t = LANGUAGES.de;

/* Opens the counter at the second case, the first one that can have a fault */
async function openSecondCase(page: Page, fault: FaultId, species?: Species) {
  const code = codeWith(
    'de',
    (c, { cases, faults }) =>
      faults[1]!.id === fault &&
      (!species || cases[1]!.species === species) &&
      c.species !== 'witch',
  );
  await openCounter(page, { code, quirks: !!species });
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2 von 5');
  return code;
}

const torch = (page: Page) =>
  page
    .locator('#torch-light')
    .evaluate((el: SVGCircleElement) => [el.cx.baseVal.value, el.cy.baseVal.value] as const);

test('in a power cut the torch follows the pointer and the arrow keys', async ({ page }) => {
  const code = await openSecondCase(page, 'powerCut');
  await expect(page.locator('#fault')).toContainText(t.faults.powerCut.title);
  await expectToFit(page);

  const picture = page.locator('#window svg');
  const { width, height } = (await picture.boundingBox())!;
  await picture.hover({ position: { x: width / 2, y: height / 2 } });
  const [x, y] = await torch(page);
  expect(Math.abs(x - 180)).toBeLessThan(2);
  expect(Math.abs(y - 145)).toBeLessThan(2);
  await page.locator('#window').press('ArrowLeft');
  await page.locator('#window').press('ArrowUp');
  expect(await torch(page)).toEqual([x - 20, y - 20]);

  /* The calendar can be read with it, because some rules need the day */
  const calendar = (await page
    .locator('#window svg')
    .getByText(t.days[makeShift(code).cases[1]!.day], { exact: true })
    .boundingBox())!;
  await page.mouse.move(calendar.x + calendar.width / 2, calendar.y + calendar.height / 2);
  const light = (await page.locator('#torch-light').boundingBox())!;
  expect(light.x).toBeLessThan(calendar.x);
  expect(light.x + light.width).toBeGreaterThan(calendar.x + calendar.width);

  /* A complaint does not move the torch, the next case has light again */
  const right = solve(makeShift(code), 1);
  await stamp(page, { ...right, stamp: (right.stamp + 1) % 3 });
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
  await expect(page.locator('#torch-light')).toHaveCount(1);
  await stamp(page, right);
  await expect(page.locator('#case-number')).toHaveText('Fall 3 von 5');
  await expect(page.locator('#torch-light')).toHaveCount(0);
});

test('the lunch break ends after 30 seconds, also after a reload', async ({ page, context }) => {
  await page.clock.install();
  const code = await openSecondCase(page, 'lunchBreak');
  const fault = page.locator('#fault');
  await expect(fault).toContainText(t.faults.lunchBreak.title);
  await expect(page.locator('#decision')).toBeVisible();
  await expectToFit(page);
  await page.clock.fastForward(20_000);
  await page.reload();
  await expect(fault).toContainText(t.faults.lunchBreak.title);
  await page.clock.fastForward(11_000);
  await expect(fault).toContainText(t.faults.lunchBreak.doneTitle);

  const archive = await context.newPage();
  await openArchive(archive, code);
  await openTab(archive, 'fax');
  await expect(archive.locator('#folder')).toContainText(t.archive.fax.lunchBreakText);
});

test('the sun waits until the counter can talk again', async ({ page }) => {
  await page.clock.install();
  await openSecondCase(page, 'lunchBreak', 'vampire');
  await page.clock.fastForward(20_000);
  await expect(page.locator('#sunrise')).toHaveText('1:30');
  await page.clock.fastForward(95_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
  await page.clock.fastForward(10_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
});
