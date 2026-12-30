import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { type Eyes, EYES, type FaultId, type Species, TUBE_TRIES } from '../../src/rules.ts';
import { makeShift, solve, stainedName } from '../../src/shift.ts';
import {
  clearTube,
  codeWith,
  expectToFit,
  openArchive,
  openCounter,
  openTab,
  stamp,
} from './helpers.ts';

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
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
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
  const [left, top] = await torch(page);
  expect(left).toBeCloseTo(x - 20);
  expect(top).toBeCloseTo(y - 20);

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
  await expect(page.locator('#case-number')).toHaveText('Fall 3/5');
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

/* The number that the other lever shows if it is pulled so many seconds later */
const pressureIn = (page: Page, seconds: number) =>
  page.evaluate((s) => (Math.floor(Date.now() / 1000) + s) % 100, seconds);

test('the tube post needs two levers at the same time', async ({ page, context }) => {
  const code = await openSecondCase(page, 'blockedTube');
  const fault = page.locator('#fault');
  await expect(fault).toContainText(t.faults.blockedTube.title);
  await expect(page.locator('#decision')).toBeHidden();
  await expect(page.locator('[data-field=name]')).toBeEmpty();
  await expectToFit(page);

  const other = await pressureIn(page, 20);
  await fault.locator('[data-do=pull]').click();
  await page.locator('#pressure').fill(String(other));
  await page.reload();
  await page.locator('#pressure').fill(String(other));
  await expectToFit(page);
  await page.locator('#pressure-form button').click();
  await expect(fault).toContainText(t.faults.blockedTube.apart);
  await expect(page.locator('#decision')).toBeHidden();

  const archive = await context.newPage();
  await openArchive(archive, code);
  await clearTube(page, archive);
  await expectToFit(archive);
  await expect(fault).toContainText(t.faults.blockedTube.together);
  await expect(page.locator('#decision')).toBeVisible();
  await expect(page.locator('[data-field=name]')).toHaveText(makeShift(code).cases[1]!.name);
});

test('the form comes loose by itself if the clocks of the devices differ', async ({ page }) => {
  await openSecondCase(page, 'blockedTube');
  for (let i = 0; i < TUBE_TRIES; i++) {
    await expect(page.locator('#decision')).toBeHidden();
    await page.locator('#fault [data-do=pull]').click();
    await page.locator('#pressure').fill(String(await pressureIn(page, 50)));
    await page.locator('#pressure-form button').click();
  }
  await expect(page.locator('#fault')).toContainText(t.faults.blockedTube.byItself);
  await expect(page.locator('#decision')).toBeVisible();
});

test('after the intern the eyes lead to the file, until the end of the shift', async ({
  page,
  context,
}) => {
  const code = await openSecondCase(page, 'intern');
  const shift = makeShift(code);
  const archive = await context.newPage();
  await openArchive(archive, code);
  await openTab(archive, 'files');
  await archive.locator('[data-do=sort]').click();
  const drawer = (eyes: Eyes) => archive.locator('#folder table').nth(EYES.indexOf(eyes));
  await expect(page.locator('#fault')).toContainText(t.faults.intern.title);
  for (const i of [1, 2]) {
    const { name, eyes } = shift.cases[i]!;
    await expect(page.locator('#window .eye').first()).toHaveCount(1);
    await expect(page.locator('[data-field=name] .stain').first()).toBeVisible();
    /* Exactly what all three names have in common, see tests/check.ts */
    const left = stainedName(t.names.find((alike) => alike.includes(name))!);
    await expect(page.locator('[data-field=name]')).toHaveText(
      left.map(([start, end = '']) => start + end).join(' ') + t.faults.intern.reminder,
    );
    await expect(page.locator('[data-field=name] .stain')).toHaveCount(
      left.filter(([, end]) => end !== undefined).length,
    );
    await expect(drawer(eyes)).toContainText(name);
    await expectToFit(page);
    if (i > 1) break;
    await stamp(page, solve(shift, 1));
    await expect(page.locator('#case-number')).toHaveText('Fall 3/5');
    if (shift.faults[2]!.id === 'blockedTube') await clearTube(page, archive);
    if (shift.faults[2]!.id === 'fire') break;
    await openTab(archive, 'files');
  }
  await expectToFit(archive);
  await archive.reload();
  await expect(archive.locator('#folder')).toContainText(t.archive.files.eyes.blue);
  await archive.locator('[data-do=sort]').click();
  await expect(archive.locator('#folder table')).toHaveCount(1);
});

test('while the boss is here the counter types and does not stamp', async ({ page }) => {
  await page.clock.install();
  const code = await openSecondCase(page, 'boss');
  const right = solve(makeShift(code), 1);
  const boss = page.locator('#boss');
  await expect(page.locator('#fault')).toContainText(t.faults.boss.title);
  await expect(boss).toBeHidden();
  /* From here on time only passes with runFor. Otherwise the boss could leave between a look and a click. */
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.clock.runFor(15_000);
  await expect(boss).toBeVisible();
  await expect(boss).toBeInViewport();
  await expectToFit(page);

  /* Whoever stamps is caught, and nothing is stamped */
  await page.evaluate(() => document.querySelector<HTMLFormElement>('#decision')!.requestSubmit());
  await expect(boss).toContainText('Erwischt!');
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');

  /* Typing with the button or a keyboard keeps the boss happy */
  for (let i = 0; i < 11; i++) {
    if (await boss.isHidden()) break;
    if (i % 2) await page.keyboard.press('a');
    else await page.locator('#type').click();
    await page.clock.runFor(1000);
  }
  await expect(boss).toBeHidden();
  await expect(page.locator('#fault')).toContainText(t.faults.boss.doneText);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
  await stamp(page, right);
  await expect(page.locator('#case-number')).toHaveText('Fall 3/5');
});

test('the boss gives up on somebody who never types', async ({ page }) => {
  await page.clock.install();
  await openSecondCase(page, 'boss');
  await page.clock.runFor(16_000);
  await expect(page.locator('#boss')).toBeVisible();
  await page.clock.runFor(20_000);
  await expect(page.locator('#boss')).toBeHidden();
  await expect(page.locator('#fault')).toContainText(t.faults.boss.givesUp);
});
