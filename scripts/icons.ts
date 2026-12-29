/* Draws the app icons from the drawings of the game: node scripts/icons.ts */
import { chromium } from '@playwright/test';
import { portrait } from '../src/art.ts';

/* size of the picture, edge length of the section of the drawing, transparent corners */
const ICONS = [
  ['icon-192.png', 192, 200, true],
  ['icon-512.png', 512, 200, true],
  /* Phones cut these into their own shape, so more space around the head */
  ['icon-maskable-512.png', 512, 256, false],
  ['apple-touch-icon.png', 180, 210, false],
] as const;

/* A shade stronger than the wall in src/style.css, so that the icon stands out: --tab of the default colours */
const BACKGROUND = '#a3b3a1';

const browser = await chromium.launch();
for (const [name, size, section, round] of ICONS) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  const [x, y] = [160 - section / 2, 118 - section / 2];
  const corner = round ? section * 0.2 : 0;
  await page.setContent(
    `<style>body{margin:0}svg{display:block}</style>
    <svg width="${size}" height="${size}" viewBox="${x} ${y} ${section} ${section}">
      <clipPath id="c"><rect x="${x}" y="${y}" width="${section}" height="${section}" rx="${corner}"/></clipPath>
      <g clip-path="url(#c)">
        <rect x="${x}" y="${y}" width="${section}" height="${section}" fill="${BACKGROUND}"/>
        ${portrait('vampire', 'hardHat')}
      </g>
    </svg>`,
  );
  await page.screenshot({ path: `public/icons/${name}`, omitBackground: true });
}
await browser.close();
