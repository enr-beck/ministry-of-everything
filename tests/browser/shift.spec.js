import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.js';
import * as R from '../../src/rules.js';
import { makeShift, solve } from '../../src/shift.js';
import {
  expectToFit,
  openArchive,
  openCounter,
  openTab,
  readTables,
  stamp,
  TABS,
} from './helpers.js';

for (const language of Object.keys(LANGUAGES)) {
  test.describe(language, () => {
    test.use({ locale: LANGUAGES[language].locale });

    test('a whole shift with what the archive shows', async ({ page, context }) => {
      const t = LANGUAGES[language];
      const code = await openCounter(page);
      const archive = await context.newPage();
      await openArchive(archive, code);
      const shift = makeShift(code);

      const [files] = await readTables(archive, 'files');
      const fees = Object.fromEntries((await readTables(archive, 'fees'))[0]);
      const papers = Object.fromEntries((await readTables(archive, 'papers'))[0]);
      const [fax] = await readTables(archive, 'fax');

      for (let i = 0; i < R.CASES; i++) {
        const c = shift.cases[i];
        await expect(page.locator('#case-number')).toHaveText(t.bar.caseOf(i + 1, R.CASES));

        const fire = shift.fires[i];
        if (fire) {
          await expect(page.locator('#decision')).toBeHidden();
          const steps = fax
            .find((r) => r[0] === t.lamps[fire.lamp] && r[1] === t.symbols[fire.symbol])[2]
            .split(t.archive.fax.then);
          for (const step of steps)
            await page.locator('#fire').getByRole('button', { name: step, exact: true }).click();
          await expect(page.locator('#fire')).toBeHidden();
        }
        await expectToFit(page);

        /* Work it out like a player: from the visible tables and the rule list */
        const [, warnings] = files.find((f) => f[0] === c.name);
        let fee = R.FEES.indexOf(Number(fees[t.species[c.species][0]]));
        if (c.age >= 100) fee = Math.max(0, fee - 1);
        if (Number(warnings) >= 2) fee = Math.min(3, fee + 1);
        let result = {
          stamp: R.REQUESTS[c.request].lines.find(([fits]) => fits(c))[1],
          fee,
          paper: c.signature === 'red' ? 1 : t.papers.indexOf(papers[t.items[c.item]]),
        };
        for (const x of shift.circulars.filter((x) => i >= x.from)) {
          await expect(page.locator('#circulars')).toContainText(x.password);
          await openTab(archive, 'circulars');
          await archive.locator('#password').fill(x.password.toLowerCase());
          await archive.locator('#password-form button').click();
          await expect(archive.locator('#folder')).toContainText(t.circulars[R.CIRCULARS[x.id].id]);
          result = R.CIRCULARS[x.id].apply(result);
        }
        expect(result).toEqual(solve(shift, i));
        await stamp(page, result);
      }
      await expect(page.locator('#end')).toContainText(t.end.title.done);
      await expectToFit(page);
    });

    test('everything fits', async ({ page, context }) => {
      const code = await openCounter(page, { clock: false });
      await expectToFit(page);
      const archive = await context.newPage();
      await openArchive(archive, code);
      for (const tab of Object.keys(TABS)) {
        await openTab(archive, tab);
        await expectToFit(archive);
      }
      await page.goto('ideas/');
      await expect(page.locator('article')).toHaveCount(31);
      await expectToFit(page);
    });
  });
}

test('three complaints end the shift and show the solution', async ({ page }) => {
  const code = await openCounter(page, { quirks: false });
  const right = solve(makeShift(code), 0);
  const wrong = { ...right, stamp: (right.stamp + 1) % 3 };
  await stamp(page, wrong);
  await expect(page.locator('#message')).toHaveText(LANGUAGES.de.counter.wrong[1]);
  await page.reload();
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 1 von 3');
  await stamp(page, wrong);
  await stamp(page, wrong);
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.end.title.complaints);
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.stamps[right.stamp]);
  await page.locator('#home').click();
  await expect(page.locator('#start')).toBeVisible();
});

test('the clock ends the shift', async ({ page }) => {
  await page.clock.install();
  await openCounter(page, { quirks: false });
  await page.clock.fastForward('10:01');
  await expect(page.locator('#end')).toContainText(LANGUAGES.de.end.title.time);
});
