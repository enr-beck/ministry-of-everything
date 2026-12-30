/* The picture on the start screen: a row of applicants who wait with their numbers. The sign with the title above
   them is the heading in src/index.html. On a phone, src/style.css shows only the three in the middle. */
import { itemArt, portrait, type PortraitDetails } from './art.ts';
import { HANDS, INK } from './moods.ts';
import type { Hat, Species } from './rules.ts';

/* The figures end where they sit, so everything below is drawn here */
const SEAT = 262;
const FLOOR = 338;
const PITCH = 196;

interface Guest extends PortraitDetails {
  species: Species;
  ticket: number;
  hat?: Hat;
  sleeves?: string;
  legs?: string;
  shoes?: string;
}
/* From left to right */
const GUESTS: readonly Guest[] = [
  { species: 'troll', ticket: 98, sleeves: '#4f351d', legs: '#4f351d', shoes: '#b5ab6b' },
  {
    species: 'robot',
    ticket: 101,
    mood: 'impatient',
    sleeves: '#69768a',
    legs: '#69768a',
    shoes: '#56627a',
  },
  {
    species: 'dwarf',
    ticket: 73,
    mood: 'impatient',
    sleeves: '#3f6b46',
    legs: '#3f6b46',
    shoes: '#5a2f10',
  },
  {
    species: 'vampire',
    ticket: 666,
    hat: 'hardHat',
    sleeves: '#3a2340',
    legs: '#3a2340',
    shoes: '#110b17',
  },
  { species: 'ghost', ticket: 12, sleeves: '#e4e9f8' },
  {
    species: 'dragon',
    ticket: 85,
    mood: 'happy',
    hat: 'flowers',
    sleeves: '#1b6c64',
    legs: '#23857c',
    shoes: '#1b6c64',
  },
  { species: 'mermaid', ticket: 99, float: 'duck' },
];
/* What the board shows. Everybody still has a long time to wait. */
const CALLED = 4;

const number = (x: number, y: number, size: number, value: string | number, colour: string) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" text-anchor="middle" fill="${colour}" font-family="Chivo,sans-serif">${value}</text>`;
const ticketArt = (value: number) =>
  `<path d="M120 210H200V254l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5Z" fill="#fffaf2" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${number(160, 241, 27, value, INK)}`;

const CHAIR = `<path d="M98 278V190Q98 176 112 176H208Q222 176 222 190V278Z" fill="#dda50f"/><rect x="84" y="${SEAT - 4}" width="152" height="18" rx="8" fill="#f5a11c"/>`;
const sleeves = (colour: string) =>
  `<path d="M94 214Q88 244 122 236M226 214Q232 244 198 236" stroke="${colour}" stroke-width="21" stroke-linecap="round" fill="none"/>`;
const hands = (colour: string) =>
  `<g fill="${colour}" stroke="${INK}" stroke-width="2"><circle cx="117" cy="235" r="11"/><circle cx="203" cy="235" r="11"/></g>`;
/* Knees towards us, and the feet on the floor unless the legs are too short */
const legs = (colour: string, shoes: string, end: number) =>
  [134, 186]
    .map(
      (x, i) =>
        `<path d="M${x - 15} ${SEAT}V${end}H${x + 15}V${SEAT}Z" fill="${colour}"/><rect x="${x - 22}" y="${SEAT - 16}" width="44" height="40" rx="17" fill="${colour}" stroke="${INK}" stroke-width="2"/><path d="M${x - 19 - (i ? 0 : 6)} ${end + 14}q0-20 19-20h6q19 0 19 20Z" fill="${shoes}" stroke="${INK}" stroke-width="2"/>`,
    )
    .join('');

function guest(g: Guest) {
  const figure = portrait(g.species, g.hat ?? 'none', g);
  /* She has brought her own seat */
  if (g.species === 'mermaid')
    return `<path d="M92 262l-8 24M228 262l8 24" stroke="#dda50f" stroke-width="13" stroke-linecap="round" transform="translate(0 62)"/><g transform="translate(0 72)">${figure}<g transform="translate(0 10)">${ticketArt(g.ticket)}</g></g>`;
  const dwarf = g.species === 'dwarf';
  const sitting =
    figure +
    (g.legs && g.shoes ? legs(g.legs, g.shoes, dwarf ? 300 : FLOOR) : '') +
    (g.sleeves ? sleeves(g.sleeves) : '') +
    ticketArt(g.ticket) +
    hands(HANDS[g.species]);
  const place = dwarf ? ` transform="translate(32 ${SEAT * 0.2}) scale(.8)"` : '';
  /* The ghost floats above its chair */
  const up = g.species === 'ghost' ? ' transform="translate(0 -14)"' : '';
  return `${CHAIR}<g${place || up}>${sitting}</g>`;
}

const clock = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="34" fill="#fffaf2" stroke="#74291f" stroke-width="7"/><path d="M${x} ${y}V${y - 22}M${x} ${y}L${x + 16} ${y + 10}" stroke="${INK}" stroke-width="5"/>`;
const board = (x: number, y: number) =>
  `<rect x="${x - 58}" y="${y}" width="116" height="60" rx="6" fill="#231a2c" stroke="#74291f" stroke-width="5"/>${number(x, y + 44, 40, String(CALLED).padStart(3, '0'), '#ffd22e')}`;

export function waitingRoom(label: string) {
  const width = 1400;
  const left = (i: number) => width / 2 - 160 + (i - (GUESTS.length - 1) / 2) * PITCH;
  const row = GUESTS.map(
    (g, i) => `<g class="guest" transform="translate(${left(i)})">${guest(g)}</g>`,
  );
  return (
    `<svg viewBox="0 0 ${width} 380" role="img" aria-label="${label}"><path d="M0 316H${width}V380H0Z" fill="#b04f5d"/><path d="M0 308H${width}V320H0Z" fill="#c8626f"/>` +
    `${clock(1276, 72)}${board(left(2) + 160, 40)}` +
    `<path d="M40 284H1180" stroke="#56627a" stroke-width="12"/><path d="M210 284V350M406 284V350M602 284V350M798 284V350M994 284V350M1180 284V350" stroke="#56627a" stroke-width="10" stroke-linecap="round"/>` +
    `${row.join('')}<g transform="translate(${left(4) - 46} 172) scale(.72)">${itemArt('chicken')}<path d="M280 254v14M300 254v14" stroke="#f5a11c" stroke-width="6" stroke-linecap="round"/></g></svg>`
  );
}
