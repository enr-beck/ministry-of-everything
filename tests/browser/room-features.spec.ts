/* What the counter can turn off while the devices are connected. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { ROOM_FEATURES, type RoomFeature } from '../../src/room-features.ts';
import type { LevelId } from '../../src/rules.ts';
import { makeShift, newCode, type Shift, solve } from '../../src/shift.ts';
import { stationFaults } from '../../src/station-faults.ts';
import { planPost } from '../../src/tube-post.ts';
import { expectToFit, freeCode, openArchive, stamp, startShift, watchErrors } from './helpers.ts';

const t = LANGUAGES.de;
const box = (page: Page, feature: RoomFeature) => page.locator(`#feature-${feature}`);

/* Both devices connected, with these features turned off */
async function openWithout(
  page: Page,
  context: BrowserContext,
  off: RoomFeature[],
  level: LevelId,
  fits: (code: string, shift: Shift) => boolean,
) {
  const code = await freeCode(() => {
    for (;;) {
      const code = newCode('de', 2, level);
      if (fits(code, makeShift(code))) return code;
    }
  });
  watchErrors(page);
  await page.goto('./');
  await page.locator('#with-quirks').uncheck();
  await page.locator('#with-room').check();
  for (const feature of off) await box(page, feature).uncheck();
  await startShift(page, code);
  const archive = await context.newPage();
  await openArchive(archive, code);
  await expect(page.locator('#connected')).toHaveText('Verbunden: 1 von 1');
  await page.locator('#next').click();
  return { code, archive, shift: makeShift(code) };
}
/* Every event that the counter has told the room. After a reload it says everything again. */
function eventsFrom(page: Page) {
  const events: unknown[] = [];
  page.on('websocket', (socket) =>
    socket.on('framesent', ({ payload }) => {
      const { state } = JSON.parse(String(payload));
      if (state) events.push(state.event);
    }),
  );
  return events;
}
const formsOf = (code: string, shift: Shift) =>
  planPost(code, shift, stationFaults(code, shift)).forms.map((form) => form.case);

test('the choice only shows for connected devices, and is remembered', async ({ page }) => {
  watchErrors(page);
  await page.goto('./');
  await expect(page.locator('#with-room')).toBeVisible();
  await expect(page.locator('#room-features')).toBeHidden();
  await page.locator('#with-room').check();
  for (const feature of ROOM_FEATURES) await expect(box(page, feature)).toBeChecked();
  await expectToFit(page);
  await box(page, 'boss').uncheck();
  await page.reload();
  await page.locator('#with-room').check();
  await expect(box(page, 'boss')).not.toBeChecked();
  await expect(box(page, 'tubePost')).toBeChecked();
  await page.locator('#language').selectOption('en');
  await expect(box(page, 'boss')).not.toBeChecked();
  await expect(page.locator('#room-features')).toContainText(
    LANGUAGES.en.start.roomFeatures.tubePost.name,
  );
  await expectToFit(page);
});

test('without tube post and power cut, both stay away from the other desk', async ({
  page,
  context,
}) => {
  const { archive, shift } = await openWithout(
    page,
    context,
    ['tubePost', 'powerCut'],
    'clerk',
    (code, shift) => shift.faults[1]!.id === 'powerCut' && formsOf(code, shift)[0] === 0,
  );
  await expect(page.locator('#decision')).toBeVisible();
  await expect(page.locator('#post')).toBeHidden();
  await stamp(page, solve(shift, 0));
  await expect(page.locator('#window')).toHaveClass(/dark/);
  const events = eventsFrom(page);
  await page.reload();
  await expect(page.locator('#counter-room')).toHaveText('Verbunden: 1 von 1');
  expect(events).toEqual([null]);
  await expect(archive.locator('#darkness')).toBeHidden();
});

test('without faults at single desks, every drawer opens', async ({ page, context }) => {
  const { archive, shift } = await openWithout(
    page,
    context,
    ['stationFaults', 'tubePost'],
    'clerk',
    (code, shift) =>
      stationFaults(code, shift).at[1] === 'jammedDrawer' && shift.faults[1]!.id === 'lunchBreak',
  );
  await stamp(page, solve(shift, 0));
  await expect(page.locator('#fault')).toContainText(t.faults.lunchBreak.title);
  const events = eventsFrom(page);
  await page.reload();
  await expect(page.locator('#counter-room')).toHaveText('Verbunden: 1 von 1');
  expect(events).toEqual([null]);
  await expect(page.locator('#counter-station')).toBeHidden();
  await expect(archive.locator('#desk-station')).toBeHidden();
});

test('the boss can come to the counter alone', async ({ page, context }) => {
  await page.clock.install();
  const { archive, shift } = await openWithout(
    page,
    context,
    ['boss', 'tubePost'],
    'clerk',
    (_, shift) => shift.faults[1]!.id === 'boss',
  );
  await stamp(page, solve(shift, 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.clock.runFor(15_000);
  await expect(page.locator('#boss')).toBeVisible();
  for (let i = 0; i < 11 && (await page.locator('#boss').isVisible()); i++) {
    await page.locator('#type').click();
    await expect(archive.locator('#office-boss')).toBeHidden();
    await page.clock.runFor(1000);
  }
  await expect(page.locator('#fault')).toContainText(t.faults.boss.doneText);
});

test('the choice goes along when the roles are swapped', async ({ page, context }) => {
  const { archive, shift } = await openWithout(
    page,
    context,
    ['tubePost'],
    'internship',
    () => true,
  );
  for (let i = 0; i < shift.cases.length; i++) {
    await expect(page.locator('#post')).toBeHidden();
    await stamp(page, solve(shift, i));
  }
  await page.locator('#swap-roles').click();
  await expect(archive.locator('#next')).toBeVisible();
  const features = await archive.evaluate(
    () => JSON.parse(sessionStorage.getItem('ministry-of-everything')!).features,
  );
  expect(features).toEqual(ROOM_FEATURES.filter((k) => k !== 'tubePost'));
});
