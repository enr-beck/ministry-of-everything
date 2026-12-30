import { expect, type Page, test } from '@playwright/test';
import { WebSocket } from 'ws';
import type { Desk, Players, Tab } from '../../src/desks.ts';
import type { LanguageId } from '../../src/lang/index.ts';
import { readServerMessage, ROOM_PATH } from '../../src/room-messages.ts';
import type { LevelId, Result, TimeId } from '../../src/rules.ts';
import { type Applicant, compareVersion, makeShift, newCode, type Shift } from '../../src/shift.ts';

/* From public/softcap-splash.js */
declare global {
  interface Window {
    softCapSplash: { active: boolean };
  }
}

/* Fails the test on any error in the page */
export function watchErrors(page: Page) {
  page.on('pageerror', (e) => {
    throw e;
  });
}

/* A code as a device with another version would make it. Only the version and the check letter differ. */
export function codeFromVersion(version: number) {
  const letters = 'ABDEFHKLMNPRSTUW';
  const start = letters[version & 15]! + newCode('de').slice(1, 5);
  return [...letters].map((x) => start + x).find((code) => compareVersion(code) !== undefined)!;
}

/* A code whose first applicant fits. "fits" also gets the whole shift. */
export function codeWith(language: LanguageId, fits: (first: Applicant, shift: Shift) => boolean) {
  for (;;) {
    const code = newCode(language);
    const shift = makeShift(code);
    if (fits(shift.cases[0]!, shift)) return code;
  }
}

/* Whether the room server knows a room with this code */
const hasRoom = (code: string) =>
  new Promise<boolean>((resolve, reject) => {
    const socket = new WebSocket(`ws://127.0.0.1:18431/${ROOM_PATH}`);
    socket.on('error', reject);
    socket.on('open', () => socket.send(JSON.stringify({ type: 'join', code })));
    socket.on('message', (data) => {
      resolve(readServerMessage(String(data))?.type !== 'none');
      socket.close();
    });
  });

/* A code for a room. All tests share one server, which keeps abandoned rooms for an hour, and there are only
   a few thousand codes of each kind. So every worker has its own ones and skips those it has used. */
export async function freeCode(make: () => string) {
  const { parallelIndex, config } = test.info();
  for (;;) {
    const code = make();
    const sum = [...code].reduce((sum, x) => (sum * 31 + x.charCodeAt(0)) % 65521, 0);
    if (sum % config.workers === parallelIndex && !(await hasRoom(code))) return code;
  }
}

/* Begins the shift with this code instead of a random one */
export async function startShift(page: Page, code?: string) {
  /* The random code must not get a room. After the reload, the page has its connections back. */
  if (code)
    await page.evaluate(() => {
      window.WebSocket = class {
        static OPEN = 1;
        readyState = 0;
        close() {}
      } as unknown as typeof window.WebSocket;
    });
  await page.locator('#counter-form button').click();
  if (!code) return;
  await page.evaluate((c) => {
    const state = JSON.parse(sessionStorage.getItem('ministry-of-everything')!);
    sessionStorage.setItem('ministry-of-everything', JSON.stringify({ ...state, code: c }));
  }, code);
  await page.reload();
}

/* Opens the counter and calls in the first applicant. With a code, that shift is played. */
export async function openCounter(
  page: Page,
  {
    code,
    time = 'normal',
    quirks = true,
    players = 2,
    level = 'clerk',
    room = false,
  }: {
    code?: string;
    time?: TimeId;
    quirks?: boolean;
    players?: Players;
    level?: LevelId;
    room?: boolean;
  } = {},
) {
  watchErrors(page);
  await page.goto('./');
  await page.locator(`#players${players}`).check();
  await page.locator(`#level-${level}`).check();
  await page.locator(`#time-${time}`).check();
  await page.locator('#with-quirks').setChecked(quirks);
  if (room) await page.locator('#with-room').check();
  await startShift(page, code);
  await page.locator('#next').click();
  return (await page.locator('#counter-code').textContent())!;
}

/* With more than two players, a desk has to be chosen */
export async function openArchive(page: Page, code: string, desk?: Desk) {
  watchErrors(page);
  await page.goto('./');
  await page.locator('#code').fill(code.toLowerCase());
  await page.locator('#archive-form button').click();
  if (desk) await page.locator(`[data-desk=${desk}]`).click();
  await expect(page.locator('#folder')).toBeVisible();
}

/* On a phone, some tabs are behind "More" */
export async function openTab(page: Page, name: Tab) {
  const tab = page.locator(`[data-tab=${name}]`);
  if (!(await tab.isVisible())) await page.locator('#more').click();
  await tab.click();
}

/* The tables of a tab, as text */
export async function readTables(page: Page, name: Tab) {
  await openTab(page, name);
  return page
    .locator('#folder table')
    .evaluateAll((tables: HTMLTableElement[]) =>
      tables.map((t) =>
        [...t.tBodies[0]!.rows].map((r) => [...r.cells].map((c) => c.textContent.trim())),
      ),
    );
}

/* Pulls both levers of the blocked tube post. "helper" is the page of whoever helps the counter. */
export async function clearTube(page: Page, helper: Page) {
  await openTab(helper, 'fax');
  await helper.locator('[data-do=pull]').click();
  await page.locator('#fault [data-do=pull]').click();
  const pressure = (await helper.locator('#folder .status b').textContent())!;
  await page.locator('#pressure').fill(pressure);
  await page.locator('#pressure-form button').click();
}

/* Does without the seal if the case needs one from another desk, see tube-post.spec.ts for how it should be */
async function skipSeal(page: Page) {
  const send = page.locator('#post [data-do=send]');
  if (!(await send.isVisible())) return;
  await send.click();
  await page.locator('#post [data-do=recall]').click();
}

export async function stamp(page: Page, { stamp, fee, paper }: Result) {
  await skipSeal(page);
  await page.locator(`#stamp${stamp}`).check();
  await page.locator(`#fee${fee}`).check();
  await page.locator(`#paper${paper}`).check();
  await page.locator('#submit').click();
}

/* Nothing may widen the page or stick out of its button */
export async function expectToFit(page: Page) {
  const problems = await page.evaluate(() => {
    const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const cut = [...document.querySelectorAll<HTMLElement>('button, .opt label')]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1)
      .map((e) => e.textContent);
    return { wide, cut };
  });
  expect(problems).toEqual({ wide: 0, cut: [] });
}

/* Contrast between the text of an element and the area behind it, as in WCAG */
export const contrast = (page: Page, text: string, area: string) =>
  page.evaluate(
    ([a, b]) => {
      const light = (selector: string, property: 'color' | 'backgroundColor') => {
        const colour = getComputedStyle(document.querySelector(selector)!)[property];
        const [red, green, blue] = colour.match(/[\d.]+/g)!.map((x) => {
          const c = Number(x) / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        }) as [number, number, number];
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05;
      };
      const [x, y] = [light(a, 'color'), light(b, 'backgroundColor')];
      return Math.max(x, y) / Math.min(x, y);
    },
    [text, area] as const,
  );
