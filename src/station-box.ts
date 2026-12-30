/* What the desks get to see when a fault hits one of them (src/station-faults.ts). */
import type { Desk, Players } from './desks.ts';
import { bold, section, table } from './html.ts';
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
    const rows = stations.scrap.map((fee, i) => [t.marks[i]!, bold(FEES[fee]!)]);
    return table(t.tornFees.head, rows);
  }
  const rows = PLATES.map((plate) => [bold(plate), t.keys[stations.keys[plate]]!]);
  return table(t.keyHead, rows);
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
    const title = `<h2>${words.title}</h2>`;
    if (me === hit) return `${title}<p>${words.own(helperName)}</p>`;
    if (me !== helper) return `${title}<p>${words.others(helperName)}</p>`;
    const text = isJam(fault) ? t.keyHelp : t.tornFees.help;
    return `${title}<p>${text(texts.desks[hit])}</p>${help(fault, stations)}`;
  };
  const html = content();
  if (box.dataset.shown === html) return;
  box.dataset.shown = html;
  box.innerHTML = html;
  box.hidden = !html;
}

/* The lock in front of a page. While a wrong key is stuck, no other one can be tried. */
export function lock(fault: Jam, stations: StationFaults, stuck: boolean) {
  const t = texts.stations;
  const keys = t.keys.map(
    (key, i) => `<button data-key="${i}" ${stuck ? 'disabled' : ''}>${key}</button>`,
  );
  return section(
    t[fault].lock,
    `<p>${t.lockText}</p><p class="plate">${stations.plates[fault]}</p>` +
      `<p>${t.keyText}</p><div class="buttons keys">${keys.join('')}</div>` +
      `<p role="status" class="status">${stuck ? t.stuck : ''}</p>`,
  );
}
