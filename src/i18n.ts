/* Language: the texts currently in use. */
import { legalPage } from './address.ts';
import { type LanguageId, LANGUAGES, type Texts } from './lang/index.ts';

const KEY = 'ministry-of-everything-language';

const isLanguage = (k: string | null): k is LanguageId => k !== null && Object.hasOwn(LANGUAGES, k);

/* First of the preferred languages with a translation. Regions such as de-AT don't matter */
export function preferredLanguage(preferred: readonly string[]): LanguageId {
  for (const tag of preferred) {
    const k = tag.toLowerCase().split('-')[0]!;
    if (isLanguage(k)) return k;
  }
  return 'en';
}

/* Until a language is chosen in the game, the browser decides */
export function chosenLanguage(): LanguageId {
  try {
    const k = localStorage.getItem(KEY);
    if (isLanguage(k)) return k;
  } catch {}
  return preferredLanguage(navigator.languages);
}

export function rememberLanguage(k: LanguageId) {
  try {
    localStorage.setItem(KEY, k);
  } catch {}
}

export let language: LanguageId;
export let texts: Texts;

/* Also fills in everything in the page that has data-t="path.to.text" */
export function useLanguage(k: LanguageId) {
  language = k;
  texts = LANGUAGES[k];
  document.documentElement.lang = k;
  document.title = texts.title;
  /* The installed app takes its name from here. Only the game itself has a manifest */
  const manifest = document.getElementById('manifest') as HTMLLinkElement | null;
  if (manifest) manifest.href = `./manifest.${k}.webmanifest`;
  for (const el of document.querySelectorAll<HTMLElement>('[data-t]'))
    el.textContent = el.dataset
      .t!.split('.')
      .reduce<unknown>((o, key) => (o as Record<string, unknown>)[key], texts) as string;
  /* They open in a tab of their own, so that the installed app does not turn into the website */
  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-legal]')) {
    const page = link.dataset.legal as keyof Texts['legal'];
    link.textContent = texts.legal[page];
    link.href = legalPage(page, k);
  }
}

/* Lists all languages in a <select> and switches when one is chosen */
export function fillLanguageMenu(menu: HTMLSelectElement, onChange: () => void) {
  menu.innerHTML = Object.entries(LANGUAGES)
    .map(([k, t]) => `<option value="${k}" lang="${k}">${t.name}</option>`)
    .join('');
  menu.onchange = () => {
    const chosen = menu.value as LanguageId;
    rememberLanguage(chosen);
    useLanguage(chosen);
    onChange();
  };
}
