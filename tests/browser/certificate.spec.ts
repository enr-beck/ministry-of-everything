import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { titleOf } from '../../src/certificate.ts';
import { type LanguageId, LANGUAGES } from '../../src/lang/index.ts';
import { makeShift, solve } from '../../src/shift.ts';
import { codeWith, expectToFit, openCounter, stamp } from './helpers.ts';

/* The real server only allows some kinds of pictures, which the server for the tests does not know */
const POLICY = /Content-Security-Policy "([^"]+)"/.exec(
  readFileSync(new URL('../../deploy/setup.sh', import.meta.url), 'utf8'),
)![1]!;
/* Its copy of the page would come without the policy */
test.use({ serviceWorkers: 'block' });
test.beforeEach(({ page }) =>
  page.route('./', async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': POLICY },
    });
  }),
);
/* A blocked picture has no size */
const expectPicture = (page: Page) =>
  expect
    .poll(() => picture(page).evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBe(1080);

const picture = (page: Page) => page.locator('#certificate');

/* Three complaints in the first case, which is the worst grade */
async function fail(page: Page, code: string) {
  const right = solve(makeShift(code), 0);
  for (let i = 0; i < 3; i++) await stamp(page, { ...right, fee: (right.fee + 1) % 4 });
}

/* Without a menu for sharing, as on many computers */
const withoutSharing = (page: Page) =>
  page.addInitScript(() => {
    Object.defineProperty(navigator, 'canShare', { value: undefined });
  });

for (const language of Object.keys(LANGUAGES) as LanguageId[])
  test(`a perfect shift gets the best certificate, which can be saved (${language})`, async ({
    page,
  }) => {
    const t = LANGUAGES[language].certificate;
    await withoutSharing(page);
    const code = await openCounter(page, {
      code: codeWith(language, () => true),
      quirks: false,
      time: 'none',
    });
    const shift = makeShift(code);
    for (let i = 0; i < shift.cases.length; i++) {
      /* The fires are not part of this test */
      await page.evaluate(() => {
        const key = 'ministry-of-everything';
        const state = JSON.parse(sessionStorage.getItem(key)!);
        sessionStorage.setItem(key, JSON.stringify({ ...state, firesOut: [0, 1, 2, 3, 4, 5] }));
      });
      await page.reload();
      await stamp(page, solve(shift, i));
    }
    const { mark, name, sentence, titles } = t.grades[0]!;
    const alt = t.alt(mark, name, titles[titleOf(code)]!, sentence, t.remarks.none);
    await expect(picture(page)).toHaveAttribute('alt', alt);
    await expect(page.locator('#share')).toHaveText(t.save);
    await expectPicture(page);
    await expectToFit(page);

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('#share').click(),
    ]);
    expect(download.suggestedFilename()).toBe(t.file);
    const file = readFileSync(await download.path());
    expect(file.subarray(1, 4).toString()).toBe('PNG');
    expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([1080, 1350]);

    await page.reload();
    await expect(picture(page)).toHaveAttribute('alt', alt);
  });

test('the certificate is shared as a picture where the device can do that', async ({ page }) => {
  const t = LANGUAGES.de.certificate;
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'canShare', { value: () => true });
    Object.defineProperty(navigator, 'share', {
      value: async ({ files }: { files: File[] }) => {
        document.title = files.map((file) => `${file.name} ${file.type}`).join();
        throw new DOMException('closed', 'AbortError');
      },
    });
  });
  let downloads = 0;
  page.on('download', () => downloads++);
  await fail(page, await openCounter(page, { quirks: false }));
  await expect(picture(page)).toHaveAttribute('alt', new RegExp(t.grades[5]!.sentence));
  await expect(picture(page)).toHaveAttribute('alt', new RegExp(t.remarks.answer));
  await expect(page.locator('#share')).toHaveText(t.share);
  await page.locator('#share').click();
  await expect(page).toHaveTitle(`${t.file} image/png`);
  /* Whoever closes the menu does not want the picture either */
  expect(downloads).toBe(0);
});

test('without a network there is a certificate too, and none in the next shift', async ({
  page,
}) => {
  const code = await openCounter(page, { quirks: false });
  await page.context().setOffline(true);
  await fail(page, code);
  await expect(page.locator('#share')).toBeVisible();
  await expectPicture(page);
  await page.locator('#again').click();
  await expect(page.locator('#end')).toBeHidden();
});
