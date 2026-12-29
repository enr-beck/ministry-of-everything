import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { parseChangelog } from '../../src/changelog.ts';
import { COLOURS } from '../../src/colours.ts';
import { LANGUAGES } from '../../src/lang/index.ts';
import { contrast, expectToFit, watchErrors } from './helpers.ts';

const read = (file: string) =>
  parseChangelog(readFileSync(new URL('../../' + file, import.meta.url), 'utf8'));
const versions = { de: read('CHANGELOG.de.md'), en: read('CHANGELOG.md') };
const PAGES = Math.ceil(versions.de.length / 10);
const KEY = 'ministry-of-everything-seen-version';

const details = (page: Page) => page.locator('#versions details');
const open = async (page: Page) => {
  await page.locator('#whats-new').click();
  await expect(page.locator('#changelog')).toBeVisible();
};

test('shows all versions page by page in the chosen language', async ({ page }) => {
  watchErrors(page);
  await page.goto('./');
  for (const language of ['de', 'en'] as const) {
    const all = versions[language];
    const t = LANGUAGES[language].changelog;
    await page.locator('#language').selectOption(language);
    await open(page);
    await expect(page.locator('#changelog h2')).toHaveText(t.title);
    await expect(page.locator('#newer')).toBeDisabled();
    const titles: string[] = [];
    for (let n = 1; n <= PAGES; n++) {
      await expect(page.locator('#page')).toHaveText(t.page(n, PAGES));
      await expect(details(page)).toHaveCount(Math.min(10, all.length - (n - 1) * 10));
      titles.push(...(await page.locator('#versions h4').allTextContents()));
      await expectToFit(page);
      if (n < PAGES) await page.locator('#older').click();
    }
    expect(titles).toEqual(all.map((v) => v.title));
    await expect(page.locator('#older')).toBeDisabled();
    await expect(page.locator('#newer')).toBeFocused();
    await expect(page.locator('#versions')).not.toContainText('github.com');
    await page.locator('#newer').click();
    await expect(page.locator('#page')).toHaveText(t.page(PAGES - 1, PAGES));
    await page.locator('#changelog-back').click();
    await expect(page.locator('#start')).toBeVisible();
    await expect(page.locator('#whats-new')).toBeFocused();
  }
});

test('only the newest version is open at first, the others open by click and keyboard', async ({
  page,
}) => {
  await page.goto('./');
  await open(page);
  await expect(page.locator('#versions details[open]')).toHaveCount(1);
  await expect(details(page).first()).toHaveAttribute('open');
  const second = details(page).nth(1);
  const version = versions.de[1]!;
  await expect(second.locator('li').first()).toBeHidden();
  /* The closed version shows time, number and what kinds of changes there are */
  await expect(second.locator('summary')).toContainText(version.version);
  await expect(second.locator('summary time')).toBeVisible();
  for (const { name } of version.groups)
    await expect(second.locator('summary').getByRole('img', { name })).toBeVisible();
  await second.locator('summary').click();
  await expect(second.locator('li').first()).toBeVisible();
  await expect(second.locator('h5')).toHaveText(version.groups.map((g) => g.name));
  await second.locator('summary').press('Enter');
  await expect(second.locator('li').first()).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(page.locator('#start')).toBeVisible();
});

test('counts unread versions, but none on the very first visit', async ({ page }) => {
  await page.goto('./');
  const count = page.locator('#unread');
  await expect(count).toBeHidden();
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [
    KEY,
    versions.de[3]!.version,
  ] as const);
  await page.reload();
  await expect(count).toHaveText(LANGUAGES.de.changelog.unreadCount(3));
  await expectToFit(page);
  await open(page);
  await expect(page.locator('#versions .fresh')).toHaveCount(3);
  await page.locator('#changelog-back').click();
  await expect(count).toBeHidden();
  await page.reload();
  await expect(count).toBeHidden();
  await open(page);
  await expect(page.locator('#versions .fresh')).toHaveCount(0);
});

test.describe('in another time zone', () => {
  test.use({ timezoneId: 'Pacific/Auckland' });
  test('groups the versions by the day of the player', async ({ page }) => {
    const { today, yesterday } = LANGUAGES.de.changelog;
    const newest = new Date(versions.de[0]!.time);
    const zone = { timeZone: 'Pacific/Auckland' };
    const date = { day: 'numeric', month: 'long', year: 'numeric', ...zone } as const;
    await page.goto('./');
    for (const [days, name] of [
      [0, today],
      [1, yesterday],
      [2, newest.toLocaleDateString('de-DE', date)],
    ] as const) {
      await page.clock.setFixedTime(newest.getTime() + days * 24 * 3600_000);
      await open(page);
      await expect(page.locator('#versions h3').first()).toHaveText(name);
      await expect(page.locator('#versions time').first()).toHaveText(
        newest.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', ...zone }),
      );
      await page.locator('#changelog-back').click();
    }
  });
});

test('is readable in all colours', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [
    KEY,
    versions.de[1]!.version,
  ] as const);
  await page.reload();
  await open(page);
  /* All three kinds, whatever the changelog contains at the moment */
  await page.evaluate(() => {
    const [heading] = document.querySelectorAll('#versions h5');
    for (const kind of ['added', 'changed', 'fixed']) {
      const copy = heading!.cloneNode(true) as Element;
      copy.className = copy.querySelector('.kind')!.id = kind;
      copy.querySelector('.kind')!.className = `kind ${kind}`;
      heading!.after(copy);
    }
  });
  for (const colours of COLOURS) {
    await page.evaluate((k) => (document.documentElement.dataset.colours = k), colours);
    for (const [text, area] of [
      ['#changelog h2', 'body'],
      ['#versions h3', 'body'],
      ['#page', '#pages'],
      ['#newer', '#newer'],
      ['#versions h4', '#versions details'],
      ['#versions li', '#versions details'],
      ['#versions summary b', '#versions summary b'],
      ...['added', 'changed', 'fixed'].flatMap((kind) => [
        [`#versions h5.${kind}`, '#versions details'],
        [`#${kind}`, `#${kind}`],
      ]),
    ] as [string, string][])
      expect(await contrast(page, text, area), `${colours}: ${text}`).toBeGreaterThan(4.5);
  }
});
