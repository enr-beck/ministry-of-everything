/* What this device is doing right now. Survives a reload, for example after the phone was locked. */
import { chosenLanguage, useLanguage } from './i18n.js';
import { makeShift, readCode } from './shift.js';

const KEY = 'ministry-of-everything';

export const $ = (id) => document.getElementById(id);

/* state is null on the start screen, otherwise it has the role "counter" or "archive" */
export let state = null;
export let shift = null;

export function save() {
  try {
    if (state) sessionStorage.setItem(KEY, JSON.stringify(state));
    else sessionStorage.removeItem(KEY);
  } catch {}
}

export function savedState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY));
    return saved && readCode(saved.code) ? saved : null;
  } catch {
    return null;
  }
}

function show(id) {
  for (const section of ['start', 'counter', 'archive']) $(section).hidden = section !== id;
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
