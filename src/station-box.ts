/* What the desks get to see when a fault hits one of them (src/station-faults.ts). */
import type { Desk, Players } from './desks.ts';
import { coin } from './art.ts';
import { jamArt, keyArt, stainArt, stationArt, withPicture } from './fault-art.ts';
import { section, table } from './html.ts';
import { texts } from './i18n.ts';
import { FEES } from './rules.ts';
import {
  isJam,
  type Jam,
  PLATES,
  type StationFault,
  type StationFaults,
  whoIsHit,
} from './station-faults.ts';

/* What the helper has: the list of keys, or the missing piece of the table */
function help(fault: StationFault, stations: StationFaults) {
  const t = texts.stations;
  if (!isJam(fault)) {
    const rows = stations.scrap.map((fee, i) => [stainArt(i) + t.marks[i]!, coin(FEES[fee]!)]);
    return `<div class="scrap">${table(t.tornFees.head, rows)}</div>`;
  }
  const rows = PLATES.map((plate) => {
    const key = stations.keys[plate];
    return [`<b class="plate">${plate}</b>`, keyArt(key) + t.keys[key]!];
  });
  return `<div class="key-list">${table(t.keyHead, rows)}</div>`;
}

/* Tells this desk what is going on. Only redrawn when something has changed, because the room reports
   again and again and a screen reader would read it out each time. */
export function stationBox(
  box: HTMLElement,
  me: Desk | 'counter' | null,
  fault: StationFault | null | undefined,
  stations: StationFaults,
  players: Players,
) {
  const content = () => {
    if (!fault || !me) return '';
    const t = texts.stations;
    const { hit, helper } = whoIsHit(fault, players);
    const words = t[fault];
    const helperName = helper === 'counter' ? t.counter : texts.desks[helper];
    const tell = (text: string) => withPicture(stationArt(fault), words.title, text);
    if (me === hit) return tell(words.own(helperName));
    if (me !== helper) return tell(words.others(helperName));
    const text = isJam(fault) ? t.keyHelp : t.tornFees.help;
    return tell(text(texts.desks[hit])) + help(fault, stations);
  };
  const html = content();
  if (box.dataset.shown === html) return;
  box.dataset.shown = html;
  box.innerHTML = html;
  box.hidden = !html;
}

/* Where the fee would be: the edge with its stain. The cashier has to describe it, only a screen reader says
   what it is. */
export function tornOff(mark: number) {
  const t = texts.stations;
  return `<span class="torn">${stainArt(mark)}<span class="unseen">${t.torn(t.marks[mark]!)}</span></span>`;
}

/* The lock in front of a page. While a wrong key is stuck, no other one can be tried. */
export function lock(fault: Jam, stations: StationFaults, stuck: number | undefined) {
  const t = texts.stations;
  const keys = t.keys.map(
    (key, i) =>
      `<button data-key="${i}" ${stuck === undefined ? '' : 'disabled'}>${keyArt(i)}${key}</button>`,
  );
  return section(
    t[fault].lock,
    `<p class="unseen">${t.lockText}</p><div class="jam ${fault}">${jamArt(fault, stuck)}<p class="plate">${stations.plates[fault]}</p></div>` +
      `<p>${t.keyText}</p><div class="buttons keys">${keys.join('')}</div>` +
      `<p role="status" class="status">${stuck === undefined ? '' : t.stuck}</p>`,
  );
}
