import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { type Disguise, type RequestId, REQUESTS, type Species } from '../../src/rules.ts';
import { fallFor, makeShift, solve } from '../../src/shift.ts';
import {
  codeWith,
  expectToFit,
  openArchive,
  openCounter,
  openTab,
  readTables,
  stamp,
} from './helpers.ts';

const t = LANGUAGES.de;
const first = (species: Species) => codeWith('de', (c) => c.species === species);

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
  await openCounter(page, { code: first('vampire'), time: 'none' });
  await page.clock.fastForward(300_000);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
});

test('the form of the ghost fades and can be filled in again', async ({ page }) => {
  await page.clock.install();
  const code = await openCounter(page, { code: first('ghost') });
  const name = page.locator('[data-field=name]');
  const refill = page.locator('[data-do=refill]');
  await expect(name).toHaveText(makeShift(code).cases[0]!.name);
  await expect(refill).toBeHidden();
  await page.clock.fastForward(21_000);
  await expect(name).toHaveText('');
  await refill.click();
  await expect(name).toHaveText(makeShift(code).cases[0]!.name);
});

test('the robot answers three questions', async ({ page }) => {
  const code = await openCounter(page, { code: first('robot') });
  const c = makeShift(code).cases[0]!;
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
  /* The next one must not be a shapeshifter, who could curse the stamps as well */
  const witch = codeWith(
    'de',
    (c, { cases }) => c.species === 'witch' && cases[1]!.species !== 'shapeshifter',
  );
  const code = await openCounter(page, { code: witch });
  const archive = await context.newPage();
  await openArchive(archive, code);
  const right = solve(makeShift(code), 0);
  const [, words] = await readTables(archive, 'quirks');
  const [word] = words!.find((r) => r[1] === t.stamps[right.stamp])!;
  await expectToFit(page);
  await stamp(page, { ...right, fee: (right.fee + 1) % 4 });
  await expect(page.locator('#stamp-options :checked')).toHaveCount(1);
  await page.locator('#stamp-options').getByRole('radio', { name: word!, exact: true }).check();
  await page.locator(`#fee${right.fee}`).check();
  await page.locator('#submit').click();
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await expect(page.locator('#stamp-options')).toContainText(t.stamps[0]!);
});

test('the archive knows the stool for the dwarf', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('dwarf') });
  const archive = await context.newPage();
  await openArchive(archive, code);
  const [stools] = await readTables(archive, 'quirks');
  const { hat } = makeShift(code).cases[0]!;
  const seen = hat === 'none' ? t.archive.quirks.bald : t.hats[hat];
  const right = stools!.find((r) => r[0] === seen)![1]!;
  const wrong = stools!.find((r) => r[0] !== seen)![1]!;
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
      .evaluateAll((rows: HTMLTableRowElement[]) =>
        rows.map((r) => [r.querySelector('svg')!.innerHTML, r.cells[1]!.textContent]),
      ),
  );
  const known = Object.values(dictionary);
  expect(known).toHaveLength(9);
  const missing = [...'0123456789'].find((d) => !known.includes(d));
  const read = async (field: 'number' | 'age') =>
    (await page.locator(`[data-field=${field}] svg`).evaluateAll((s) => s.map((x) => x.innerHTML)))
      .map((sign) => dictionary[sign] ?? missing)
      .join('');
  const c = makeShift(code).cases[0]!;
  expect(await read('number')).toBe(String(c.number));
  expect(await read('age')).toBe(String(c.age));
});

test('only one file fits the burnt name of the dragon', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('dragon') });
  const c = makeShift(code).cases[0]!;
  const archive = await context.newPage();
  await openArchive(archive, code);
  const [files] = await readTables(archive, 'files');
  const read = await page
    .locator('[data-field=name]')
    .evaluate((e) => [...e.childNodes].map((n) => n.textContent || '.').join(''));
  expect(read).toContain('.');
  expect(files!.map((f) => f[0]!).filter((n) => new RegExp(`^${read}$`).test(n))).toEqual([c.name]);
  await expectToFit(page);
});

test('the archive knows the honest head of the troll', async ({ page, context }) => {
  const code = await openCounter(page, { code: first('troll') });
  const { cases, quirks } = makeShift(code);
  const archive = await context.newPage();
  await openArchive(archive, code);
  await openTab(archive, 'quirks');
  const order = await archive.locator('#folder li').allTextContents();
  const seen = quirks.heads.map((head) => t.quirks.troll.marks[head.mark]);
  const honest = seen.indexOf(order.find((mark) => seen.includes(mark))!);
  const claims = page.locator('[data-field=age] .claim');
  await expect(claims).toHaveCount(2);
  await expect(claims.nth(honest)).toContainText(t.counter.years(cases[0]!.age));
  await expect(claims.nth(1 - honest)).not.toContainText(t.counter.years(cases[0]!.age));
  await expect(page.locator('[data-field=signature] .claim')).toHaveCount(2);
  await expectToFit(page);
});

const disguisedAs = (species: Disguise) =>
  codeWith('de', (c, { quirks }) => c.species === 'shapeshifter' && quirks.disguise.as === species);

test('the shapeshifter copies the vampire, but does not crumble', async ({ page }) => {
  await page.clock.install();
  await openCounter(page, { code: disguisedAs('vampire') });
  await expect(page.locator('#quirk')).toContainText(t.quirks.vampire.title);
  await page.clock.fastForward(91_000);
  await expect(page.locator('#quirk')).toContainText(t.quirks.vampire.unharmedTitle);
  await expect(page.locator('#complaints')).toHaveText('Beschwerden 0 von 3');
});

test('falling for the shapeshifter leads to a complaint', async ({ page }) => {
  const code = await openCounter(page, { code: disguisedAs('witch') });
  await expect(page.locator('#quirk')).toContainText(t.quirks.witch.title);
  const shift = makeShift(code);
  for (let i = 0; i < 3; i++) await stamp(page, solve(fallFor(shift), 0));
  await expect(page.locator('#end')).toContainText(t.end.shapeshifter(t.species.witch[0]));
  /* The fee was wrong, the stamp was right and is shown with its cursed word */
  const word = t.quirks.witch.words[shift.quirks.curse[solve(shift, 0).stamp]!]!;
  await expect(page.locator('.review b').last()).toContainText(word);
  await expect(page.locator('.review ul')).toContainText('(3×)');
});

test('without quirks the troll agrees with itself', async ({ page }) => {
  await openCounter(page, { code: first('troll'), quirks: false });
  await expect(page.locator('#quirk')).toBeHidden();
  await expect(page.locator('.claim')).toHaveCount(0);
});

test('without quirks the dragon does not sneeze', async ({ page }) => {
  await openCounter(page, { code: first('dragon'), quirks: false });
  await expect(page.locator('[data-field=name]')).toHaveText(/\w/);
  await expect(page.locator('.hole')).toHaveCount(0);
});

test('the form of Medusa is in mirror writing', async ({ page }) => {
  const code = await openCounter(page, { code: first('medusa') });
  await expect(page.locator('#fields')).toHaveCSS('transform', 'matrix(-1, 0, 0, 1, 0, 0)');
  await expect(page.locator('[data-field=name]')).toHaveText(makeShift(code).cases[0]!.name);
  await expectToFit(page);
  /* Whoever comes next has a normal form again */
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await expect(page.locator('#fields')).toHaveCSS('transform', 'none');
});

test('the archive knows the water for the mermaid', async ({ page, context }) => {
  await page.clock.install();
  const code = await openCounter(page, { code: first('mermaid') });
  const archive = await context.newPage();
  await openArchive(archive, code);
  const [, , , waters] = await readTables(archive, 'quirks');
  const seen = t.archive.quirks.floats[makeShift(code).quirks.float];
  const right = waters!.find((r) => r[0] === seen)![1]!;
  const wrong = waters!.find((r) => r[0] !== seen)![1]!;
  await expect(page.locator('#decision')).toBeVisible();
  await page.clock.fastForward(61_000);
  await expect(page.locator('#quirk')).toContainText(t.quirks.mermaid.emptyTitle);
  await expect(page.locator('#decision')).toBeHidden();
  await page.getByRole('button', { name: wrong, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText(t.quirks.mermaid.wrong(wrong));
  await expect(page.locator('#decision')).toBeHidden();
  await expectToFit(page);
  await page.getByRole('button', { name: right, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText(t.quirks.mermaid.title);
  await expect(page.locator('#decision')).toBeVisible();
  /* It is still leaking */
  await page.clock.fastForward(61_000);
  await expect(page.locator('#decision')).toBeHidden();
});

test('the werewolf eats the form unless the moon is taken into account', async ({
  page,
  context,
}) => {
  await page.clock.install();
  const code = await openCounter(page, { code: first('werewolf') });
  const shift = makeShift(code);
  const archive = await context.newPage();
  await openArchive(archive, code);
  const [, , , , treats] = await readTables(archive, 'quirks');
  const seen = t.archive.quirks.moons[shift.moon];
  const right = treats!.find((r) => r[0] === seen)![1]!;
  const wrong = treats!.find((r) => r[1] !== right)![1]!;
  const name = page.locator('[data-field=name]');
  const refill = page.locator('[data-do=refill]');
  await expect(name).toHaveText(shift.cases[0]!.name);
  await page.clock.fastForward(46_000);
  await expect(name).toHaveText('');
  await refill.click();
  await expect(name).toHaveText(shift.cases[0]!.name);
  await page.getByRole('button', { name: wrong, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText(t.quirks.werewolf.eatenTitle);
  await expect(name).toHaveText('');
  await expectToFit(page);
  await refill.click();
  await page.getByRole('button', { name: right, exact: true }).click();
  await expect(page.locator('#quirk')).toContainText(t.quirks.werewolf.calmTitle);
  await page.clock.fastForward(100_000);
  await expect(name).toHaveText(shift.cases[0]!.name);
});

test('the shapeshifter tells the story of its disguise, and its own without quirks', async ({
  page,
}) => {
  const code = codeWith('de', (c) => c.species === 'shapeshifter' && c.story > 0);
  const shift = makeShift(code);
  const { id } = REQUESTS[shift.cases[0]!.request]!;
  const storyOf = (species: Species) =>
    (t.ownStories[species] as Partial<Record<RequestId, string>>)[id]!;
  const speech = page.locator('#speech');
  await openCounter(page, { code });
  await expect(speech).toContainText(storyOf(shift.quirks.disguise.as));
  await page.evaluate(() => sessionStorage.clear());
  await openCounter(page, { code, quirks: false });
  await expect(speech).toContainText(storyOf('shapeshifter'));
});

test('a request that only one species makes can be stamped with the rules in the archive', async ({
  page,
}) => {
  const code = codeWith('de', (c) => c.species === 'mermaid' && !!REQUESTS[c.request]!.only);
  const shift = makeShift(code);
  const { id } = REQUESTS[shift.cases[0]!.request]!;
  await openCounter(page, { code, quirks: false });
  await expect(page.locator('#speech')).toContainText(
    t.requests[id].stories[shift.cases[0]!.story]!,
  );
  await stamp(page, solve(shift, 0));
  await expect(page.locator('#message')).toContainText(t.requests[id].title);
  await page.evaluate(() => sessionStorage.clear());
  await openArchive(page, code);
  await openTab(page, 'rules');
  await expect(page.locator('.rules summary', { hasText: t.requests[id].title })).toBeVisible();
});
