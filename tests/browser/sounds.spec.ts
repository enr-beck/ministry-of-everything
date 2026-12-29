import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { makeShift, solve } from '../../src/shift.ts';
import { codeWith, expectToFit, openCounter, stamp } from './helpers.ts';

/* Each sound has a waveform of its own, so the oscillators tell which one was played */
const WAVES: Record<string, string> = { triangle: 'stamp', sine: 'gong', square: 'fax' };

declare global {
  interface Window {
    waves: OscillatorType[];
  }
}

const listen = (page: Page) =>
  page.addInitScript(() => {
    window.waves = [];
    const create = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      const oscillator = create.call(this);
      /* The waveform is only set after the start */
      queueMicrotask(() => window.waves.push(oscillator.type));
      return oscillator;
    };
  });

/* What was played since the last time, each sound once */
const heard = async (page: Page) => {
  const waves = await page.evaluate(() => window.waves.splice(0));
  return [...new Set(waves.map((x) => WAVES[x]))].sort();
};

/* The second applicant comes with a burning fax machine */
const codeWithFire = () =>
  codeWith('de', (c, { faults }) => faults[1]?.id === 'fire' && c.species !== 'witch');

test('stamp, gong and fax machine can be heard', async ({ page }) => {
  await listen(page);
  const code = codeWithFire();
  const shift = makeShift(code);
  await openCounter(page, { code, quirks: false });
  expect(await heard(page)).toEqual(['gong']);

  /* Nothing is stamped while something is missing */
  await page.locator('#submit').click();
  expect(await heard(page)).toEqual([]);
  const right = solve(shift, 0);
  await stamp(page, { ...right, stamp: (right.stamp + 1) % 3 });
  expect(await heard(page)).toEqual(['stamp']);
  await stamp(page, right);
  await expect(page.locator('#fire')).toBeVisible();
  expect(await heard(page)).toEqual(['fax', 'gong', 'stamp']);

  /* It crackles again after the wrong steps, but not when the fire is out */
  const fire = shift.faults[1]!;
  if (fire.id !== 'fire') throw new Error('no fire');
  const [first, second] = shift.fax[`${fire.lamp}-${fire.symbol}`];
  const grip = (i: number) => page.locator(`[data-grip="${i}"]`).click();
  await grip(second!);
  await grip(first!);
  expect(await heard(page)).toEqual(['fax']);
  await grip(first!);
  await grip(second!);
  await expect(page.locator('#fire')).toBeHidden();
  expect(await heard(page)).toEqual([]);
});

test('the sounds can be turned off, also for the next time', async ({ page }) => {
  await listen(page);
  const code = codeWithFire();
  await openCounter(page, { code, quirks: false });
  const button = page.getByRole('button', { name: LANGUAGES.de.bar.sounds });
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expectToFit(page);
  /* Both buttons are next to each other, on a phone as well */
  const top = async (selector: string) => (await page.locator(selector).boundingBox())!.y;
  expect(Math.abs((await top('#sounds')) - (await top('#counter .leave')))).toBeLessThan(4);
  await heard(page);
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#fire')).toBeVisible();
  expect(await heard(page)).toEqual([]);

  await page.reload();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  /* Turned on again, it plays a sample */
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(await heard(page)).toEqual(['stamp']);
});

test('the game goes on without any audio', async ({ page }) => {
  await page.addInitScript(() => {
    window.AudioContext = class {
      constructor() {
        throw new Error('no audio');
      }
    } as unknown as typeof AudioContext;
  });
  const code = codeWith('de', (c) => c.species !== 'witch');
  await openCounter(page, { code, quirks: false });
  await stamp(page, solve(makeShift(code), 0));
  await expect(page.locator('#case-number')).toHaveText('Fall 2 von 5');
});
