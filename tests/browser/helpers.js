import { expect } from '@playwright/test';
import { compareVersion, makeShift, newCode } from '../../src/shift.js';

/* Fails the test on any error in the page */
export function watchErrors(page) {
  page.on('pageerror', (e) => {
    throw e;
  });
}

/* A code as a device with another version would make it. Only the version and the check letter differ. */
export function codeFromVersion(version) {
  const letters = 'ABDEFHKLMNPRSTUW';
  const start = letters[version & 15] + newCode('de').slice(1, 5);
  return [...letters].map((x) => start + x).find((code) => compareVersion(code) !== undefined);
}

/* A code whose first applicant fits. "fits" also gets the whole shift. */
export function codeWith(language, fits) {
  for (;;) {
    const code = newCode(language);
    const shift = makeShift(code);
    if (fits(shift.cases[0], shift)) return code;
  }
}

/* Opens the counter and calls in the first applicant. With a code, that shift is played. */
export async function openCounter(
  page,
  { code, clock = true, quirks = true, players = 2, level = 'clerk' } = {},
) {
  watchErrors(page);
  await page.goto('./');
  await page.locator(`#players${players}`).check();
  await page.locator(`#level-${level}`).check();
  await page.locator('#with-clock').setChecked(clock);
  await page.locator('#with-quirks').setChecked(quirks);
  await page.locator('#counter-form button').click();
  if (code) {
    await page.evaluate((c) => {
      const state = JSON.parse(sessionStorage.getItem('ministry-of-everything'));
      sessionStorage.setItem('ministry-of-everything', JSON.stringify({ ...state, code: c }));
    }, code);
    await page.reload();
  }
  await page.locator('#next').click();
  return page.locator('#counter-code').textContent();
}

/* With more than two players, a desk has to be chosen */
export async function openArchive(page, code, desk) {
  watchErrors(page);
  await page.goto('./');
  await page.locator('#code').fill(code.toLowerCase());
  await page.locator('#archive-form button').click();
  if (desk) await page.locator(`[data-desk=${desk}]`).click();
  await expect(page.locator('#folder')).toBeVisible();
}

export const openTab = (page, name) => page.locator(`[data-tab=${name}]`).click();

/* The tables of a tab, as text */
export async function readTables(page, name) {
  await openTab(page, name);
  return page
    .locator('#folder table')
    .evaluateAll((tables) =>
      tables.map((t) =>
        [...t.tBodies[0].rows].map((r) => [...r.cells].map((c) => c.textContent.trim())),
      ),
    );
}

export async function stamp(page, { stamp, fee, paper }) {
  await page.locator(`#stamp${stamp}`).check();
  await page.locator(`#fee${fee}`).check();
  await page.locator(`#paper${paper}`).check();
  await page.locator('#submit').click();
}

/* Nothing may widen the page or stick out of its button */
export async function expectToFit(page) {
  const problems = await page.evaluate(() => {
    const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const cut = [...document.querySelectorAll('button, .opt label')]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1)
      .map((e) => e.textContent);
    return { wide, cut };
  });
  expect(problems).toEqual({ wide: 0, cut: [] });
}

/* Contrast between the text of an element and the area behind it, as in WCAG */
export const contrast = (page, text, area) =>
  page.evaluate(
    ([a, b]) => {
      const light = (selector, property) => {
        const colour = getComputedStyle(document.querySelector(selector))[property];
        const [red, green, blue] = colour.match(/[\d.]+/g).map((x) => {
          const c = x / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05;
      };
      const [x, y] = [light(a, 'color'), light(b, 'backgroundColor')];
      return Math.max(x, y) / Math.min(x, y);
    },
    [text, area],
  );
