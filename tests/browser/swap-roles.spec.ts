/* The waiting room of connected devices: who is there, one device per desk, and the next shift with swapped roles. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import type { Players } from '../../src/desks.ts';
import { LANGUAGES } from '../../src/lang/index.ts';
import { makeShift, newCode, solve } from '../../src/shift.ts';
import { expectToFit, freeCode, startShift, stamp, watchErrors } from './helpers.ts';

const t = LANGUAGES.de;
const crew = t.room.crew;

async function openRoom(page: Page, players: Players) {
  const code = await freeCode(() => newCode('de', players, 'internship'));
  watchErrors(page);
  await page.goto('./');
  await page.locator('#with-quirks').uncheck();
  await page.locator('#time-plenty').check();
  await page.locator('#with-room').check();
  await startShift(page, code);
  await expect(page.locator('#counter-crew')).toBeVisible();
  return code;
}

async function enterCode(context: BrowserContext, code: string) {
  const page = await context.newPage();
  watchErrors(page);
  await page.goto('./');
  await page.locator('#code').fill(code);
  await page.locator('#archive-form button').click();
  return page;
}

const seat = (page: Page, box: string, name: string) =>
  page.locator(`${box} li`).filter({ hasText: name });

async function playToTheEnd(page: Page, code: string) {
  const shift = makeShift(code);
  await page.locator('#next').click();
  for (let i = 0; i < shift.cases.length; i++) await stamp(page, solve(shift, i));
  await expect(page.locator('#end')).toBeVisible();
}

test('everyone sees who is there, and each desk is given out only once', async ({
  page,
  context,
}) => {
  const code = await openRoom(page, 3);
  await expect(seat(page, '#counter-crew', 'Schalter')).toContainText(crew.you);
  await expect(seat(page, '#counter-crew', 'Archiv')).toContainText(crew.free);

  const [archive, other] = [await enterCode(context, code), await enterCode(context, code)];
  await expect(page.locator('#counter-crew')).toContainText(crew.standing(2));
  await archive.locator('[data-desk=archive]').click();
  await expect(seat(page, '#counter-crew', 'Archiv')).toContainText(crew.there);
  await expect(seat(archive, '#archive-crew', 'Archiv')).toContainText(crew.you);
  await expect(seat(archive, '#archive-crew', 'Kasse')).toContainText(crew.free);
  await expect(other.locator('[data-desk=archive]')).toBeDisabled();
  await expect(other.locator('[data-desk=archive]')).toContainText(t.archive.choose.taken);
  await expectToFit(other);

  /* The desk is kept over a reload, and nobody can sit down there in the meantime */
  await archive.reload();
  await expect(seat(archive, '#archive-crew', 'Archiv')).toContainText(crew.you);
  await other.locator('[data-desk=cashier]').click();
  await expect(seat(archive, '#archive-crew', 'Kasse')).toContainText(crew.there);
  await expect(page.locator('#connected')).toHaveText('Verbunden: 2 von 2');
  for (const desk of [page, archive, other]) await expectToFit(desk);

  /* One too many has to wait until a desk is free */
  const late = await enterCode(context, code);
  await expect(late.locator('#choose-desk')).toContainText(t.archive.choose.full);
  for (let i = 0; i < 2; i++) await other.locator('#archive .leave').click();
  await late.locator('[data-desk=cashier]').click();
  await expect(seat(page, '#counter-crew', 'Kasse')).toContainText(crew.there);

  /* Once the shift is running, it is out of the way */
  await page.locator('#next').click();
  await expect(archive.locator('#crew-box')).toBeHidden();
});

test('whoever is slower at a desk has to choose another one', async ({ page, context }) => {
  const code = await openRoom(page, 2);
  const archive = await enterCode(context, code);
  await expect(archive.locator('#folder')).toBeVisible();
  await expect(seat(page, '#counter-crew', 'Archiv')).toContainText(crew.there);
  /* With two players, the only desk is chosen by itself */
  const other = await enterCode(context, code);
  await expect(other.locator('#choose-desk')).toContainText(t.archive.choose.full);
  await expect(other.locator('#choose-desk')).toContainText('zu zweit');
  await expect(other.locator('#folder')).toBeHidden();
  await archive.close();
  await other.locator('[data-desk=archive]').click();
  await expect(other.locator('#folder')).toBeVisible();
});

test('the next shift starts for everyone with the roles swapped', async ({ page, context }) => {
  const code = await openRoom(page, 3);
  const [archive, cashier] = [await enterCode(context, code), await enterCode(context, code)];
  await archive.locator('[data-desk=archive]').click();
  await cashier.locator('[data-desk=cashier]').click();
  await expect(seat(page, '#counter-crew', 'Kasse')).toContainText(crew.there);
  await playToTheEnd(page, code);
  await expect(archive.locator('#folder')).toContainText(t.end.swapSoon);
  await expect(page.locator('#swap-text')).toHaveText(
    t.end.swapText(t.desks.archive, t.desks.cashier),
  );
  await expectToFit(page);

  /* The phone of the cashier is locked for the moment */
  const url = cashier.url();
  await cashier.goto('about:blank');
  await expect(page.locator('#counter-room')).toHaveText('Verbunden: 1 von 2');
  await page.locator('#swap-roles').click();

  /* The archive is at the counter, and the counter at the cash desk */
  await expect(archive.locator('#counter')).toBeVisible();
  await expect(archive.locator('#swapped')).toHaveText(crew.counterSwapped);
  await expect(archive.locator('#clock')).toHaveText('15:00');
  const next = (await archive.locator('#big-code').textContent())!;
  expect(next).not.toBe(code);
  await expect(page.locator('#archive-code')).toHaveText(next);
  await expect(page.locator('#crew-title')).toHaveText(crew.deskSwapped(t.desks.cashier));
  await expect(seat(page, '#archive-crew', 'Schalter')).toContainText(crew.there);

  await cashier.goto(url);
  await expect(cashier.locator('#archive-code')).toHaveText(next);
  await expect(cashier.locator('#crew-title')).toHaveText(crew.deskSwapped(t.desks.archive));
  await expect(archive.locator('#connected')).toHaveText('Verbunden: 2 von 2');
  for (const desk of [page, archive, cashier]) await expectToFit(desk);

  /* And once more, so that everybody has been at the counter */
  await playToTheEnd(archive, next);
  await archive.locator('#swap-roles').click();
  await expect(cashier.locator('#counter')).toBeVisible();
  await expect(archive.locator('#desk-name')).toHaveText('Kasse');
  await expect(page.locator('#desk-name')).toHaveText('Archiv');
});

test('without anybody to swap with, the counter goes on as before', async ({ page }) => {
  const code = await openRoom(page, 2);
  await playToTheEnd(page, code);
  await expect(page.locator('#swap')).toBeHidden();
  await page.locator('#again').click();
  await expect(page.locator('#big-code')).not.toHaveText(code);
  await expect(seat(page, '#counter-crew', 'Archiv')).toContainText(crew.free);
});
