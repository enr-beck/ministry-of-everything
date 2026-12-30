/* The drawings of the faults, as SVG text. The text next to them says the same, so that screen readers can skip
   them. The fax machine, the sandwich, the tube post and the boss at the desk are in src/art.ts. */
import { INK as D } from './moods.ts';
import type { FaultId } from './rules.ts';
import type { Jam, StationFault } from './station-faults.ts';

const drawing = (width: number, height: number, content: string, name = '') =>
  `<svg ${name && `class="${name}" `}viewBox="0 0 ${width} ${height}" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;

/* ---------- Keys, in the order of "keys" in src/lang ---------- */

/* The heads of the keys, around 0/0 */
const KEY_HEADS = [
  '<path d="M0 13C-10 6 -15 0 -15 -6A7.500 7.500 0 0 1 0 -8A7.500 7.500 0 0 1 15 -6C15 0 10 6 0 13Z" fill="#ff8c9b"/>',
  '<path d="M0 -16L4.700 -5.500 16 -4.500 7.500 3 10 14 0 8 -10 14 -7.500 3 -16 -4.500 -4.700 -5.500Z" fill="#ffd22e"/>',
  '<path d="M0 0C-6 -4 -9 -16 0 -15C9 -16 6 -4 0 0C4 -7 16 -8 15 1C16 10 5 6 0 0C-5 6 -16 10 -15 1C-16 -8 -4 -7 0 0Z" fill="#59b05f"/>',
  `<path d="M-6 12Q14 4 12 -7Q6 -16 0 -5Q-6 -16 -12 -7Q-14 4 6 12" fill="none" stroke-width="8"/><path d="M-6 12Q14 4 12 -7Q6 -16 0 -5Q-6 -16 -12 -7Q-14 4 6 12" fill="none" stroke="#d9a05b" stroke-width="4"/>`,
];
/* Points down, with the tip at 0/0 */
const key = (kind: number) =>
  `<path d="M-3.500 -36H3.500V0H-3.500V-3H-13V-10H-3.500V-14H-10V-21H-3.500Z" fill="#d5dde3" stroke-width="2.500"/><g transform="translate(0 -46)" stroke-width="2.500">${KEY_HEADS[kind]}</g>`;
export const keyArt = (kind: number) =>
  drawing(36, 68, `<g transform="translate(18 66)">${key(kind)}</g>`, 'key');

/* ---------- Drawer and locker ---------- */

/* The padlock, with a key if a wrong one is stuck in it */
const padlock = (stuck?: number) =>
  `<path d="M-14 2V-14A14 14 0 0 1 14 -14V2" fill="none" stroke-width="13"/><path d="M-14 2V-14A14 14 0 0 1 14 -14V2" fill="none" stroke="#d5dde3" stroke-width="7"/><path d="M-26 0H26V40H-26Z" fill="#ffd22e"/><path d="M12 1.500H24.500V38.500H12Z" fill="#dda50f" stroke="none"/><path d="M-26 0H26V40H-26Z" fill="none"/><path d="M0 14V28" stroke-width="7"/><circle cy="14" r="4"/>${
    stuck === undefined
      ? ''
      : `<g class="stuck-key"><g transform="translate(0 22) rotate(148)">${key(stuck)}</g></g>`
  }`;
const sheet = (x: number, y: number, angle: number) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0H46V52H0Z" fill="#fffaf2"/><path d="M9 12H37M9 21H32" stroke="#2134a6"/></g>`;
const closedDrawer = (y: number) =>
  `<path d="M18 ${y}H302V${y + 38}H18Z" fill="#5d8f7e"/><path d="M34 ${y + 9}H130V${y + 28}H34Z" fill="#fffaf2"/><path d="M226 ${y + 13}H276V${y + 18}Q276 ${y + 26} 266 ${y + 26}H236Q226 ${y + 26} 226 ${y + 18}Z" fill="#d5dde3"/>`;
const JAMS: Record<Jam, (stuck?: number) => string> = {
  /* Hangs askew in its rails, with the files squeezed in between */
  jammedDrawer: (stuck) =>
    `<path d="M-4 -4H324V204H-4Z" fill="#3f6b5c"/>${closedDrawer(8)}${closedDrawer(158)}<path d="M18 54H302V150H18Z" fill="#1d352d"/>${sheet(48, 56, -14)}${sheet(112, 54, 7)}${sheet(196, 62, -9)}${sheet(238, 54, 16)}<g transform="rotate(-4 160 112)"><path d="M10 80H310V146H10Z" fill="#5d8f7e"/><path d="M12 82H308V88H12Z" fill="#86b5a4" stroke="none"/><path d="M196 81L188 94 198 100 191 112" fill="none"/></g><g transform="translate(260 104)">${padlock(stuck)}</g>`,
  /* The door bulges, because far too much is in there */
  jammedLocker: (stuck) =>
    `<path d="M-4 -4H324V204H-4Z" fill="#2d4560"/>${sheet(246, 14, 24)}${sheet(258, 74, -12)}${sheet(244, 128, 18)}<path d="M-4 -4H262Q284 60 270 104Q258 150 276 204H-4Z" fill="#45678a"/><path d="M22 14H246Q264 62 252 104Q242 148 256 188H22Z" fill="#6c90b5"/><path d="M50 32H190M50 45H190M50 58H190" stroke-width="5"/><path d="M4 26H16V52H4ZM4 146H16V172H4Z" fill="#d5dde3"/><g transform="translate(252 104)">${padlock(stuck)}</g>`,
};
/* What it says on the lock is written on top of it, see .jam in src/faults.css */
export const jamArt = (fault: Jam, stuck?: number) => drawing(320, 200, JAMS[fault](stuck));

/* ---------- Table of fees ---------- */

/* In the order of "marks" in src/lang. They differ in shape and not only in colour. */
const STAINS = [
  /* Coffee: the ring of a cup */
  '<circle r="13" cx="20" cy="19" fill="#a5642d" fill-opacity=".25" stroke="#7a4420" stroke-width="5"/><circle cx="37" cy="33" r="2.500" fill="#7a4420" stroke="none"/><circle cx="5" cy="36" r="2" fill="#7a4420" stroke="none"/>',
  /* Tea: the bag is still there */
  `<path d="M4 24Q2 10 16 12Q30 8 36 20Q42 36 26 36Q8 40 4 24Z" fill="#e39a3b" stroke="#b86d18" stroke-width="2"/><path d="M13 17L18 12H25L30 17V32H13Z" fill="#fff0c9" stroke-width="2"/><path d="M15 25H28V30H15Z" fill="#8a4f1c" stroke="none"/><path d="M21 12Q20 3 29 5" fill="none" stroke-width="1.500"/><path d="M29 1H38V9H29Z" fill="#59b05f" stroke-width="1.500"/>`,
  /* Grease: see-through fingerprints */
  '<g stroke="#a99b3c" stroke-width="1.800"><g transform="rotate(-20 13 22)"><ellipse cx="13" cy="22" rx="9" ry="13" fill="#eee08a"/><path d="M8 27V21a5 5 0 0 1 10 0V27M13 21V30" fill="none"/></g><g transform="rotate(14 30 18)"><ellipse cx="30" cy="18" rx="8.500" ry="12" fill="#eee08a"/><path d="M25.500 23V17a4.500 4.500 0 0 1 9 0V23M30 17V26" fill="none"/></g></g>',
  /* Ink: a splash */
  '<path d="M20 4Q23 12 29 9Q35 5 33 13Q31 18 38 20Q42 24 34 25Q29 27 32 33Q33 39 26 34Q21 30 18 37Q14 41 14 34Q14 28 7 31Q1 32 5 26Q11 21 5 17Q2 11 9 13Q16 14 16 7Q17 1 20 4Z" fill="#2134a6" stroke="none"/><circle cx="38" cy="35" r="2.500" fill="#2134a6" stroke="none"/><circle cx="4" cy="6" r="2" fill="#2134a6" stroke="none"/>',
];
export const stainArt = (mark: number) => drawing(42, 42, STAINS[mark]!, 'mark');

/* ---------- Small pictures next to the title ---------- */

const TORN_TABLE = `<path d="M-4 -4H324V204H-4Z" fill="#8c2f3d"/><path d="M26 16H196L184 38 200 58 182 82 198 106 180 130 196 152 186 188H26Z" fill="#fffaf2"/><path d="M42 42H112M42 74H112M42 106H112M42 138H112M42 168H112M130 18V186" stroke="#b9c8e4"/><circle cx="156" cy="42" r="11" fill="#ffd22e"/><circle cx="156" cy="168" r="11" fill="#e79a5f"/><circle cx="172" cy="104" r="17" fill="none" stroke="#7a4420" stroke-width="6"/><g transform="translate(34 22) rotate(9 250 100)"><path d="M196 24H262V150H194L206 130 190 106 208 82 192 58 210 38Z" fill="#fffaf2"/><path d="M212 58H250M212 90H250M212 122H250" stroke="#b9c8e4"/><circle cx="234" cy="74" r="10" fill="#ffd22e"/><circle cx="234" cy="106" r="10" fill="#d5dde3"/></g>`;
export const stationArt = (fault: StationFault) =>
  drawing(320, 200, fault === 'tornFees' ? TORN_TABLE : JAMS[fault](), 'sketch');

const folder = (y: number, x: number, colour: string, eye: string) =>
  `<path d="M${x} ${y}H${x + 40}L${x + 48} ${y + 8}H${x + 150}V${y + 34}H${x}Z" fill="${colour}"/><ellipse cx="${x + 26}" cy="${y + 20}" rx="12" ry="8" fill="#fff"/><circle cx="${x + 26}" cy="${y + 20}" r="5.500" fill="${eye}"/>`;
type Sketched = Extract<FaultId, 'powerCut' | 'intern' | 'boss'>;
const SKETCHES: Record<Sketched, string> = {
  /* The bulb is out, the torch still works */
  powerCut: `<path d="M-4 -4H324V204H-4Z" fill="#1d1a2b" stroke="none"/><path d="M118 118L330 30V210L118 150Z" fill="#ffe67d" stroke="none"/><path d="M34 106H96L122 92V176L96 162H34Q24 162 24 152V116Q24 106 34 106Z" fill="#d8202f"/><path d="M96 106L122 92V176L96 162Z" fill="#d5dde3"/><path d="M50 122H70V132H50Z" fill="#fffaf2"/><path d="M236 -4V52"/><path d="M224 52H248V70H224Z" fill="#69768a"/><path d="M224 70Q204 86 206 106A30 30 0 0 0 266 106Q268 86 248 70Z" fill="#fffaf2"/><path d="M226 104L232 92 M246 104L240 92" /><path d="M228 122L244 110" stroke="#9b8f8a"/>`,
  /* Proud of the pile, and of the cup they have not noticed yet */
  intern: `<path d="M34 204Q36 128 84 126T136 204Z" fill="#2c50e8"/><path d="M70 126L84 146 100 126" fill="#fffaf2"/><path d="M52 74Q52 34 85 34T118 74Q118 126 85 128T52 74Z" fill="#cf8d69"/><path d="M50 76Q42 22 86 22Q128 20 120 74Q114 54 98 50Q76 64 58 56Z" fill="#5b3a1d"/><path d="M66 80Q71 73 76 80M94 80Q99 73 104 80" fill="none"/><path d="M68 96Q85 118 102 96Z" fill="#fff"/>${folder(166, 142, '#ff8c9b', '#e01f2f')}${folder(130, 150, '#ffe67d', '#dda50f')}${folder(94, 140, '#b9ccff', '#2c50e8')}<path d="M212 78Q190 84 184 102Q180 128 190 132Q198 128 198 112Q206 106 208 122Q210 158 218 158Q226 154 222 126Q224 104 238 102L250 92Z" fill="#7a4420"/><g transform="rotate(-68 238 68)"><path d="M218 48H258V92H218Z" fill="#fffaf2"/><path d="M258 56Q274 56 274 69T258 82" fill="none" stroke-width="6"/></g>`,
  /* On the way along the corridor, src/faults.css lets them walk */
  boss: `<path d="M-4 -4H324V176H-4Z" fill="#fbd3d8" stroke="none"/><path d="M-4 172H324V204H-4Z" fill="#a34a3a"/><path d="M214 172V22H292V172Z" fill="#b04f5d"/><path d="M228 42H278V62H228Z" fill="#fffaf2"/><circle cx="226" cy="106" r="4" fill="#ffd22e"/><g class="walking"><path class="leg" d="M92 136L78 184H64" fill="none" stroke-width="13"/><path class="leg other" d="M104 136L118 184H134" fill="none" stroke-width="13"/><path d="M66 146Q62 84 100 82T136 146Z" fill="#33406b"/><path d="M108 82L126 100 122 84Z" fill="#fff"/><path d="M120 92L130 118 120 124Z" fill="#b3182b"/><path d="M66 46Q66 10 100 10T134 46Q136 84 100 86T66 46Z" fill="#eab08c"/><path d="M66 54Q56 42 66 26Q80 34 78 54Z" fill="#8d8590"/><path d="M98 32L114 40M134 32L122 40" stroke-width="5"/><circle cx="108" cy="49" r="9" fill="#dff1ff"/><circle cx="129" cy="49" r="8" fill="#dff1ff"/><circle cx="111" cy="50" r="2"/><circle cx="131" cy="50" r="2"/><path d="M102 70Q112 58 120 65Q130 58 138 68Q128 74 120 70Q110 76 102 70Z" fill="#8d8590" stroke-width="2"/><path d="M92 104Q104 126 140 120" fill="none" stroke-width="15"/><path d="M92 104Q104 126 140 120" fill="none" stroke="#33406b" stroke-width="9"/><path d="M140 106H162V130H140Z" fill="#fffaf2"/><path d="M147 98q-4-6 0-12M156 98q-4-6 0-12" stroke="#9b8f8a" fill="none"/></g>`,
};
/* What has happened, next to a picture of it */
export const withPicture = (picture: string, title: string, text: string) =>
  `<div class="what-happened">${picture}<h2>${title}</h2><p>${text}</p></div>`;
export const faultArt = (fault: Sketched) => drawing(320, 200, SKETCHES[fault], 'sketch');
