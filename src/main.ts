import { openArchive } from './archive.ts';
import { fillColourMenu } from './colours.ts';
import { newCounter, openCounter } from './counter.ts';
import type { Players } from './desks.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.ts';
import { startServiceWorker, version } from './pwa.ts';
import { hasRooms, newKey, type NextSeat } from './room.ts';
import {
  chosenFeatures,
  rememberFeatures,
  ROOM_FEATURES,
  type RoomFeature,
} from './room-features.ts';
import { type Level, type LevelId, LEVELS, minutesFor, type TimeId, TIMES } from './rules.ts';
import { $, leave, savedState, state } from './session.ts';
import { compareVersion, newCode, readCode } from './shift.ts';
import { waitingRoom } from './waiting-room.ts';
import { drawUnread } from './whats-new.ts';

const chosenLevel = () =>
  (document.querySelector<HTMLInputElement>('[name=level]:checked')?.value ?? 'clerk') as LevelId;

function drawLevels() {
  const chosen = chosenLevel();
  $('levels').innerHTML = (Object.entries(LEVELS) as [LevelId, Level][])
    .map(([k, { cases }]) => {
      const { name, text } = texts.start.levels[k];
      return `<label><input type="radio" name="level" id="level-${k}" value="${k}" ${k === chosen ? 'checked' : ''}><span><b>${name}</b><br>${text(cases)}</span></label>`;
    })
    .join('');
}

/* The minutes depend on the level */
function drawTimes() {
  const chosen = document.querySelector<HTMLInputElement>('[name=time]:checked')?.value ?? 'normal';
  $('times').innerHTML = (Object.keys(TIMES) as TimeId[])
    .map((k) => {
      const minutes = minutesFor(chosenLevel(), k);
      return `<label><input type="radio" name="time" id="time-${k}" value="${k}" ${k === chosen ? 'checked' : ''}><span>${texts.start.times[k]}${minutes ? `<br><small>${texts.start.minutes(minutes)}</small>` : ''}</span></label>`;
    })
    .join('');
}

const checkedFeatures = () =>
  [...$('room-features').querySelectorAll<HTMLInputElement>('input:checked')].map(
    (input) => input.value as RoomFeature,
  );

function drawFeatures() {
  const on = chosenFeatures();
  $('feature-list').innerHTML = ROOM_FEATURES.map((k) => {
    const { name, text } = texts.start.roomFeatures[k];
    return `<label><input type="checkbox" id="feature-${k}" value="${k}" ${on.includes(k) ? 'checked' : ''}><span><b>${name}</b><br>${text}</span></label>`;
  }).join('');
}

/* Only matters once the devices are connected */
function showFeatures() {
  $('room-features').hidden = !$<HTMLInputElement>('with-room').checked;
}
$('with-room').onchange = showFeatures;
$('feature-list').onchange = () => rememberFeatures(checkedFeatures());

function drawStart() {
  $<HTMLSelectElement>('language').value = language;
  fillColourMenu($<HTMLSelectElement>('colours'), texts.colours);
  $('hours').innerHTML = texts.start.hours
    .map(([day, open]) => `<div><dt>${day}</dt><dd>${open}</dd></div>`)
    .join('');
  drawLevels();
  drawTimes();
  drawFeatures();
  showFeatures();
  drawUnread();
  $('code-error').textContent = '';
  hasRooms().then((found) => {
    $('room-option').hidden = !found;
  });
  $('version').textContent = version && texts.start.version(version.slice(0, 4));
  $('picture').innerHTML = waitingRoom(texts.start.waitingRoom);
}

fillLanguageMenu($<HTMLSelectElement>('language'), drawStart);
$('levels').onchange = drawTimes;

$('counter-form').onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target as HTMLFormElement);
  const code = newCode(
    language,
    Number(data.get('players')) as Players,
    data.get('level') as LevelId,
  );
  const time = data.get('time') as TimeId;
  const quirks = $<HTMLInputElement>('with-quirks').checked;
  const connected = !$('room-option').hidden && $<HTMLInputElement>('with-room').checked;
  openCounter(
    connected
      ? newCounter(code, time, quirks, newKey(), checkedFeatures())
      : newCounter(code, time, quirks),
  );
};

$('archive-form').onsubmit = (e) => {
  e.preventDefault();
  const code = $<HTMLInputElement>('code').value.toUpperCase().trim();
  const compared = compareVersion(code);
  const errors = { '-1': texts.start.olderCode, 0: '', 1: texts.start.newerCode };
  $('code-error').textContent = compared === undefined ? texts.start.badCode : errors[compared];
  if (compared === 1) {
    /* The notice at the top has the button to reload */
    $('update').hidden = false;
    scrollTo(0, 0);
  }
  if (compared !== 0) return;
  $<HTMLInputElement>('code').value = '';
  openArchive({ role: 'archive', code, desk: null, tab: 'steps', opened: [] });
};

/* Leaving needs a second click, except when the shift is over */
for (const button of document.querySelectorAll<HTMLButtonElement>('.leave')) {
  const label = button.querySelector('span')!;
  let sure = false;
  const reset = () => {
    sure = false;
    label.textContent = texts.bar.leave;
    button.classList.remove('sure');
  };
  button.onclick = () => {
    if (sure || (state?.role === 'counter' ? state.end : state?.ended)) {
      leave();
      reset();
      drawStart();
      return;
    }
    sure = true;
    label.textContent = texts.bar.sure;
    button.classList.add('sure');
    setTimeout(reset, 3000);
  };
}
/* The button at the end of a shift leads here too */
addEventListener('left', drawStart);

/* The counter of the room has started the next shift, and this device has another role in it */
addEventListener('next', (e) => {
  const { code, time, quirks, features, seat } = (e as CustomEvent<NextSeat>).detail;
  if (!readCode(code)) return;
  if (seat === 'counter')
    openCounter({ ...newCounter(code, time, quirks, newKey(), features), swapped: true });
  else
    openArchive({
      role: 'archive',
      code,
      desk: seat,
      tab: 'steps',
      opened: [],
      /* The new counter may take a moment to open its room */
      room: true,
      swapped: !!seat,
    });
});

useLanguage(chosenLanguage());
drawStart();
const saved = savedState();
if (saved?.role === 'counter') openCounter(saved);
if (saved?.role === 'archive') openArchive(saved);
startServiceWorker();
