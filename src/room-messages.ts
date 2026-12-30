/* What the devices and the room server (server/) tell each other: the clock, events and, after the shift, how
   it went. The server never learns a solution. */
import { readReview, type ShiftReview } from './shift-review.ts';
import { SEALED_FORMS, SEALS } from './tube-post.ts';

/* Below the page, so that the game also works in a subfolder */
export const ROOM_PATH = 'room';
/* The server says something at least this often. After a longer silence the connection is dead. */
export const HEARTBEAT_SECONDS = 20;

export const PHASES = ['waiting', 'running', 'over'] as const;
export const EVENTS = ['powerCut', 'boss', 'jammedDrawer', 'tornFees', 'jammedLocker'] as const;
export type RoomEvent = (typeof EVENTS)[number];
/* A form that needs a seal from another desk (src/tube-post.ts): which one of the shift, and how often it was
   sent before. Everything else about it comes from the code. */
export interface FormOnItsWay {
  place: number;
  round: number;
}
export const isSameForm = (a: FormOnItsWay | undefined, b: FormOnItsWay | undefined) =>
  a?.place === b?.place && a?.round === b?.round;
export interface RoomState {
  phase: (typeof PHASES)[number];
  /* Milliseconds instead of a time of day, because the clocks of the devices may differ. null: no clock */
  left: number | null;
  /* What is happening at the other desks right now: at every one, or at one of them (src/station-faults.ts) */
  event: RoomEvent | null;
  /* Only while a form is in the tube post or at another desk */
  form?: FormOnItsWay | undefined;
  /* Only once the shift is over */
  review?: ShiftReview | undefined;
}

/* The counter opens the room with its first message and repeats the message whenever something changes.
   The key proves that it is the same counter, for example after a reload. */
export type ClientMessage =
  | { type: 'host'; code: string; key: string; state: RoomState }
  | { type: 'join'; code: string }
  /* This desk looks busy while the boss is at every desk */
  | { type: 'busy' }
  /* Somebody has put this seal on the form and sent it back. Only the devices know whether it is right. */
  | { type: 'seal'; form: FormOnItsWay; seal: number }
  | { type: 'close' };
export type ServerMessage =
  /* "others" does not count the counter, "busy" is how many of them look busy for the boss,
     "host" says whether the counter is connected, "seal" is what came back with the form in the state */
  | {
      type: 'room';
      state: RoomState;
      others: number;
      busy: number;
      host: boolean;
      seal?: number | undefined;
    }
  /* There is no such room, the room is over, another counter has a room with this code */
  | { type: 'none' }
  | { type: 'closed' }
  | { type: 'taken' };

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null;
const isOneOf = <T>(list: readonly T[], x: unknown): x is T => list.includes(x as T);
const isBelow = (x: unknown, end: number): x is number =>
  Number.isInteger(x) && (x as number) >= 0 && (x as number) < end;
const MAX_ROUNDS = 1000;
const DAY = 24 * 60 * 60 * 1000;

function readForm(x: unknown): FormOnItsWay | undefined {
  if (!isRecord(x)) return;
  const { place, round } = x;
  if (isBelow(place, SEALED_FORMS) && isBelow(round, MAX_ROUNDS)) return { place, round };
  return;
}

function readState(x: unknown): RoomState | undefined {
  if (!isRecord(x)) return;
  const { phase, left, event } = x;
  if (!isOneOf(PHASES, phase)) return;
  if (event !== null && !isOneOf(EVENTS, event)) return;
  if (left !== null && !(typeof left === 'number' && left >= 0 && left < DAY)) return;
  /* Only what is known, so that nothing else can be passed on */
  const state: RoomState = { phase, left, event };
  if (x.form !== undefined) {
    const form = phase === 'running' ? readForm(x.form) : undefined;
    if (!form) return;
    state.form = form;
  }
  if (x.review === undefined) return state;
  const review = phase === 'over' ? readReview(x.review) : undefined;
  return review && { ...state, review };
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return;
  }
}

export function readClientMessage(text: string): ClientMessage | undefined {
  const x = parse(text);
  if (!isRecord(x)) return;
  if (x.type === 'close' || x.type === 'busy') return { type: x.type };
  if (x.type === 'seal') {
    const form = readForm(x.form);
    return form && isBelow(x.seal, SEALS) ? { type: 'seal', form, seal: x.seal } : undefined;
  }
  const { code, key } = x;
  if (typeof code !== 'string' || !/^[A-Z]{6}$/.test(code)) return;
  if (x.type === 'join') return { type: 'join', code };
  const state = readState(x.state);
  if (x.type === 'host' && typeof key === 'string' && /^[0-9a-f]{32}$/.test(key) && state)
    return { type: 'host', code, key, state };
  return;
}

export function readServerMessage(text: string): ServerMessage | undefined {
  const x = parse(text);
  if (!isRecord(x)) return;
  const { type, others, busy, host, seal } = x;
  if (type === 'none' || type === 'closed' || type === 'taken') return { type };
  const state = readState(x.state);
  if (type !== 'room' || !state || typeof host !== 'boolean') return;
  if (typeof others !== 'number' || typeof busy !== 'number') return;
  const message: ServerMessage = { type, state, others, busy, host };
  if (seal === undefined) return message;
  return isBelow(seal, SEALS) ? { ...message, seal } : undefined;
}
