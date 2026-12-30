/* Faults that hit a single desk while the devices are connected. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import type { Desk, Players } from '../../src/desks.ts';
import { LANGUAGES } from '../../src/lang/index.ts';
import { FEES, SPECIES } from '../../src/rules.ts';
import { makeShift, newCode, solve } from '../../src/shift.ts';
import {
  type Jam,
  type StationFault,
  stationFaults,
  type StationFaults,
} from '../../src/station-faults.ts';
import { planPost } from '../../src/tube-post.ts';
import {
  expectToFit,
  freeCode,
  openArchive,
  openCounter,
  openTab,
  readTables,
  stamp,
} from './helpers.ts';

const t = LANGUAGES.de;

/* Everyone connected, at the second case, which has this fault */
async function openDesks(
  page: Page,
  context: BrowserContext,
  fault: StationFault,
  players: Players,
  desks: Desk[],
) {
  /* Nothing at the next case, no fire, no blocked tube post and no form that needs a seal, which would come
     before the stamping */
  const fits = (code: string) => {
    const shift = makeShift(code);
    const { at } = stationFaults(code, shift);
    if (planPost(code, shift, { at }).forms.some((form) => form.case === 1)) return false;
    return at[1] === fault && !at[2] && ['lunchBreak', 'intern'].includes(shift.faults[1]!.id);
  };
  const code = await freeCode(() => {
    for (;;) {
      const code = newCode('de', players);
      if (fits(code)) return code;
    }
  });
  const stations = stationFaults(code, makeShift(code));
  await openCounter(page, { code, quirks: false, room: true });
  const pages: Page[] = [];
  for (const desk of desks) {
    const other = await context.newPage();
    await openArchive(other, code, players === 2 ? undefined : desk);
    pages.push(other);
  }
  await expect(page.locator('#counter-room')).toHaveText(
    `Verbunden: ${desks.length} von ${desks.length}`,
  );
  const next = async (i: number) => {
    await stamp(page, solve(makeShift(code), i));
    await expect(page.locator('#case-number')).toHaveText(`Fall ${i + 2}/5`);
  };
  return { shift: makeShift(code), stations, pages, next };
}

/* Finds the key in the list of the helper, after trying a wrong one */
async function unlock(hit: Page, list: string[][], stations: StationFaults, fault: Jam) {
  await expect(hit.locator('#folder .plate')).toHaveText(stations.plates[fault]);
  const right = list.find(([plate]) => plate === stations.plates[fault])![1]!;
  const wrong = t.stations.keys.find((key) => key !== right)!;
  await expectToFit(hit);
  /* The clock of the room does not push anything into a second line */
  expect((await hit.locator('#archive .bar').boundingBox())!.height).toBeLessThan(60);
  await hit.getByRole('button', { name: wrong, exact: true }).click();
  await expect(hit.locator('#folder .status')).toHaveText(t.stations.stuck);
  /* The wrong key can be seen in the lock, and it is the one that was tried */
  const shape = (place: string) =>
    hit.locator(`${place} g[transform^="translate(0 -46)"]`).innerHTML();
  expect(await shape('.stuck-key')).toBe(
    await shape(`[data-key="${t.stations.keys.indexOf(wrong)}"]`),
  );
  await expect(hit.getByRole('button', { name: right, exact: true })).toBeDisabled();
  await hit.clock.fastForward(11_000);
  await hit.getByRole('button', { name: right, exact: true }).click();
  await expect(hit.locator('.plate')).toHaveCount(0);
}

const rowsOf = (page: Page, box: string) =>
  page
    .locator(`${box} tbody tr`)
    .evaluateAll((rows: HTMLTableRowElement[]) =>
      rows.map((r) => [...r.cells].map((c) => c.textContent.trim())),
    );

test('with two players, the counter has the key to the jammed drawer', async ({
  page,
  context,
}) => {
  const { stations, pages, next } = await openDesks(page, context, 'jammedDrawer', 2, ['archive']);
  const archive = pages[0]!;
  await archive.clock.install();
  await archive.reload();
  await openTab(archive, 'files');
  await expect(archive.locator('#folder table')).toBeVisible();
  await expect(page.locator('#counter-station')).toBeHidden();
  await next(0);

  await expect(page.locator('#counter-station')).toContainText(t.stations.jammedDrawer.title);
  await expectToFit(page);
  /* The open page is replaced right away */
  await expect(archive.locator('#folder table')).toHaveCount(0);
  await unlock(archive, await rowsOf(page, '#counter-station'), stations, 'jammedDrawer');
  await expect(archive.locator('#folder table')).toBeVisible();
  /* It stays open after a reload */
  await archive.reload();
  await expect(archive.locator('#desk-station')).toBeVisible();
  await expect(archive.locator('#folder table')).toBeVisible();

  await next(1);
  await expect(archive.locator('#desk-station')).toBeHidden();
  await expect(page.locator('#counter-station')).toBeHidden();
});

test('the archive has the missing piece of the table of fees', async ({ page, context }) => {
  const { shift, stations, pages, next } = await openDesks(page, context, 'tornFees', 3, [
    'archive',
    'cashier',
  ]);
  const [archive, cashier] = pages as [Page, Page];
  await next(0);
  await expect(cashier.locator('#desk-station')).toContainText(t.stations.tornFees.title);
  await expect(page.locator('#counter-station')).toContainText('Das Archiv hat es gefunden');
  const [fees] = await readTables(cashier, 'fees');
  await expectToFit(cashier);
  await expectToFit(archive);
  const scrap = new Map((await rowsOf(archive, '#desk-station')) as [string, string][]);
  /* Together they know every fee */
  SPECIES.forEach((k, i) => {
    const shown = fees![i]![1]!;
    const mark = shown.split(', ')[1];
    expect(mark !== undefined).toBe(stations.torn.includes(k));
    expect(mark === undefined ? shown : scrap.get(mark)).toBe(String(FEES[shift.fees[k]]));
  });

  /* The same stain can be seen on both pieces */
  for (const [i, k] of stations.torn.entries()) {
    const stain = cashier
      .locator('#folder table tbody tr')
      .nth(SPECIES.indexOf(k))
      .locator('.mark');
    const same = archive.locator('#desk-station tbody tr').nth(i).locator('.mark');
    expect(await stain.innerHTML()).toBe(await same.innerHTML());
  }

  /* Without the helper's device nobody has to do without the table */
  await archive.close();
  await expect(cashier.locator('#desk-station')).toBeHidden();
  await expect(cashier.locator('#folder')).not.toContainText('abgerissen');
});

test('the archive has the key to the locker of the caretaker', async ({ page, context }) => {
  const { stations, pages, next } = await openDesks(page, context, 'jammedLocker', 4, [
    'archive',
    'cashier',
    'caretaker',
  ]);
  const [archive, cashier, caretaker] = pages as [Page, Page, Page];
  await caretaker.clock.install();
  await caretaker.reload();
  await next(0);
  await openTab(caretaker, 'circulars');
  await expect(cashier.locator('#desk-station')).toContainText(
    t.stations.jammedLocker.others(t.desks.archive),
  );
  await expect(archive.locator('#desk-station tbody tr')).toHaveCount(6);
  await unlock(caretaker, await rowsOf(archive, '#desk-station'), stations, 'jammedLocker');
  await expect(caretaker.locator('#password-form')).toBeVisible();
});

test('the bar of the caretaker stays in one line with the longest time and the widest code', async ({
  page,
  context,
}) => {
  const { pages } = await openDesks(page, context, 'jammedLocker', 4, [
    'archive',
    'cashier',
    'caretaker',
  ]);
  const caretaker = pages[2]!;
  await expect(caretaker.locator('#shared-clock')).toBeVisible();
  for (const width of [360, 320]) {
    await caretaker.setViewportSize({ width, height: 740 });
    /* Written and measured at once, before the clock goes on */
    const height = await caretaker.evaluate(() => {
      document.querySelector('#shared-clock')!.textContent = '10:00';
      document.querySelector('#archive-code')!.textContent = 'WMWMWM';
      return document.querySelector('#archive .bar')!.getBoundingClientRect().height;
    });
    expect(height, `at ${width} px`).toBeLessThan(60);
  }
});
