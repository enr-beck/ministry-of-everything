/* Connected devices: one room, one clock, a power cut, the boss and the review at every desk. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import type { FaultId } from '../../src/rules.ts';
import { makeShift, newCode, solve } from '../../src/shift.ts';
import { expectToFit, openArchive, openTab, stamp, watchErrors } from './helpers.ts';

const t = LANGUAGES.de;

/* A shift whose second case has this fault */
function codeWithFault(fault: FaultId) {
  for (;;) {
    const code = newCode('de');
    if (makeShift(code).faults[1]!.id === fault) return code;
  }
}

/* The counter with a room, still waiting for the first applicant */
async function openRoom(page: Page, code: string, desks = 1) {
  watchErrors(page);
  await page.goto('./');
  await page.locator('#with-quirks').uncheck();
  await page.locator('#with-room').check();
  await expectToFit(page);
  await page.locator('#counter-form button').click();
  await page.evaluate((c) => {
    const state = JSON.parse(sessionStorage.getItem('ministry-of-everything')!);
    sessionStorage.setItem('ministry-of-everything', JSON.stringify({ ...state, code: c }));
  }, code);
  await page.reload();
  await expect(page.locator('#connected')).toHaveText(`Verbunden: 0 von ${desks}`);
}

async function openBoth(page: Page, context: BrowserContext, fault: FaultId = 'powerCut') {
  const code = codeWithFault(fault);
  await openRoom(page, code);
  const archive = await context.newPage();
  await openArchive(archive, code);
  await expect(archive.locator('#shared-clock')).toHaveText('10:00');
  await expect(page.locator('#connected')).toHaveText('Verbunden: 1 von 1');
  return { code, archive };
}

const seconds = async (page: Page, id: string) => {
  const [m, s] = (await page.locator(id).textContent())!.split(':').map(Number);
  return m! * 60 + s!;
};

test('everyone sees the clock, and a power cut hits every desk', async ({ page, context }) => {
  const { code, archive } = await openBoth(page, context);
  const shift = makeShift(code);
  await page.locator('#next').click();
  await expect(archive.locator('#shared-clock')).toHaveText(/^9:5\d$/);
  const difference = (await seconds(page, '#clock')) - (await seconds(archive, '#shared-clock'));
  expect(Math.abs(difference)).toBeLessThanOrEqual(1);
  await expectToFit(page);

  const darkness = archive.locator('#darkness');
  await expect(darkness).toBeHidden();
  await stamp(page, solve(shift, 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2 von 5');
  await expect(darkness).toBeVisible();
  await expect(darkness).toContainText('Stromausfall');
  await expectToFit(archive);

  /* The torch follows the pointer, and everything can still be used */
  await openTab(archive, 'files');
  const file = archive.locator('#folder td').first();
  await file.hover();
  const box = (await file.boundingBox())!;
  const y = await darkness.evaluate((el) => parseFloat(el.style.getPropertyValue('--y')));
  expect(Math.abs(y - (box.y + box.height / 2))).toBeLessThan(2);

  /* Also after a reload */
  await archive.reload();
  await expect(darkness).toBeVisible();
  await stamp(page, solve(shift, 1));
  await expect(page.locator('#case-number')).toHaveText('Fall 3 von 5');
  await expect(darkness).toBeHidden();

  /* When the counter leaves, the room is over, but the folders stay */
  for (let i = 0; i < 2; i++) await page.locator('#counter .leave').click();
  await expect(archive.locator('#archive-room')).toHaveText(t.room.closed);
  await expect(archive.locator('#shared-clock')).toBeHidden();
  await expect(archive.locator('#folder')).toBeVisible();
});

test('after the shift every desk sees the certificate and all mistakes', async ({
  page,
  context,
}) => {
  const code = newCode('de', 3, 'internship');
  const shift = makeShift(code);
  await openRoom(page, code, 2);
  const archive = await context.newPage();
  await openArchive(archive, code, 'archive');
  /* The third player never gets around to choosing a desk */
  const other = await context.newPage();
  watchErrors(other);
  await other.goto('./');
  await other.locator('#code').fill(code);
  await other.locator('#archive-form button').click();
  await expect(page.locator('#connected')).toHaveText('Verbunden: 2 von 2');

  await page.locator('#next').click();
  const right = solve(shift, 0);
  await stamp(page, { ...right, fee: (right.fee + 1) % 4 });
  await expect(page.locator('#complaints')).toContainText('1');
  for (let i = 0; i < shift.cases.length - 1; i++) await stamp(page, solve(shift, i));
  await expect(page.locator('#case-number')).toHaveText('Fall 5 von 5');
  await expect(archive.locator('.review')).toHaveCount(0);
  await stamp(page, solve(shift, shift.cases.length - 1));

  const review = await page.locator('.review').innerHTML();
  const alt = (await page.locator('#end .certificate').getAttribute('alt'))!;
  for (const desk of [archive, other]) {
    await expect(desk.locator('#folder .verdict')).toHaveText(t.end.stamp.done);
    await expect(desk.locator('#folder .certificate')).toHaveAttribute('alt', alt);
    await expect(desk.locator('#folder .share')).toBeVisible();
    expect(await desk.locator('.review').innerHTML()).toBe(review);
    await expect(desk.locator('.review')).toHaveCSS('padding-left', '0px');
    await expectToFit(desk);
  }

  /* The folders are still there to look something up */
  await openTab(archive, 'rules');
  await expect(archive.locator('#folder .rules')).toBeVisible();
  await expect(archive.locator('.review')).toHaveCount(0);

  /* The next shift has a new room, but whoever is still reading can go on, even after a reload */
  await page.locator('#again').click();
  await expect(archive.locator('#archive-room')).toHaveText(t.room.closed);
  await archive.locator('[data-tab=review]').click();
  await archive.reload();
  await expect(archive.locator('#folder .certificate')).toHaveAttribute('alt', alt);
  await archive.locator('[data-do=home]').click();
  await expect(archive.locator('#start')).toBeVisible();
  /* No second click is needed */
  await other.locator('#archive .leave').click();
  await expect(other.locator('#start')).toBeVisible();
});

test('without a connection the light comes back, and the room is found again', async ({
  page,
  context,
}) => {
  const { code, archive } = await openBoth(page, context);
  await page.locator('#next').click();
  await stamp(page, solve(makeShift(code), 0));
  await expect(archive.locator('#darkness')).toBeVisible();

  /* The counter's page is gone, but not its shift */
  const url = page.url();
  await page.goto('about:blank');
  await expect(archive.locator('#archive-room')).toHaveText(t.room.counterAway);
  await expect(archive.locator('#darkness')).toBeHidden();
  await expect(archive.locator('#shared-clock')).toHaveText(/^9:/);
  await page.goto(url);
  await expect(archive.locator('#darkness')).toBeVisible();
  await expect(page.locator('#counter-room')).toHaveText('Verbunden: 1 von 1');
});

/* Both devices when the boss arrives. The counter's time only passes with runFor. */
async function waitForBoss(page: Page, context: BrowserContext) {
  await page.clock.install();
  const { code, archive } = await openBoth(page, context, 'boss');
  await page.locator('#next').click();
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2 von 5');
  await expect(archive.locator('#office-boss')).toBeHidden();
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.clock.runFor(15_000);
  await expect(page.locator('#boss')).toBeVisible();
  await expect(archive.locator('#office-boss')).toBeInViewport();
  return archive;
}

/* The counter types until the boss is gone */
async function typeUntilGone(page: Page) {
  for (let i = 0; i < 11 && (await page.locator('#boss').isVisible()); i++) {
    await page.locator('#type').click();
    await page.clock.runFor(1000);
  }
  await expect(page.locator('#boss')).toBeHidden();
}

test('the boss comes to every desk, and whoever looks busy in time is fine', async ({
  page,
  context,
}) => {
  const archive = await waitForBoss(page, context);
  const boss = archive.locator('#office-boss');
  await expect(boss).toContainText(t.room.boss.idle);
  await expectToFit(archive);
  await archive.locator('#look-busy').click();
  await expect(boss).toContainText(t.room.boss.busy);
  await expect(archive.locator('#look-busy')).toBeHidden();
  await typeUntilGone(page);
  await expect(boss).toBeHidden();
  await expect(page.locator('#fault')).toContainText(t.faults.boss.doneText);
});

test('whoever does not look busy in time costs the team ten seconds', async ({ page, context }) => {
  const archive = await waitForBoss(page, context);
  const before = await seconds(page, '#clock');
  await typeUntilGone(page);
  await expect(archive.locator('#office-boss')).toContainText(
    t.room.boss.caught + t.faults.boss.lost,
  );
  await expect(page.locator('#fault')).toContainText(t.faults.boss.doneLate);
  /* Ten seconds for the visit and ten for being late */
  const lost = before - (await seconds(page, '#clock'));
  expect(lost).toBeGreaterThanOrEqual(19);
  expect(lost).toBeLessThanOrEqual(22);
  const mistakes = await page.evaluate(
    () => JSON.parse(sessionStorage.getItem('ministry-of-everything')!).records[1].mistakes,
  );
  expect(mistakes).toEqual([{ kind: 'late', desks: 1 }]);
  /* After a moment the desk is free again */
  await expect(archive.locator('#office-boss')).toBeHidden({ timeout: 8000 });
});

test('a second counter with the same code does not disturb the first', async ({
  page,
  context,
}) => {
  const { code, archive } = await openBoth(page, context);
  const other = await context.newPage();
  watchErrors(other);
  await other.goto('./');
  await other.locator('#with-room').check();
  await other.locator('#counter-form button').click();
  await other.evaluate((c) => {
    const state = JSON.parse(sessionStorage.getItem('ministry-of-everything')!);
    sessionStorage.setItem('ministry-of-everything', JSON.stringify({ ...state, code: c }));
  }, code);
  await other.reload();
  await expect(other.locator('#connected')).toHaveText(t.room.taken);
  await expectToFit(other);
  await expect(archive.locator('#shared-clock')).toHaveText('10:00');
});

test('without a room server the option is missing and nothing else changes', async ({
  page,
  context,
}) => {
  await context.route('**/room', (route) => route.fulfill({ status: 404 }));
  await context.routeWebSocket('**/room', (socket) => socket.close());
  const asked = page.waitForResponse('**/room');
  watchErrors(page);
  await page.goto('./');
  await asked;
  await expect(page.locator('#room-option')).toBeHidden();
  await page.locator('#counter-form button').click();
  await expect(page.locator('#connected')).toBeEmpty();
  const code = (await page.locator('#counter-code').textContent())!;
  const archive = await context.newPage();
  await openArchive(archive, code);
  await expect(archive.locator('#shared-clock')).toBeHidden();
  await expect(archive.locator('#archive-room')).toBeEmpty();
});
