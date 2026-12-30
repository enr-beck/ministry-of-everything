/* Forms that need a seal from another desk while the devices are connected. */
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import type { Desk, Players } from '../../src/desks.ts';
import { LANGUAGES } from '../../src/lang/index.ts';
import { makeShift, newCode, solve } from '../../src/shift.ts';
import { stationFaults } from '../../src/station-faults.ts';
import { ALONE_SECONDS, planPost, sealParts } from '../../src/tube-post.ts';
import { expectToFit, freeCode, openArchive, openCounter, openTab, stamp } from './helpers.ts';

const t = LANGUAGES.de.post;
const sealName = (seal: number) => {
  const { animal, left, crown } = sealParts(seal);
  return t.seal(t.animals[animal]!, left, crown);
};
const planOf = (code: string) => {
  const shift = makeShift(code);
  return planPost(code, shift, stationFaults(code, shift));
};

/* Everyone connected, at the second case, whose form needs a seal from this desk */
async function openDesks(page: Page, context: BrowserContext, players: Players, at: Desk) {
  const code = await freeCode(() => {
    for (;;) {
      const code = newCode('de', players, 'internship');
      const [first] = planOf(code).forms;
      if (first!.case === 1 && first!.desk === at) return code;
    }
  });
  await page.clock.install();
  await openCounter(page, { code, quirks: false, room: true, players, level: 'internship' });
  const desks: Desk[] = players === 2 ? ['archive'] : ['archive', 'cashier'];
  const pages: Page[] = [];
  for (const desk of desks) {
    const other = await context.newPage();
    await openArchive(other, code, players === 2 ? undefined : desk);
    pages.push(other);
  }
  await expect(page.locator('#counter-room')).toHaveText(
    `Verbunden: ${desks.length} von ${desks.length}`,
  );
  await expect(page.locator('#post')).toBeHidden();
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#post')).toContainText(t.title);
  return { code, plan: planOf(code), pages, desk: pages[desks.indexOf(at)]! };
}

/* Chooses a seal at the desk and sends the form back */
async function sealWith(desk: Page, seal: number) {
  await desk.locator(`#desk-post input[value="${seal}"]`).check();
  await expect(desk.locator('.seal-place svg')).toHaveAttribute('aria-label', sealName(seal));
  await desk.getByRole('button', { name: t.sendBack }).click();
}
const mistakes = (page: Page) =>
  page.evaluate(
    () => JSON.parse(sessionStorage.getItem('ministry-of-everything')!).records[1].mistakes,
  );

test('a form goes to another desk and comes back with a seal', async ({ page, context }) => {
  const { code, plan, pages, desk } = await openDesks(page, context, 3, 'archive');
  const name = page.locator('[data-field=name]');
  await expect(name).not.toBeEmpty();
  await expect(page.locator('#decision')).toBeHidden();
  await expect(desk.locator('#desk-post')).toBeHidden();
  await expectToFit(page);
  await openTab(desk, 'files');
  await desk.evaluate(() => scrollTo(0, 9999));
  await page.locator('[data-do=send]').click();

  /* While it is away, only the other desk has it */
  await expect(name).toBeEmpty();
  await expect(desk.locator('#desk-post')).toBeInViewport();
  await expect(pages[1]!.locator('#desk-post')).toBeHidden();
  await expect(desk.locator('#folder')).toBeVisible();
  await expect(desk.getByRole('button', { name: t.sendBack })).toBeDisabled();
  await expectToFit(page);
  await expectToFit(desk);

  /* Both together know the seal */
  const office = (await desk.locator('#desk-post .plate').textContent())!;
  const right = await page
    .locator('#post li', { hasText: office })
    .locator('svg')
    .getAttribute('aria-label');
  const seal = plan.seals.find((x) => sealName(x) === right)!;
  const wrong = plan.seals.find((x) => x !== seal)!;
  await sealWith(desk, wrong);
  await expect(page.locator('#post')).toContainText(t.wrong(sealName(wrong)) + t.lost);
  await expect(name).not.toBeEmpty();
  await expect(desk.locator('#desk-post')).toBeHidden();
  expect(await mistakes(page)).toEqual([{ kind: 'seal', seal: wrong }]);

  /* The second time it survives a reload of both devices */
  await page.locator('[data-do=send]').click();
  await expect(desk.locator('#desk-post')).toContainText(t.again);
  await page.reload();
  await expect(name).toBeEmpty();
  await desk.reload();
  await sealWith(desk, seal);
  await expect(page.locator('#post')).toContainText(t.right);
  await expect(page.locator('#seal-mark svg')).toHaveAttribute('aria-label', sealName(seal));
  await expect(name).not.toBeEmpty();
  await expect(desk.locator('#desk-post')).toBeHidden();
  await stamp(page, solve(makeShift(code), 1));
  await expect(page.locator('#case-number')).toHaveText('Fall 3/5');
  await expect(page.locator('#seal-mark')).toBeHidden();
});

test('a form can be fetched back without a seal, which costs time', async ({ page, context }) => {
  const { desk } = await openDesks(page, context, 2, 'archive');
  await page.locator('[data-do=send]').click();
  await expect(desk.locator('#desk-post')).toBeVisible();
  const recall = page.locator('[data-do=recall]');
  await expect(recall).toHaveText(`${t.recall} (30 Sekunden)`);
  await recall.click();
  await expect(page.locator('#post')).toContainText(t.recalled);
  await expect(page.locator('#decision')).toBeVisible();
  await expect(desk.locator('#desk-post')).toBeHidden();
  expect(await mistakes(page)).toEqual([{ kind: 'recall' }]);
});

test('nobody has to wait for a desk that is gone', async ({ page, context }) => {
  const { desk } = await openDesks(page, context, 2, 'archive');
  await page.locator('[data-do=send]').click();
  await desk.close();
  await expect(page.locator('#counter-room')).toHaveText('Verbunden: 0 von 1');
  /* A phone that is only locked for a moment changes nothing */
  await expect(page.locator('#post')).toContainText(t.awayTitle);
  await page.clock.runFor((ALONE_SECONDS + 2) * 1000);
  await expect(page.locator('#post')).toContainText(t.nobody);
  await expect(page.locator('#decision')).toBeVisible();
  expect(await mistakes(page)).toEqual([]);
});

test('without a room no form needs a seal', async ({ page }) => {
  const code = (() => {
    for (;;) {
      const code = newCode('de', 2, 'internship');
      if (planOf(code).forms[0]!.case === 1) return code;
    }
  })();
  await openCounter(page, { code, quirks: false, level: 'internship' });
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await expect(page.locator('#post')).toBeHidden();
  await expect(page.locator('#decision')).toBeVisible();
});
