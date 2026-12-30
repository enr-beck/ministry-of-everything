/* The desk of the counter: what is chosen lies on it, and the stamp comes down on the form. */
import { expect, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { REQUESTS } from '../../src/rules.ts';
import { makeShift, newCode, solve } from '../../src/shift.ts';
import { codeWith, contrast, expectToFit, openCounter, stamp } from './helpers.ts';

const { counter, papers, quirks, stamps } = LANGUAGES.de;

test('the chosen fee and paper lie next to the form until the next case', async ({ page }) => {
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  const right = solve(makeShift(code), 0);
  await expect(page.locator('#carbon')).toBeHidden();
  await expect(page.locator('#paid')).toBeEmpty();
  await page.locator('#fee2').check();
  await page.locator('#paper1').check();
  await expect(page.locator('#paid')).toHaveText('13');
  await expect(page.locator('#carbon')).toHaveCSS('background-color', 'rgb(255, 230, 107)');
  await expect(page.locator('#paper-options label')).toHaveText(papers);

  await stamp(page, right);
  await expect(page.locator('#carbon')).toBeHidden();
  await expect(page.locator('#paid')).toBeEmpty();
});

test('the stamp comes down on a copy of the form, and nobody has to wait for it', async ({
  page,
}) => {
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  const shift = makeShift(code);
  const right = solve(shift, 0);
  await stamp(page, { ...right, stamp: (right.stamp + 1) % 3 });
  await expect(page.locator('.stamping.refused .imprint')).toHaveText(
    stamps[(right.stamp + 1) % 3]!,
  );
  await expect(page.locator('#message')).toBeInViewport();
  await expect(page.locator('.stamping')).toHaveCount(0);

  /* Held at the beginning, the copy still shows the first case while the second one is already there */
  await page.addStyleTag({ content: '.stamping, .stamping * { animation-play-state: paused; }' });
  await stamp(page, right);
  await expect(page.locator('.stamping.accepted')).toContainText(shift.cases[0]!.name);
  await expect(page.locator('.stamping .imprint')).toHaveText(stamps[right.stamp]!);
  await expect(page.locator('[data-field=name]')).toHaveText(shift.cases[1]!.name);
  await expectToFit(page);
  await stamp(page, solve(shift, 1));
  await expect(page.locator('#message')).toContainText(counter.right('').slice(0, 10));
  await expect(page.locator('.stamping')).toHaveCount(1);
});

test('without motion there is no stamp in the air', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toContainText('2');
  await expect(page.locator('.stamping')).toHaveCount(0);
});

test('cursed stamps do not give away their meaning by their colour', async ({ page }) => {
  const code = codeWith('de', (c) => c.species === 'witch');
  await openCounter(page, { code });
  const plates = page.locator('#stamp-options .tool b');
  expect((await plates.allTextContents()).sort()).toEqual([...quirks.witch.words].sort());
  const colours = await plates.evaluateAll((all) =>
    all.map((e) => getComputedStyle(e).borderTopColor),
  );
  expect(new Set(colours).size).toBe(1);
});

test('a normal case fits on the screen of a phone, with the bar in one line', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  /* An internship has neither a theme nor faults, and the first case no circular */
  let code: string;
  do code = newCode('de', 2, 'internship');
  while (
    LANGUAGES.de.requests[REQUESTS[makeShift(code).cases[0]!.request]!.id].stories.some(
      (x) => x.length > 120,
    )
  );
  await openCounter(page, { code, quirks: false });
  await expect(page.locator('#submit')).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 360, height: 740 });
  expect((await page.locator('#counter .bar').boundingBox())!.height).toBeLessThan(60);
  await expectToFit(page);
});

test('what stands on the desk is readable', async ({ page }) => {
  await openCounter(page, { quirks: false });
  await page.locator('#submit').click();
  await expect(page.locator('#message')).toHaveText(counter.incomplete);
  /* The wood is a picture, so the text is compared with its colour */
  expect(await contrast(page, '#message', '.desktop')).toBeGreaterThan(4.5);
  for (const area of ['.coin-5', '.coin-13', '.coin-40', '.tool b', '#motto'])
    expect(await contrast(page, area, area), area).toBeGreaterThan(4.5);
});
