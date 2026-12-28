import { expect } from '@playwright/test';
import { makeShift, newCode } from '../../src/shift.js';

/* Fails the test on any error in the page */
export function watchErrors(page) {
  page.on('pageerror', (e) => {
    throw e;
  });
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
export async function openCounter(page, { code, clock = true, quirks = true, players = 2 } = {}) {
  watchErrors(page);
  await page.goto('./');
  await page.locator(`#players${players}`).check();
  if (!clock) await page.locator('#minutes0').check();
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
