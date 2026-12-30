/* The applicants come in, get impatient and react to the stamp. None of it holds up the game. */
import { expect, test } from '@playwright/test';
import { APPROVED, IMPATIENT_SECONDS, REJECTED } from '../../src/rules.ts';
import { makeShift, solve } from '../../src/shift.ts';
import { codeWith, openCounter, stamp } from './helpers.ts';

const PAUSED = '.reaction, .reaction * { animation-play-state: paused !important; }';

for (const [name, answer, mood] of [
  ['delighted', APPROVED, 'happy'],
  ['offended', REJECTED, 'angry'],
] as const)
  test(`somebody is ${name} by the stamp, while the next one is already there`, async ({
    page,
  }) => {
    const code = codeWith(
      'de',
      (c, shift) => solve(shift, 0).stamp === answer && shift.faults[1]?.id !== 'powerCut',
    );
    await openCounter(page, { code, quirks: false });
    await page.addStyleTag({ content: PAUSED });
    const shift = makeShift(code);
    await stamp(page, solve(shift, 0));
    await expect(page.locator(`.reaction .${mood}`)).toHaveCount(1);
    await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
    await expect(page.locator('#window .figure')).toHaveClass(/calm/);
  });

test('a wrong stamp makes them angry for a moment, and then they are still there', async ({
  page,
}) => {
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  const right = solve(makeShift(code), 0);
  await expect(page.locator('.entering')).toHaveCount(0);
  const before = await page.locator('#window').innerHTML();
  await stamp(page, { ...right, fee: (right.fee + 1) % 4 });
  await expect(page.locator('.reaction .angry')).toHaveCount(1);
  await expect(page.locator('.reaction')).toHaveCount(0);
  expect(await page.locator('#window').innerHTML()).toBe(before);
});

test('whoever waits for long drums on the counter, and the next one is calm again', async ({
  page,
}) => {
  await page.clock.install();
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  const drumming = page.locator('#window .drumming');
  await page.clock.fastForward((IMPATIENT_SECONDS - 5) * 1000);
  await expect(drumming).toHaveCount(0);
  await page.clock.fastForward(7000);
  await expect(drumming).toHaveCount(1);
  await page.reload();
  await expect(drumming).toHaveCount(1);
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await expect(drumming).toHaveCount(0);
});

test('without motion they neither come in nor react', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const code = await openCounter(page, { quirks: false, level: 'internship' });
  await expect(page.locator('.entering')).toHaveCount(0);
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2/5');
  await expect(page.locator('.reaction, .entering')).toHaveCount(0);
  await expect(page.locator('#window .eyes-open').first()).toHaveCSS('animation-name', 'none');
});
