/* What this device is doing right now. Survives a reload, for example after the phone was locked. */
import type { Desk, Tab } from './desks.ts';
import { chosenLanguage, useLanguage } from './i18n.ts';
import type { QuestionId, Result, TimeId } from './rules.ts';
import { leaveRoom } from './room.ts';
import type { RoomFeature } from './room-features.ts';
import type { FormOnItsWay } from './room-messages.ts';
import { makeShift, readCode } from './shift.ts';
import type { Jam } from './station-faults.ts';
import type { EndedShift } from './shift-review.ts';

const KEY = 'ministry-of-everything';

/* An element of the page by its id. Where it is neither an ordinary element nor always there, the type says so. */
export const $ = <T extends Element | null = HTMLElement>(id: string) =>
  document.getElementById(id) as T;

/* What has happened to the quirk of the current applicant */
export interface QuirkState {
  start: number;
  asked: QuestionId[];
  questionsLeft: number;
  hasStool: boolean;
  ashes: boolean;
  unharmed: boolean;
  dry: boolean;
  eaten: boolean;
  calm: boolean;
  note: string;
}
/* What has happened to the fault of the current case. The fire and the lunch break have their own fields. */
export interface FaultState {
  /* The blocked tube post: the number at the counter's lever, or null before it is pulled */
  pressure: number | null;
  tries: number;
  loose: boolean;
  /* The boss: when they come, or 0 before the case can begin, and when the counter last typed */
  bossAt: number;
  typedAt: number;
  typed: number;
  caught: number;
  bossGone: boolean;
  /* With connected devices: until when every other desk has to look busy, and how many were too late.
     Both are missing until it is that far. */
  everyoneUntil?: number;
  late?: number;
  note: string;
}
/* The form of the current case, if it needs a seal from another desk (src/tube-post.ts) */
export interface PostState {
  step: 'here' | 'away' | 'done';
  /* How often it came back with the wrong seal */
  round: number;
  /* What is on it at the end. Missing if it had to do without. */
  seal?: number;
  note: string;
}
export type Mistake =
  | { kind: 'answer'; answer: Partial<Result> }
  | { kind: 'grips' }
  | { kind: 'ashes' }
  | { kind: 'tube' }
  | { kind: 'boss' }
  /* How many of the other desks the boss caught */
  | { kind: 'late'; desks: number }
  /* The wrong one from another desk, and a form that was fetched back without any */
  | { kind: 'seal'; seal: number }
  | { kind: 'recall' }
  | { kind: 'stool'; stool: string }
  | { kind: 'water'; water: string }
  | { kind: 'treat'; treat: string };
export interface CaseRecord {
  startedAt: number;
  mistakes: Mistake[];
  /* Only once the case is over */
  seconds?: number;
}
export interface CounterState {
  role: 'counter';
  code: string;
  time: TimeId;
  minutes: number;
  quirks: boolean;
  case: number;
  complaints: number;
  startedAt: number;
  endsAt: number;
  firesOut: number[];
  grips: number[];
  fireNote: string;
  lunchEndsAt: number;
  quirk: QuirkState;
  fault: FaultState;
  post?: PostState | undefined;
  /* Has gaps if the shift began in a version without records */
  records: (CaseRecord | null | undefined)[];
  /* The key to the room, if the devices are connected */
  room?: string | undefined;
  /* What may happen at the connected desks. Missing if the shift began in a version without a choice. */
  features?: RoomFeature[] | undefined;
  /* The shift began by swapping roles in a room */
  swapped?: boolean;
  end: { how: 'done' | 'time' | 'complaints'; seconds: number } | null;
}
export interface ArchiveState {
  role: 'archive';
  code: string;
  desk: Desk | null;
  tab: Tab | 'review';
  opened: number[];
  /* The request that is unfolded in the rules */
  request?: number;
  /* The counter has said that the intern was there */
  sorted?: boolean;
  /* The number at this desk's lever of the tube post */
  pressure?: number;
  /* This desk has been in the room of the counter */
  room?: boolean;
  /* Tells this device apart from the others in the room */
  device?: string;
  /* Until the shift begins: this device got its desk by swapping roles in a room */
  swapped?: boolean;
  /* The jammed locks this desk has opened so far, and until when a wrong key blocks the current one */
  unlocked?: Jam[];
  stuckUntil?: number;
  /* The wrong key that is in the lock until then */
  stuckKey?: number;
  /* The form from the counter that this desk has sealed last */
  sealing?: FormOnItsWay & { seal: number; sent: boolean };
  /* How the shift went, once the counter has shared it. Stays here when the room closes. */
  ended?: EndedShift;
}
export type State = CounterState | ArchiveState;

/* state is null on the start screen, otherwise it has the role "counter" or "archive" */
export let state: State | null = null;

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

/* Everything else in it was written by this version or one that computes the same shifts */
function isCurrent(saved: unknown): saved is State {
  if (!saved) return false;
  const { code, savedAt } = saved as Record<string, unknown>;
  if (typeof code !== 'string' || typeof savedAt !== 'number') return false;
  return !!readCode(code) && Date.now() - savedAt < KEEP;
}

/* Forgets a shift from another version, because this one would compute different cases */
export function savedState() {
  try {
    const saved: unknown = JSON.parse(storage().getItem(KEY) ?? 'null');
    return isCurrent(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function show(id: 'start' | 'counter' | 'archive' | 'changelog') {
  for (const section of ['start', 'counter', 'archive', 'changelog'])
    $(section).hidden = section !== id;
  scrollTo(0, 0);
}

/* The shift is played in the language of its code, whatever this device is set to */
export function enter(newState: State) {
  state = newState;
  const shift = makeShift(state.code);
  useLanguage(readCode(state.code)!.language);
  save();
  show(state.role);
  return shift;
}

export function leave() {
  leaveRoom();
  state = null;
  save();
  useLanguage(chosenLanguage());
  show('start');
}
