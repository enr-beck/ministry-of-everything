import { expect, type Page, test } from '@playwright/test';
import { type DeskLists, DESKS, desksFor, helperDesk, PLAYERS, type Tab } from '../../src/desks.ts';
import { type LanguageId, LANGUAGES } from '../../src/lang/index.ts';
import * as R from '../../src/rules.ts';
import { type Fault, internWasHere, linesOf, makeShift, newCode, solve } from '../../src/shift.ts';
import {
  clearTube,
  codeWith,
  expectToFit,
  openArchive,
  openCounter,
  openTab,
  readTables,
  stamp,
} from './helpers.ts';

for (const language of Object.keys(LANGUAGES) as LanguageId[]) {
  test.describe(language, () => {
    test.use({ locale: LANGUAGES[language].locale });

    for (const players of PLAYERS)
      test(`a whole shift with ${players} players`, async ({ page, context }) => {
        const t = LANGUAGES[language];
        const code = await openCounter(page, { players });
        const shift = makeShift(code);
        /* Everyone only has the tabs of their own desk */
        const pageWith = {} as Record<Tab, Page>;
        for (const [desk, tabs] of desksFor(players)) {
          const other = await context.newPage();
          await openArchive(other, code, players > 2 ? desk : undefined);
          await expect(other.locator('[data-tab]')).toHaveCount(tabs.length);
          await expect(other.locator('#desk-name')).toHaveText(t.desks[desk].name);
          await expect(other.locator('#folder li')).toHaveCount(
            (t.archive.steps.lists as DeskLists)[players][desk]!.length,
          );
          for (const tab of tabs) pageWith[tab] = other;
        }
        const helper = pageWith.circulars;

        const [files] = await readTables(pageWith.files, 'files');
        const fees = Object.fromEntries((await readTables(pageWith.fees, 'fees'))[0]!);
        const papers = Object.fromEntries((await readTables(pageWith.papers, 'papers'))[0]!);
        const [fax] = await readTables(pageWith.fax, 'fax');

        /* The counter sees the motto, the archive has its rule */
        const motto = R.MOTTOS[shift.motto!];
        await openTab(pageWith.motto, 'motto');
        await expect(
          pageWith.motto.getByRole('row').filter({ hasText: t.mottos[shift.motto!].title }),
        ).toContainText(t.mottos[shift.motto!].rule);

        for (let i = 0; i < shift.cases.length; i++) {
          const c = shift.cases[i]!;
          await expect(page.locator('#motto')).toContainText(t.mottos[shift.motto!].title);
          await expect(page.locator('#case-number')).toHaveText(
            t.bar.caseOf(i + 1, shift.cases.length),
          );

          const fault = shift.faults[i];
          await expect(page.locator('#torch-light')).toHaveCount(fault?.id === 'powerCut' ? 1 : 0);
          await expect(page.locator('#lunch-left')).toHaveCount(fault?.id === 'lunchBreak' ? 1 : 0);
          if (fault?.id === 'fire') {
            await expect(page.locator('#decision')).toBeHidden();
            const steps = fax!
              .find((r) => r[0] === t.lamps[fault.lamp] && r[1] === t.symbols[fault.symbol])![2]!
              .split(t.archive.fax.then);
            for (const step of steps)
              await page.locator('#fire').getByRole('button', { name: step, exact: true }).click();
            await expect(page.locator('#fire')).toBeHidden();
          }
          if (fault?.id === 'blockedTube') {
            await expect(page.locator('#decision')).toBeHidden();
            await clearTube(page, helper);
          }
          if (fault?.id === 'intern') {
            await openTab(pageWith.files, 'files');
            await pageWith.files.locator('[data-do=sort]').click();
            await expect(pageWith.files.locator('#folder table')).toHaveCount(R.EYES.length);
          }
          await expect(page.locator('#decision')).toBeVisible();
          await expect(page.locator('#window .eye').first()).toBeVisible({
            visible: internWasHere(shift, i),
          });
          await expectToFit(page);

          /* Open the circulars first, because some of them change what the rules get to see */
          let circulars: Exclude<R.Circular, { changes: 'previous' }>[] = [];
          for (const x of shift.circulars.filter((x) => i >= x.from)) {
            const rule = R.CIRCULARS[x.id]!;
            await expect(page.locator('#circulars')).toContainText(x.password);
            await expect(page.locator('#circulars')).toContainText(
              t.desks[helperDesk(players)].the,
            );
            await openTab(helper, 'circulars');
            await helper.locator('#password').fill(x.password.toLowerCase());
            await helper.locator('#password-form button').click();
            await expect(helper.locator('#folder')).toContainText(t.circulars[rule.id]);
            circulars = rule.changes === 'previous' ? [] : [...circulars, rule];
          }

          /* Work it out like a player: from the visible tables and the rule list */
          const [, warnings] = files!.find((f) => f[0] === c.name)!;
          /* Whoever comes back says so, and has one more warning */
          const comesBack = c.firstVisit !== undefined;
          if (comesBack)
            await expect(page.locator('#speech')).toContainText(t.counter.grumbles[c.grumble!]!);
          let seen: R.Facts = { ...c, warnings: Number(warnings) + Number(comesBack) };
          if (motto.applicant) seen = motto.applicant(seen);
          for (const x of circulars) if (x.changes === 'case') seen = x.apply(seen);
          let fee = R.FEES.indexOf(Number(fees[t.species[c.species][0]]));
          if (c.age >= 100) fee = Math.max(0, fee - 1);
          if (seen.warnings >= 2) fee = Math.min(3, fee + 1);
          let result = {
            stamp: linesOf(shift, c.request).find(([fits]) => fits(seen))![1],
            fee,
            paper: c.signature === 'red' ? 1 : t.papers.indexOf(papers[t.items[c.item]]!),
          };
          if (motto.result) result = motto.result(result, seen, shift);
          for (const x of circulars) if (x.changes !== 'case') result = x.apply(result, seen);
          expect(result).toEqual(solve(shift, i));
          await stamp(page, result);
        }
        await expect(page.locator('#end')).toContainText(t.end.title.done);
        await expect(page.locator('.review > li')).toHaveCount(shift.cases.length);
        await expect(page.locator('.review').getByText(t.end.noMistakes)).toHaveCount(
          shift.cases.length,
        );
        await expectToFit(page);
      });

    test('an internship has neither faults nor a motto', async ({ page, context }) => {
      const t = LANGUAGES[language];
      const code = await openCounter(page, { level: 'internship', quirks: false });
      const shift = makeShift(code);
      const archive = await context.newPage();
      await openArchive(archive, code);
      await expect(archive.locator('[data-tab=circulars]')).toHaveCount(1);
      await expect(archive.locator('[data-tab=fax]')).toHaveCount(0);
      await expect(archive.locator('[data-tab=motto]')).toHaveCount(0);
      await expect(page.locator('#motto')).toBeHidden();
      for (let i = 0; i < shift.cases.length; i++) {
        await expect(page.locator('#case-number')).toHaveText(t.bar.caseOf(i + 1, 5));
        await expect(page.locator('#fire')).toBeHidden();
        await expect(page.locator('#fault')).toBeHidden();
        await stamp(page, solve(shift, i));
      }
      await expect(page.locator('#end')).toContainText(t.end.title.done);
    });

    test('everything fits', async ({ page, context }) => {
      const code = await openCounter(page, { time: 'none' });
      await expectToFit(page);
      const archive = await context.newPage();
      await openArchive(archive, code);
      for (const tab of DESKS[2].archive!) {
        await openTab(archive, tab);
        await expectToFit(archive);
      }
      await page.goto('how-to-play/');
      await expect(page.locator('#talk > li')).toHaveCount(6);
      await expectToFit(page);
    });
  });
}

test('the archive shows the rules of this shift, and other shifts have other ones', async ({
  page,
}) => {
  const t = LANGUAGES.de;
  const at = R.REQUESTS.findIndex((r) => r.id === 'coffinParking');
  for (let version = 0; version < R.REQUESTS[at]!.versions.length; version++) {
    const code = codeWith('de', (c, shift) => shift.versions[at] === version);
    await openArchive(page, code);
    await openTab(page, 'rules');
    const lines = R.REQUESTS[at]!.versions[version]!.map(
      ([, stamp], i) => `${t.requests.coffinParking.versions[version]![i]}: ${t.stamps[stamp]}`,
    );
    await expect(page.locator('.rules details').nth(at).locator('li')).toHaveText(lines);
    await page.evaluate(() => sessionStorage.clear());
  }
});

test('an unfolded request stays open when switching tabs', async ({ page }) => {
  await openArchive(page, newCode('en'));
  await openTab(page, 'rules');
  const requests = page.locator('#folder .rules details');
  const expectOpen = async (open: number[]) => {
    await expect(requests).toHaveCount(R.REQUESTS.length);
    expect(
      await requests.evaluateAll((all: HTMLDetailsElement[]) =>
        all.flatMap((x, i) => (x.open ? [i] : [])),
      ),
    ).toEqual(open);
  };
  const leaveAndReturn = async () => {
    await openTab(page, 'files');
    await expect(requests).toHaveCount(0);
    await openTab(page, 'rules');
  };
  await expectOpen([]);
  for (const i of [2, 0, 3]) {
    await requests.nth(i).locator('summary').click();
    await leaveAndReturn();
    await expectOpen([i]);
  }
  await page.reload();
  await expectOpen([3]);
  await requests.nth(3).locator('summary').click();
  await leaveAndReturn();
  await expectOpen([]);
});

test('the calendar at the counter shows the day that the rules need', async ({ page }) => {
  const request = R.REQUESTS.findIndex((r) => r.id === 'mondayAbolition');
  const code = codeWith('de', (c) => c.request === request && c.day === 'monday');
  await openCounter(page, { code });
  await expect(page.locator('#window')).toContainText(LANGUAGES.de.days.monday);
});

test('whoever was rejected comes back offended, with one more warning', async ({
  page,
  context,
}) => {
  const t = LANGUAGES.de;
  const code = codeWith(
    'de',
    (c, { cases, faults }) =>
      cases[2]!.firstVisit === 0 &&
      [1, 2].every((i) => ['powerCut', 'lunchBreak'].includes(faults[i]!.id)),
  );
  const shift = makeShift(code);
  await openCounter(page, { code, quirks: false });
  await expect(page.locator('#speech')).not.toContainText(t.counter.grumbles[0]!);
  await stamp(page, solve(shift, 0));
  await stamp(page, solve(shift, 1));
  await expect(page.locator('#speech')).toContainText(
    t.counter.grumbles[shift.cases[2]!.grumble!]!,
  );
  await expect(page.locator('[data-field=name]')).toHaveText(shift.cases[0]!.name);
  await expectToFit(page);

  const archive = await context.newPage();
  await openArchive(archive, code);
  const [files] = await readTables(archive, 'files');
  const [, warnings] = files!.find((f) => f[0] === shift.cases[2]!.name)!;
  expect(Number(warnings)).toBe(shift.cases[2]!.warnings - 1);
  await expect(archive.locator('#folder')).toContainText('eine Mahnung mehr');

  /* Whoever forgets the new warning gets a complaint */
  const cases = shift.cases.map((c, i) => (i === 2 ? { ...c, warnings: Number(warnings) } : c));
  await stamp(page, solve({ ...shift, cases }, 2));
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
  for (let i = 0; i < 2; i++) await stamp(page, solve({ ...shift, cases }, 2));
  await expect(page.locator('.review > li').last()).toContainText(t.end.cameBack(1));
});

test('three complaints end the shift and show the solution', async ({ page }) => {
  const code = await openCounter(page, { quirks: false });
  const right = solve(makeShift(code), 0);
  const wrong = { ...right, stamp: (right.stamp + 1) % 3 };
  await stamp(page, wrong);
  await expect(page.locator('#message')).toHaveText(LANGUAGES.de.counter.wrong[1]!);
  await page.reload();
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
  await stamp(page, wrong);
  await stamp(page, wrong);
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.end.title.complaints);
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.stamps[right.stamp]!);
  await page.locator('#home').click();
  await expect(page.locator('#start')).toBeVisible();
});

test('the head of office has more cases and less time, also in the next shift', async ({
  page,
}) => {
  await page.clock.install();
  await openCounter(page, { level: 'headOfOffice', quirks: false });
  await expect(page.locator('#case-number')).toHaveText('Fall 1/6');
  await page.clock.fastForward('07:50');
  await expect(page.locator('#end')).toBeHidden();
  await page.clock.fastForward('00:11');
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.end.title.time);
  await page.locator('#again').click();
  await page.locator('#next').click();
  await expect(page.locator('#case-number')).toHaveText('Fall 1/6');
  await expect(page.locator('#clock')).toHaveText('8:00');
});

test('the time can be chosen, and stays for the next shift', async ({ page }) => {
  const { start, end, bar } = LANGUAGES.de;
  await page.clock.install();
  await page.goto('./');
  const times = page.locator('#times label');
  const labels = (...minutes: [number, number, number]) => [
    ...(['tight', 'normal', 'plenty'] as const).map(
      (k, i) => start.times[k] + start.minutes(minutes[i]!),
    ),
    start.times.none,
  ];
  await expect(times).toHaveText(labels(7, 10, 15));
  await expect(page.locator('#time-normal')).toBeChecked();
  await page.locator('#time-tight').check();
  /* Another level changes the minutes, but not the choice */
  await page.locator('#level-headOfOffice').check();
  await expect(times).toHaveText(labels(6, 8, 12));
  await expect(page.locator('#time-tight')).toBeChecked();
  await expectToFit(page);

  await page.locator('#counter-form button').click();
  await expect(page.locator('#clock')).toHaveText('6:00');
  await page.locator('#next').click();
  await page.clock.fastForward('06:01');
  await expect(page.locator('#end')).toContainText(end.title.time);
  await page.locator('#again').click();
  await expect(page.locator('#clock')).toHaveText('6:00');

  /* Leaving needs a second click */
  await page.locator('#counter .leave').click();
  await page.locator('#counter .leave').click();
  await page.locator('#time-none').check();
  await page.locator('#counter-form button').click();
  await expect(page.locator('#clock')).toHaveText(bar.noClock);
});

test('the review shows time, mistakes and the right answer of each case', async ({ page }) => {
  const t = LANGUAGES.de;
  const code = codeWith(
    'de',
    (c, { cases, faults }) =>
      c.species === 'dwarf' && faults[1]!.id === 'fire' && cases[1]!.species === 'robot',
  );
  const shift = makeShift(code);
  await page.clock.install();
  await openCounter(page, { code });
  const [first, second] = [solve(shift, 0), solve(shift, 1)];

  /* The first case takes a minute, with two wrong stools and a wrong fee */
  const stool = (shift.quirks.stools[shift.cases[0]!.hat] + 1) % R.STOOLS;
  await page.locator(`[data-stool="${stool}"]`).click();
  await page.locator(`[data-stool="${stool}"]`).click();
  const wrongFee = (first.fee + 1) % R.FEES.length;
  await stamp(page, { ...first, fee: wrongFee });
  await page.clock.fastForward(60_000);
  await page.reload();
  await stamp(page, first);

  /* The second one is still open when the time is up */
  const { lamp, symbol } = shift.faults[1] as Extract<Fault, { id: 'fire' }>;
  const wrongGrip = (shift.fax[`${lamp}-${symbol}`][0]! + 1) % R.GRIPS;
  await page.locator(`[data-grip="${wrongGrip}"]`).click();
  await page.locator(`[data-grip="${wrongGrip}"]`).click();
  await page.clock.fastForward('10:01');

  const cases = page.locator('.review > li');
  await expect(cases).toHaveCount(2);
  await expect(cases.nth(0)).toContainText(/1:0\d Minuten/);
  await expect(cases.nth(0)).not.toContainText(t.end.open);
  await expect(cases.nth(0).locator('li')).toHaveText([
    `${t.end.mistakes.stool(t.quirks.dwarf.stools[stool]!)} (2×)`,
    t.end.mistakes.answer(t.end.fee(R.FEES[wrongFee]!)),
  ]);
  await expect(cases.nth(1)).toContainText(t.end.open);
  await expect(cases.nth(1)).toContainText(t.fax.title);
  await expect(cases.nth(1)).toContainText(
    `${t.stamps[second.stamp]}, ${t.end.fee(R.FEES[second.fee]!)}, ${t.papers[second.paper]}`,
  );
  await expect(cases.nth(1).locator('li')).toHaveText([t.end.mistakes.grips]);
  await expectToFit(page);
  await page.reload();
  await expect(cases).toHaveCount(2);
});

test('a shift that began in a version without records can go on', async ({ page }) => {
  const code = codeWith('de', (c, { faults }) => faults[1]!.id === 'powerCut');
  await openCounter(page, { code, quirks: false });
  await page.evaluate(() => {
    const { records, ...old } = JSON.parse(sessionStorage.getItem('ministry-of-everything')!);
    sessionStorage.setItem(
      'ministry-of-everything',
      JSON.stringify({ ...old, case: 1, firesOut: [1] }),
    );
  });
  await page.reload();
  const right = solve(makeShift(code), 1);
  for (let i = 0; i < 3; i++) await stamp(page, { ...right, stamp: (right.stamp + 1) % 3 });
  await expect(page.locator('.review > li')).toHaveCount(1);
});

test('the clock ends the shift', async ({ page }) => {
  await page.clock.install();
  await openCounter(page, { quirks: false });
  await page.clock.fastForward('10:01');
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.end.title.time);
});

test('the desk survives a reload, and the next shift has as many players', async ({
  page,
  context,
}) => {
  const code = await openCounter(page, { players: 4, quirks: false });
  const other = await context.newPage();
  await other.goto('./');
  await other.locator('#code').fill(code);
  await other.locator('#archive-form button').click();
  await expect(other.locator('[data-desk]')).toHaveCount(3);
  await expectToFit(other);
  await other.reload();
  await other.locator('[data-desk=caretaker]').click();
  await other.reload();
  await expect(other.locator('#desk-name')).toHaveText('Hausmeister');

  const right = solve(makeShift(code), 0);
  for (let i = 0; i < 3; i++) await stamp(page, { ...right, stamp: (right.stamp + 1) % 3 });
  await page.locator('#again').click();
  await expect(page.locator('#others')).toContainText('Archiv, Kasse, Hausmeister');
});
