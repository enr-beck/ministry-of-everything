import { openArchive } from './archive.js';
import { scene } from './art.js';
import { newCounter, openCounter } from './counter.js';
import { chosenLanguage, language, rememberLanguage, texts, useLanguage } from './i18n.js';
import { LANGUAGES } from './lang/index.js';
import { startServiceWorker, version } from './pwa.js';
import { $, leave, savedState, state } from './session.js';
import { newCode, readCode } from './shift.js';

function drawStart() {
  $('language').value = language;
  $('code-error').textContent = '';
  $('version').textContent = version && texts.start.version(version.slice(0, 4));
  $('picture').innerHTML = scene('vampire', 'hardHat', 'chicken', texts.counter.scene);
}

$('language').innerHTML = Object.entries(LANGUAGES)
  .map(([k, t]) => `<option value="${k}" lang="${k}">${t.name}</option>`)
  .join('');
$('language').onchange = (e) => {
  rememberLanguage(e.target.value);
  useLanguage(e.target.value);
  drawStart();
};

$('counter-form').onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const minutes = Number(data.get('minutes'));
  const code = newCode(language, Number(data.get('players')));
  openCounter(newCounter(code, minutes, $('with-quirks').checked));
};

$('archive-form').onsubmit = (e) => {
  e.preventDefault();
  const code = $('code').value.toUpperCase().trim();
  const valid = readCode(code) !== undefined;
  $('code-error').textContent = valid ? '' : texts.start.badCode;
  if (!valid) return;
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
