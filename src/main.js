import { openArchive } from './archive.js';
import { scene } from './art.js';
import { fillColourMenu } from './colours.js';
import { newCounter, openCounter } from './counter.js';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.js';
import { startServiceWorker, version } from './pwa.js';
import { LEVELS, minutesFor, TIMES } from './rules.js';
import { $, leave, savedState, state } from './session.js';
import { compareVersion, newCode } from './shift.js';
import { drawUnread } from './whats-new.js';

const chosenLevel = () => document.querySelector('[name=level]:checked')?.value ?? 'clerk';

function drawLevels() {
  const chosen = chosenLevel();
  $('levels').innerHTML = Object.entries(LEVELS)
    .map(([k, { cases }]) => {
      const { name, text } = texts.start.levels[k];
      return `<label><input type="radio" name="level" id="level-${k}" value="${k}" ${k === chosen ? 'checked' : ''}><span><b>${name}</b><br>${text(cases)}</span></label>`;
    })
    .join('');
}

/* The minutes depend on the level */
function drawTimes() {
  const chosen = document.querySelector('[name=time]:checked')?.value ?? 'normal';
  $('times').innerHTML = Object.keys(TIMES)
    .map((k) => {
      const minutes = minutesFor(chosenLevel(), k);
      return `<label><input type="radio" name="time" id="time-${k}" value="${k}" ${k === chosen ? 'checked' : ''}><span>${texts.start.times[k]}${minutes ? `<br><small>${texts.start.minutes(minutes)}</small>` : ''}</span></label>`;
    })
    .join('');
}

function drawStart() {
  $('language').value = language;
  fillColourMenu($('colours'), texts.colours);
  drawLevels();
  drawTimes();
  drawUnread();
  $('code-error').textContent = '';
  $('version').textContent = version && texts.start.version(version.slice(0, 4));
  $('picture').innerHTML = scene('vampire', 'hardHat', 'chicken', texts.counter.scene);
}

fillLanguageMenu($('language'), drawStart);
$('levels').onchange = drawTimes;

$('counter-form').onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const code = newCode(language, Number(data.get('players')), data.get('level'));
  openCounter(newCounter(code, data.get('time'), $('with-quirks').checked));
};

$('archive-form').onsubmit = (e) => {
  e.preventDefault();
  const code = $('code').value.toUpperCase().trim();
  const compared = compareVersion(code);
  const errors = { '-1': texts.start.olderCode, 0: '', 1: texts.start.newerCode };
  $('code-error').textContent = errors[compared] ?? texts.start.badCode;
  if (compared === 1) {
    /* The notice at the top has the button to reload */
    $('update').hidden = false;
    scrollTo(0, 0);
  }
  if (compared !== 0) return;
  $('code').value = '';
  openArchive({ role: 'archive', code, desk: null, tab: 'steps', opened: [] });
};

/* Leaving needs a second click, except when the shift is over */
for (const button of document.querySelectorAll('.leave')) {
  let sure = false;
  const reset = () => {
    sure = false;
    button.textContent = texts.bar.leave;
  };
  button.onclick = () => {
    if (sure || state.end) {
      leave();
      reset();
      drawStart();
      return;
    }
    sure = true;
    button.textContent = texts.bar.sure;
    setTimeout(reset, 3000);
  };
}
/* The button at the end of a shift leads here too */
addEventListener('left', drawStart);

useLanguage(chosenLanguage());
drawStart();
const saved = savedState();
if (saved?.role === 'counter') openCounter(saved);
if (saved?.role === 'archive') openArchive(saved);
startServiceWorker();
