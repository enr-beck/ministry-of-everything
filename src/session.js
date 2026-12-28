/* What this device is doing right now. Survives a reload, for example after the phone was locked. */
import { chosenLanguage, useLanguage } from './i18n.js';
import { makeShift, readCode } from './shift.js';

const KEY = 'ministry-of-everything';

export const $ = (id) => document.getElementById(id);

/* state is null on the start screen, otherwise it has the role "counter" or "archive" */
export let state = null;
export let shift = null;

/* In the browser every tab has its own shift. The installed app has only one window, and phones like to
   close it while the voice chat is open in another app, which would also delete sessionStorage. */
const storage = () =>
  matchMedia('(display-mode: standalone)').matches ? localStorage : sessionStorage;
/* Nobody comes back to a shift after more than an hour */
const KEEP = 60 * 60 * 1000;

export function save() {
  try {
    if (state) storage().setItem(KEY, JSON.stringify({ ...state, savedAt: Date.now() }));
    else storage().removeItem(KEY);
  } catch {}
}

/* Forgets a shift from another version, because this one would compute different cases */
export function savedState() {
  try {
    const saved = JSON.parse(storage().getItem(KEY));
    return saved && readCode(saved.code) && Date.now() - saved.savedAt < KEEP ? saved : null;
  } catch {
    return null;
  }
}

export function show(id) {
  for (const section of ['start', 'counter', 'archive', 'changelog'])
    $(section).hidden = section !== id;
  scrollTo(0, 0);
}

/* The shift is played in the language of its code, whatever this device is set to */
export function enter(newState) {
  state = newState;
  shift = makeShift(state.code);
  useLanguage(readCode(state.code).language);
  save();
  show(state.role);
}

export function leave() {
  state = null;
  shift = null;
  save();
  useLanguage(chosenLanguage());
  show('start');
}
