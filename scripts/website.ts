/* Puts everything softcapgames.com shows about the game into dist/website, after npm run build: texts, pictures and
   highlights from the changelogs. It is published with the game, and the website fetches it every night. The format is
   described in the README of softcapgames-website. The service worker does not know these files, players never load them. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { chromium, type Locator, type Page } from '@playwright/test';
import { preview } from 'vite';
import { highlights, parseChangelog } from '../src/changelog.ts';
import { faultArt, stationArt } from '../src/fault-art.ts';
import { type LanguageId, LANGUAGES } from '../src/lang/index.ts';
import { type LevelId, SPECIES } from '../src/rules.ts';
import { type Applicant, makeShift, newCode, solve } from '../src/shift.ts';
import { openArchive, openCounter, openTab, stamp } from '../tests/browser/helpers.ts';
import { texts } from './website-texts.ts';

const OUT = 'dist/website';
const PHONE = { width: 390, height: 780 };
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
/* Silent, because it would complain that there is no room server */
const server = await preview({ preview: { port: 4175, strictPort: true }, logLevel: 'silent' });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

/* The browser turns the pictures into WebP, which is much smaller. */
const converter = await browser.newPage();
async function take(file: string, area: Page | Locator) {
  const png = (await area.screenshot()).toString('base64');
  const { url, width, height } = await converter.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext('2d')!.drawImage(image, 0, 0);
    return {
      url: canvas.toDataURL('image/webp', 0.85),
      width: image.width,
      height: image.height,
    };
  }, png);
  writeFileSync(`${OUT}/${file}.webp`, Buffer.from(url.split(',')[1]!, 'base64'));
  return { file: `${file}.webp`, width, height };
}

/* Always the same codes, so that the pictures only change with the game */
function findCode(language: LanguageId, level: LevelId, fits: (first: Applicant) => boolean) {
  let n = 17;
  const random = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (let tries = 0; tries < 100_000; tries++) {
    const code = newCode(language, 2, level, random);
    if (fits(makeShift(code).cases[0]!)) return code;
  }
  throw new Error(`No shift fits (${language}, ${level})`);
}

async function pageOf(language: LanguageId) {
  const { alt, screens, events, gallery, ...rest } = texts[language];
  const { species: names, fax, faults, stations } = LANGUAGES[language];
  const context = () =>
    browser.newContext({
      baseURL: 'http://localhost:4175/',
      locale: language === 'de' ? 'de-DE' : 'en-GB',
      viewport: PHONE,
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
    });
  const open = async () => (await context()).newPage();
  const ready = (page: Page) =>
    page.evaluate(() => document.fonts.ready.then(() => scrollTo(0, 0)));
  const withCaption = <T extends object>(picture: T, caption: string) => ({
    ...picture,
    alt: caption,
    caption,
  });

  /* Without quirks, everybody can be seen clearly */
  const portrait = async (file: string, code: string) => {
    const page = await open();
    await openCounter(page, { code, quirks: false, time: 'none', level: 'internship' });
    await ready(page);
    const picture = await take(file, page.locator('#window'));
    await page.context().close();
    return picture;
  };
  const witch = findCode(
    language,
    'internship',
    (a) => a.species === 'witch' && a.hat === 'flowers' && a.item === 'chicken',
  );

  const counter = async () => {
    const page = await open();
    await openCounter(page, { code: witch, quirks: false, level: 'internship' });
    await ready(page);
    return take(`counter-${language}`, page);
  };
  const archive = async () => {
    const page = await open();
    await openArchive(page, witch);
    await openTab(page, 'rules');
    await page.locator('.rules summary').nth(5).click();
    await ready(page);
    return take(`archive-${language}`, page);
  };
  const certificate = async () => {
    const page = await open();
    await openCounter(page, { code: witch, quirks: false, time: 'none', level: 'internship' });
    const shift = makeShift(witch);
    for (let i = 0; i < shift.cases.length; i++) await stamp(page, solve(shift, i));
    /* The button appears once the picture is drawn */
    await page.locator('.share').waitFor();
    const picture = page.locator('.certificate');
    await picture.evaluate((image: HTMLImageElement) => image.decode());
    await ready(page);
    return take(`certificate-${language}`, page);
  };

  /* The drawings of the page "How to play", in the format of the small ones next to the title of a fault. Those take the
     place of three of its cards. Whole pixels, so that nothing around them is in the picture. */
  const disruptions = async () => {
    const page = await open();
    await page.goto('how-to-play/');
    await page.addStyleTag({
      content: `#faults { position: absolute; z-index: 9; inset: 0 auto auto 0; display: block }
        #faults .card { border: 0; border-radius: 0 }
        #faults .card > div:last-child { display: none }
        #faults .card > :first-child { display: grid; width: 320px; height: 200px; border: 0; border-radius: 0; background: #ffdf5c }`,
    });
    const drawings = page.locator('#faults > * > :first-child');
    const draw = (i: number, art: string) =>
      drawings.nth(i).evaluate((old, svg) => (old.outerHTML = svg), art);
    await draw(1, faultArt('powerCut'));
    await draw(2, stationArt('jammedDrawer'));
    await draw(4, faultArt('intern'));
    await ready(page);
    const pictures = [];
    for (const [i, id, title] of [
      [0, 'fire', fax.title],
      [1, 'power-cut', faults.powerCut.title],
      [5, 'boss', faults.boss.title],
      [3, 'tube-post', faults.blockedTube.title],
      [4, 'intern', faults.intern.title],
      [2, 'drawer', stations.jammedDrawer.title],
    ] as const)
      pictures.push(withCaption(await take(`${id}-${language}`, drawings.nth(i)), title));
    await page.context().close();
    return pictures;
  };

  const [picture, shownCounter, shownArchive, shownCertificate, shownEvents, portraits] =
    await Promise.all([
      portrait(`window-${language}`, witch),
      counter(),
      archive(),
      certificate(),
      disruptions(),
      Promise.all(
        SPECIES.map(async (species) => {
          const code = findCode(language, 'internship', (a) => a.species === species);
          return withCaption(
            await portrait(`${species.toLowerCase()}-${language}`, code),
            names[species][0],
          );
        }),
      ),
    ]);
  return {
    ...rest,
    picture: { ...picture, alt },
    screens: [
      withCaption(shownCounter, screens.counter),
      withCaption(shownArchive, screens.archive),
      withCaption(shownCertificate, screens.certificate),
    ],
    events: { ...events, pictures: shownEvents },
    gallery: { ...gallery, pictures: portraits },
    highlights: highlights(english, changelogs[language]),
  };
}

const english = readFileSync('CHANGELOG.md', 'utf8');
const changelogs: Record<LanguageId, string> = {
  de: readFileSync('CHANGELOG.de.md', 'utf8'),
  en: english,
};
const [de, en] = await Promise.all([pageOf('de'), pageOf('en')]);
const page = {
  format: 1,
  updated: parseChangelog(english)[0]!.time,
  languages: Object.keys(LANGUAGES),
  de,
  en,
};
writeFileSync(`${OUT}/page.json`, JSON.stringify(page, null, 2) + '\n');
await browser.close();
await server.close();
console.log(`${OUT}: texts, pictures and ${en.highlights.length} highlights`);
