import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.js';
import { makeShift, solve } from '../../src/shift.js';
import {
  codeWith,
  expectToFit,
  openArchive,
  openCounter,
  openTab,
  readTables,
  stamp,
} from './helpers.js';

const t = LANGUAGES.de;
const first = (species) => codeWith('de', (c) => c.species === species);

test('the vampire crumbles once', async ({ page }) => {
  await page.clock.install();
  await openCounter(page, { code: first('vampire') });
  await page.clock.fastForward(80_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
  await page.clock.fastForward(11_000);
  await expect(page.locator('#quirk')).toContainText(t.quirks.vampire.ashesTitle);
  await page.clock.fastForward(120_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
});

test('without a clock the sun does not rise', async ({ page }) => {
  await page.clock.install();
  await openCounter(page, { code: first('vampire'), clock: false });
  await page.clock.fastForward(300_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
});

test('the form of the ghost fades and can be filled in again', async ({ page }) => {
  await page.clock.install();
  const code = await openCounter(page, { code: first('ghost') });
  const name = page.locator('[data-field=name]');
  const refill = page.locator('[data-do=refill]');
  await expect(name).toHaveText(makeShift(code).cases[0].name);
  await expect(refill).toBeHidden();
  await page.clock.fastForward(21_000);
  await expect(name).toHaveText('');
  await refill.click();
  await expect(name).toHaveText(makeShift(code).cases[0].name);
});

test('the robot answers three questions', async ({ page }) => {
  const code = await openCounter(page, { code: first('robot') });
  const c = makeShift(code).cases[0];
  await expect(page.locator('[data-field=age]')).toHaveText(t.quirks.robot.error);
  for (const id of ['old', 'signedRed', 'byThree'])
    await page.locator(`[data-question=${id}]`).click();
  await expect(page.locator('[data-question=old] b')).toHaveText(c.age >= 100 ? 'JA' : 'NEIN');
  await expect(page.locator('[data-question=signed]')).toBeDisabled();
  await expectToFit(page);
  await page.locator('[data-do=restart]').click();
  await expect(page.locator('[data-question=signed]')).toBeEnabled();
});

test('the archive knows the words of the witch', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('witch') });
  const archive = await context.newPage();
  await openArchive(archive, code);
  const right = solve(makeShift(code), 0);
  const [, words] = await readTables(archive, 'quirks');
  const [word] = words.find((r) => r[1] === t.stamps[right.stamp]);
  await expectToFit(page);
  await stamp(page, { ...right, fee: (right.fee + 1) % 4 });
  await expect(page.locator('#stamp-options :checked')).toHaveCount(1);
  await page.locator('#stamp-options').getByText(word, { exact: true }).click();
  await page.locator(`#fee${right.fee}`).check();
  await page.locator('#submit').click();
  await expect(page.locator('#case-number')).toHaveText('Fall 2 von 5');
  await expect(page.locator('#stamp-options')).toContainText(t.stamps[0]);
});

test('the archive knows the stool for the dwarf', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('dwarf') });
  const archive = await context.newPage();
  await openArchive(archive, code);
  const [stools] = await readTables(archive, 'quirks');
  const { hat } = makeShift(code).cases[0];
  const seen = hat === 'none' ? t.archive.quirks.bald : t.hats[hat];
  const right = stools.find((r) => r[0] === seen)[1];
  const wrong = stools.find((r) => r[0] !== seen)[1];
  await page.getByRole('button', { name: wrong, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText('wackelt');
  await page.getByRole('button', { name: right, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText(t.quirks.dwarf.doneTitle);
});

test('the numbers of the alien can be read with the dictionary', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('alien') });
  const archive = await context.newPage();
  await openArchive(archive, code);
  await openTab(archive, 'quirks');
  const dictionary = Object.fromEntries(
    await archive
      .locator('#folder tr:has(svg)')
      .evaluateAll((rows) =>
        rows.map((r) => [r.querySelector('svg').innerHTML, r.cells[1].textContent]),
      ),
  );
  const known = Object.values(dictionary);
  expect(known).toHaveLength(9);
  const missing = [...'0123456789'].find((d) => !known.includes(d));
  const read = async (field) =>
    (await page.locator(`[data-field=${field}] svg`).evaluateAll((s) => s.map((x) => x.innerHTML)))
      .map((sign) => dictionary[sign] ?? missing)
      .join('');
  const c = makeShift(code).cases[0];
  expect(await read('number')).toBe(String(c.number));
  expect(await read('age')).toBe(String(c.age));
});
