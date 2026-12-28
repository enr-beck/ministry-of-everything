/* Language: the texts currently in use. */
import { LANGUAGES } from './lang/index.js';

const KEY = 'ministry-of-everything-language';

/* First of the preferred languages with a translation. Regions such as de-AT don't matter */
export function preferredLanguage(preferred) {
  for (const tag of preferred) {
    const k = tag.toLowerCase().split('-')[0];
    if (Object.hasOwn(LANGUAGES, k)) return k;
  }
  return 'en';
}

/* Until a language is chosen in the game, the browser decides */
export function chosenLanguage() {
  try {
    const k = localStorage.getItem(KEY);
    if (Object.hasOwn(LANGUAGES, k)) return k;
  } catch {}
  return preferredLanguage(navigator.languages);
}

export function rememberLanguage(k) {
  try {
    localStorage.setItem(KEY, k);
  } catch {}
}

export let language;
export let texts;

/* Also fills in everything in the page that has data-t="path.to.text" */
export function useLanguage(k) {
  language = k;
  texts = LANGUAGES[k];
  document.documentElement.lang = k;
  document.title = texts.title;
  /* The installed app takes its name from here. Only the game itself has a manifest */
  const manifest = document.getElementById('manifest');
  if (manifest) manifest.href = `./manifest.${k}.webmanifest`;
  for (const el of document.querySelectorAll('[data-t]'))
    el.textContent = el.dataset.t.split('.').reduce((o, key) => o[key], texts);
}

/* Lists all languages in a <select> and switches when one is chosen */
export function fillLanguageMenu(menu, onChange) {
  menu.innerHTML = Object.entries(LANGUAGES)
    .map(([k, t]) => `<option value="${k}" lang="${k}">${t.name}</option>`)
    .join('');
  menu.onchange = () => {
    rememberLanguage(menu.value);
    useLanguage(menu.value);
    onChange();
  };
}
