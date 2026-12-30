/* What makes the applicants come alive: their faces in each mood, and what happens around them.
   Only eyes, brows and mouths change. Teeth, noses, hats, items and whatever else the rules or the archive need
   are drawn in art.ts and look the same in every mood. */
import type { Species } from './rules.ts';

export const MOODS = ['calm', 'impatient', 'happy', 'angry'] as const;
export type Mood = (typeof MOODS)[number];
type Look = Mood | 'blink';
type Place = readonly [x: number, y: number];

export const INK = '#2a1014';
const line = (path: string, width: number, colour = INK) =>
  `<path d="${path}" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
const shapes = (places: readonly Place[], draw: (x: number, y: number, i: number) => string) =>
  places.map(([x, y], i) => draw(x, y, i)).join('');

/* Where the eyes of each species are, also for the coloured ones in art.ts */
export const EYE_PLACES: Record<Species, readonly Place[]> = {
  vampire: [
    [142, 132],
    [178, 132],
  ],
  ghost: [
    [140, 136],
    [180, 136],
  ],
  robot: [
    [137, 119],
    [181, 119],
  ],
  witch: [
    [142, 126],
    [180, 126],
  ],
  dwarf: [
    [142, 116],
    [178, 116],
  ],
  alien: [
    [128, 132],
    [160, 120],
    [192, 132],
  ],
  dragon: [
    [138, 118],
    [182, 118],
  ],
  troll: [
    [140, 128],
    [180, 128],
  ],
  shapeshifter: [
    [140, 128],
    [182, 124],
  ],
  medusa: [
    [143, 122],
    [177, 122],
  ],
  mermaid: [
    [142, 130],
    [178, 132],
  ],
  werewolf: [
    [138, 122],
    [182, 122],
  ],
};

/* ---------- Eyes ---------- */

const happyEyes = (places: readonly Place[], size = 8) =>
  shapes(places, (x, y) => line(`M${x - size} ${y + 3}Q${x} ${y - 9} ${x + size} ${y + 3}`, 4.5));
const closedEyes = (places: readonly Place[], size = 7) =>
  shapes(places, (x, y) => line(`M${x - size} ${y}Q${x} ${y + 6} ${x + size} ${y}`, 4));

/* Black dots. Whoever is impatient looks at the clock. */
const dots =
  (r = 5) =>
  (look: Look, places: readonly Place[]) => {
    if (look === 'happy') return happyEyes(places);
    if (look === 'blink') return closedEyes(places);
    if (look === 'angry') return shapes(places, (x, y) => line(`M${x - 7} ${y + 1}H${x + 7}`, 5));
    const [right, up] = look === 'impatient' ? [4, 3] : [0, 0];
    return shapes(
      places,
      (x, y) => `<circle cx="${x + right}" cy="${y - up}" r="${r}" fill="${INK}"/>`,
    );
  };

/* Large eyes with a lid in the colour of the skin */
interface LargeEyes {
  size: readonly Place[];
  white: readonly string[];
  lid: string;
  pupil: (x: number, y: number, i: number) => string;
}
const large =
  ({ size, white, lid, pupil }: LargeEyes) =>
  (look: Look, places: readonly Place[]) => {
    if (look === 'happy') return happyEyes(places, 10);
    return shapes(places, (x, y, i) => {
      const [rx, ry] = size[i % size.length]!;
      const ball = (fill: string) =>
        `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
      if (look === 'blink')
        return ball(lid) + line(`M${x - rx} ${y + 2}Q${x} ${y + ry} ${x + rx} ${y + 2}`, 3);
      const eye = ball(white[i % white.length]!);
      if (look !== 'impatient') return eye + pupil(x, y, i);
      const half = `<path d="M${x - rx} ${y - 1}A${rx} ${ry} 0 0 1 ${x + rx} ${y - 1}Z" fill="${lid}" stroke="${INK}" stroke-width="3"/>`;
      return eye + pupil(x + rx / 3, y + 1, i) + half;
    });
  };
const round =
  (r: number, colour = INK) =>
  (x: number, y: number) =>
    `<circle cx="${x + 1}" cy="${y + 2}" r="${r}" fill="${colour}"/>`;

const slit = (width: number, height: number) => (x: number, y: number) =>
  `<path d="M${x} ${y - height}V${y + height}" stroke="${INK}" stroke-width="${width}"/>`;

/* The eyes of the robot are two small screens */
const SCREENS: Record<Look, [colour: string, sign: string, width: number]> = {
  calm: ['#ffe26a', '', 0],
  blink: ['#56627a', 'M5 11H21', 3.5],
  impatient: ['#ffe26a', 'M5.500 11h.01M13 11h.01M20.500 11h.01', 5],
  happy: ['#a9e6b8', 'M5 15Q13 2 21 15', 4],
  angry: ['#ff9a9a', 'M7 5L19 17M19 5L7 17', 4],
};
const screens = (look: Look, places: readonly Place[]) => {
  const [colour, sign, width] = SCREENS[look];
  return shapes(
    places,
    (x, y) =>
      `<g transform="translate(${x - 13} ${y - 11})"><rect width="26" height="22" fill="${colour}" stroke="${INK}" stroke-width="3"/>${sign && line(sign, width)}</g>`,
  );
};

const ghostEyes = (look: Look, places: readonly Place[]) => {
  if (look === 'happy') return happyEyes(places, 11);
  if (look === 'blink') return closedEyes(places, 9);
  const right = look === 'impatient' ? 5 : 0;
  const ry = { calm: 14, impatient: 8, angry: 11 }[look];
  return shapes(
    places,
    (x, y) => `<ellipse cx="${x + right}" cy="${y}" rx="9" ry="${ry}" fill="${INK}"/>`,
  );
};

const EYES: Record<Species, (look: Look, places: readonly Place[]) => string> = {
  vampire: dots(),
  witch: dots(),
  dwarf: dots(),
  mermaid: dots(),
  troll: dots(6),
  ghost: ghostEyes,
  robot: screens,
  alien: large({
    size: [
      [14, 14],
      [15, 15],
      [14, 14],
    ],
    white: ['#fff'],
    lid: '#7a55b8',
    pupil: round(6),
  }),
  dragon: large({ size: [[11, 12]], white: ['#ffe26a'], lid: '#23857c', pupil: slit(5, 9) }),
  shapeshifter: large({
    size: [
      [15, 15],
      [9, 6],
    ],
    white: ['#fff', '#ffe26a'],
    lid: '#a19aaf',
    pupil: (x, y, i) => (i ? slit(3, 5)(x, y) : round(6)(x, y)),
  }),
  medusa: large({ size: [[12, 8]], white: ['#fff'], lid: '#b98a4e', pupil: round(4, '#23857c') }),
  werewolf: large({ size: [[9, 7]], white: ['#ffd22e'], lid: '#7b5a3c', pupil: round(3) }),
};

/* ---------- Brows and mouths ---------- */

interface Brows {
  calm: string;
  colour?: string;
  width?: number;
  /* Above the eyes */
  up?: number;
}
const BROWS: Record<Species, Brows> = {
  vampire: { calm: 'M132 122L150 126M188 122L170 126' },
  ghost: { calm: '', up: 21 },
  robot: { calm: '', up: 17 },
  witch: { calm: '' },
  dwarf: { calm: 'M130 104L150 108M190 104L170 108', colour: '#a04c14', width: 7 },
  alien: { calm: '', up: 20 },
  dragon: { calm: '', up: 17, width: 5 },
  troll: { calm: 'M122 110Q160 96 198 110', colour: '#4d3a1c', width: 9 },
  shapeshifter: { calm: '', up: 19 },
  medusa: { calm: 'M128 110L152 114M192 110L168 114' },
  mermaid: { calm: 'M134 122l-6-4M186 124l6-4', width: 3 },
  werewolf: { calm: 'M124 108L150 116M196 108L170 116', width: 5, up: 13 },
};
const TROLL_BROWS: Partial<Record<Mood, string>> = {
  happy: 'M122 106Q160 86 198 106',
  angry: 'M122 102L160 114 198 102',
};

function brows(species: Species, mood: Mood) {
  const { calm, colour, width = 4, up = 11 } = BROWS[species];
  if (species === 'troll') return line(TROLL_BROWS[mood] ?? calm, width, colour);
  /* The robot says it all with its screens */
  if (mood === 'calm' || species === 'robot') return calm && line(calm, width, colour);
  const places = EYE_PLACES[species];
  const middle = 160;
  return shapes(places, (x, y) => {
    const top = y - up;
    /* The third eye of the alien */
    if (x === middle) return mood === 'angry' ? line(`M${x - 9} ${top}H${x + 9}`, width) : '';
    const side = Math.sign(middle - x);
    const [outer, inner] = [x - 10 * side, x + 9 * side];
    if (mood === 'happy')
      return line(`M${outer} ${top}Q${x} ${top - 8} ${inner} ${top - 1}`, width, colour);
    if (mood === 'angry') return line(`M${outer} ${top - 5}L${inner} ${top + 5}`, width, colour);
    const raised = side < 0 ? 5 : 0;
    return line(`M${outer} ${top - raised}L${inner} ${top + 1 - raised / 2}`, width, colour);
  });
}

/* Middle and half of the width */
const MOUTHS: Record<Species, [x: number, y: number, half: number, calm: string]> = {
  vampire: [160, 162, 22, line('M138 160Q160 172 182 160', 3)],
  ghost: [160, 174, 13, `<ellipse cx="160" cy="174" rx="10" ry="13" fill="${INK}"/>`],
  robot: [160, 158, 30, ''],
  witch: [165, 173, 15, line('M150 172Q166 178 180 166', 3)],
  dwarf: [160, 158, 14, line('M146 158Q160 166 174 158', 4)],
  alien: [160, 164, 13, line('M150 164Q160 170 170 164', 3)],
  dragon: [160, 176, 36, line('M122 176Q160 190 198 176', 3)],
  troll: [160, 170, 26, line('M134 170Q160 182 186 170', 4)],
  shapeshifter: [161, 164, 23, line('M138 166Q150 158 160 166T184 162', 3)],
  medusa: [160, 163, 15, '<path d="M145 162Q160 156 175 162Q160 174 145 162Z" fill="#b3182b"/>'],
  mermaid: [160, 159, 12, line('M148 158Q160 168 172 158', 3)],
  werewolf: [160, 161, 24, line('M136 160Q160 176 184 160', 3)],
};
const GRILLE: Record<Mood, string> = {
  calm: `<path d="M130 148H190V168H130ZM145 148v20M160 148v20M175 148v20" stroke="${INK}" stroke-width="3" fill="#56627a"/>`,
  impatient: `<path d="M130 148H190V168H130ZM145 148v20M160 148v20M175 148v20" stroke="${INK}" stroke-width="3" fill="#c98f0c"/>`,
  happy: `<path d="M128 146H192Q190 174 160 174T128 146Z" fill="#a9e6b8" stroke="${INK}" stroke-width="3"/><path d="M145 146v25M160 146v28M175 146v25" stroke="${INK}" stroke-width="3"/>`,
  angry: `<path d="M130 148H190V168H130Z" fill="#56627a" stroke="${INK}" stroke-width="3"/>${line('M134 162l8-8 8 8 10-8 8 8 9-8 9 8', 3, '#ff9a9a')}`,
};

function mouth(species: Species, mood: Mood) {
  if (species === 'robot') return GRILLE[mood];
  const [x, y, half, calm] = MOUTHS[species];
  const [left, right] = [x - half, x + half];
  if (mood === 'impatient') return line(`M${left + 2} ${y + 3}L${right} ${y - 2}`, 3.5);
  if (mood === 'angry') return line(`M${left} ${y + 7}Q${x} ${y - 9} ${right} ${y + 7}`, 3.5);
  if (mood === 'calm') return calm;
  const deep = y + Math.min(half, 18);
  return `<path d="M${left} ${y - 4}Q${x} ${y + 4} ${right} ${y - 4}Q${right - 2} ${deep} ${x} ${deep}T${left} ${y - 4}Z" fill="#8c1022" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
}

/* Eyes, brows and mouth. The closed eyes are only shown by src/moods.css, for a moment every few seconds. */
export function face(species: Species, mood: Mood, blinks: boolean) {
  const places = EYE_PLACES[species];
  const eyes = EYES[species](mood, places);
  const both = blinks
    ? `<g class="eyes-open">${eyes}</g><g class="eyes-closed" visibility="hidden">${EYES[species]('blink', places)}</g>`
    : eyes;
  return both + brows(species, mood) + mouth(species, mood);
}

/* ---------- The body, and what happens around it ---------- */

const puff = (x: number, y: number, r: number, colour = '#fffaf2') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" stroke="#b9a9ad" stroke-width="2"/>`;
const heart = (x: number, y: number, size: number, colour = '#e01f2f') =>
  `<path transform="translate(${x} ${y}) scale(${size})" d="M0 6C-14-6-6-14 0-6C6-14 14-6 0 6Z" fill="${colour}" stroke="${INK}" stroke-width="1.500"/>`;
const star = (x: number, y: number, size: number) =>
  `<path transform="translate(${x} ${y}) scale(${size})" d="M0-10L3-3 10 0 3 3 0 10-3 3-10 0-3-3Z" fill="#ffd22e" stroke="${INK}" stroke-width="1.500"/>`;
const bat = (x: number, y: number, size: number, angle: number) =>
  `<path transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" d="M0-3L-3-8-4-3Q-14-12-24-4Q-17-3-16 4Q-10 0-6 4Q-2 5 0 9Q2 5 6 4Q10 0 16 4Q17-3 24-4Q14-12 4-3L3-8Z" fill="#231326"/>`;
const bubble = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#dff1ff" fill-opacity=".8" stroke="#4aa8d8" stroke-width="2"/><path d="M${x - r / 2} ${y - r / 4}q${r / 6}-${r / 3} ${r / 2}-${r / 3}" stroke="#fff" stroke-width="2" fill="none"/>`;
const flame = (x: number, y: number, angle: number) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0Q-18-14-12-34Q-6-26-4-30Q-6-46 6-58Q6-42 14-34Q22-14 0 0Z" fill="#e8452c" stroke="${INK}" stroke-width="2"/><path d="M0-2Q-9-12-4-22Q0-18 2-28Q14-14 0-2Z" fill="#ffd22e"/></g>`;
const NOTE = `<g transform="translate(94 44)"><path d="M0 14V-6L14-10V10" stroke="${INK}" stroke-width="4" fill="none"/><ellipse cx="-4" cy="15" rx="6" ry="4.500" fill="${INK}"/><ellipse cx="10" cy="11" rx="6" ry="4.500" fill="${INK}"/></g>`;
const CLOUD = `<g transform="translate(222 40) scale(.8)"><path d="M-34 10Q-48 8-42-6Q-34-16-24-10Q-16-28 2-22Q18-26 24-10Q42-12 40 4Q36 12 24 10Z" fill="#56627a" stroke="${INK}" stroke-width="2.500"/><path d="M4 8L-6 26H3L-3 42L16 20H7L14 8Z" fill="#ffd22e" stroke="${INK}" stroke-width="2"/></g>`;
const SPARKS = `<path d="M106 62l-14 8 10 4-14 10M222 60l14 6-9 5 14 9" stroke="#ffd22e" stroke-width="5" fill="none" stroke-linejoin="round"/>`;

const HAPPY = heart(100, 96, 1.1) + heart(228, 112, 0.9) + star(236, 84, 0.9);
const EFFECTS: Record<'happy' | 'angry', Partial<Record<Species, string>>> = {
  happy: {
    vampire: bat(102, 62, 0.9, -14) + bat(230, 108, 0.75, 12) + heart(104, 104, 1),
    dragon:
      heart(92, 112, 1.5, '#fffaf2') +
      heart(78, 82, 1.9, '#fffaf2') +
      heart(238, 112, 1.7, '#fffaf2'),
    robot: NOTE + heart(236, 108, 1.3) + star(242, 136, 0.9),
    mermaid: bubble(92, 112, 9) + bubble(82, 84, 13) + bubble(232, 96, 11) + bubble(244, 124, 7),
  },
  angry: {
    dragon: flame(112, 164, -72) + flame(208, 164, 72),
    robot:
      SPARKS +
      puff(90, 122, 9, '#dcd3cd') +
      puff(78, 104, 13, '#dcd3cd') +
      puff(238, 116, 9, '#dcd3cd') +
      puff(252, 128, 12, '#dcd3cd'),
  },
};
export const effects = (species: Species, mood: Mood) =>
  mood === 'happy'
    ? (EFFECTS.happy[species] ?? HAPPY)
    : mood === 'angry'
      ? (EFFECTS.angry[species] ?? CLOUD)
      : '';

export const POSES: Record<Mood, string> = {
  calm: '',
  impatient: 'rotate(2 160 262)',
  happy: 'translate(0 -8)',
  angry: 'rotate(-7 160 262) translate(-2 12)',
};

/* Next to the clock on the wall */
export const TICKING = line('M247 44l-9-7M243 62h-11M250 97l-8 7', 4.5, '#b3182b');

/* Fingers that drum on the counter */
export const drumming = (colour: string) =>
  `<g class="drumming" stroke="${INK}" stroke-width="2.500" fill="${colour}"><path d="M92 254V236Q92 222 108 222H132Q146 222 146 236V244H92Z"/>${[
    [92, 234],
    [106, 229],
    [120, 230],
    [134, 235],
  ]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="13" height="26" rx="6.500"/>`)
    .join('')}</g>`;
export const HANDS: Record<Species, string> = {
  vampire: '#efe6ee',
  ghost: '#fff',
  robot: '#b9c3cf',
  witch: '#8fb850',
  dwarf: '#eab08c',
  alien: '#9d78d8',
  dragon: '#35a99d',
  troll: '#b5ab6b',
  shapeshifter: '#c3bdce',
  medusa: '#d9ab6c',
  mermaid: '#f8cdb2',
  werewolf: '#94704d',
};
