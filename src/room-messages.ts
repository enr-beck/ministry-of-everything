/* What the devices and the room server (server/) tell each other: the clock, events and, after the shift, how
   it went. The server never learns a solution. */
import { DESKS, type Desk, type Seat, type Seats } from './desks.ts';
import { ROOM_FEATURES, type RoomFeature } from './room-features.ts';
import { TIMES, type TimeId } from './rules.ts';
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

/* The next shift, with everything that the new counter would otherwise choose on the start screen */
export interface NextShift {
  code: string;
  time: TimeId;
  quirks: boolean;
  /* Missing from versions where nothing could be turned off */
  features?: RoomFeature[] | undefined;
}

/* The counter opens the room with its first message and repeats the message whenever something changes.
   The key proves that it is the same counter, for example after a reload. */
export type ClientMessage =
  | { type: 'host'; code: string; key: string; state: RoomState }
  /* "device" is random. It proves that a new connection is the same device, which may keep its desk.
     Both are missing from versions that did not hand out desks. */
  | { type: 'join'; code: string; device?: string | undefined; desk?: Desk | undefined }
  /* After the shift, the counter sends everyone to the next one */
  | ({ type: 'next'; seats: Seats } & NextShift)
  /* This desk looks busy while the boss is at every desk */
  | { type: 'busy' }
  /* Somebody has put this seal on the form and sent it back. Only the devices know whether it is right. */
  | { type: 'seal'; form: FormOnItsWay; seal: number }
  | { type: 'close' };
export type ServerMessage =
  /* "others" does not count the counter, "busy" is how many of them look busy for the boss,
     "host" says whether the counter is connected, "desks" are the ones that are taken, "seal" is what
     came back with the form in the state */
  | {
      type: 'room';
      state: RoomState;
      others: number;
      busy: number;
      host: boolean;
      desks: Desk[];
      seal?: number | undefined;
    }
  /* Somebody else has the desk that this device wanted */
  | { type: 'occupied'; desk: Desk }
  /* The next shift, and where this device sits in it. null: it has to choose a desk */
  | ({ type: 'next'; seat: Seat | null } & NextShift)
  /* There is no such room, the room is over, another counter has a room with this code */
  | { type: 'none' }
  | { type: 'closed' }
  | { type: 'taken' };

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null;
const isOneOf = <T>(list: readonly T[], x: unknown): x is T => list.includes(x as T);
const isBelow = (x: unknown, end: number): x is number =>
  Number.isInteger(x) && (x as number) >= 0 && (x as number) < end;
const MAX_ROUNDS = 1000;
const ALL_DESKS = Object.keys(DESKS[4]) as Desk[];
const SEATS: Seat[] = ['counter', ...ALL_DESKS];
const isCode = (x: unknown): x is string => typeof x === 'string' && /^[A-Z]{6}$/.test(x);
const isKey = (x: unknown): x is string => typeof x === 'string' && /^[0-9a-f]{32}$/.test(x);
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

function readNext({
  code,
  time,
  quirks,
  features,
}: Record<string, unknown>): NextShift | undefined {
  if (!isCode(code) || typeof time !== 'string' || !Object.hasOwn(TIMES, time)) return;
  if (typeof quirks !== 'boolean') return;
  const next: NextShift = { code, time: time as TimeId, quirks };
  if (features === undefined) return next;
  if (!Array.isArray(features)) return;
  /* Only what is known, and each of them once */
  return { ...next, features: ROOM_FEATURES.filter((k) => (features as unknown[]).includes(k)) };
}

/* Every seat at most once, or two devices would open the same shift */
function readSeats(x: unknown): Seats | undefined {
  if (!isRecord(x)) return;
  const entries = Object.entries(x);
  if (!entries.every(([from, to]) => isOneOf(SEATS, from) && isOneOf(SEATS, to))) return;
  if (new Set(entries.map(([, to]) => to)).size < entries.length) return;
  return Object.fromEntries(entries);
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
  const { code, key, device, desk } = x;
  if (!isCode(code)) return;
  if (x.type === 'join') {
    if (device !== undefined && !isKey(device)) return;
    if (desk !== undefined && !isOneOf(ALL_DESKS, desk)) return;
    return { type: 'join', code, device, desk };
  }
  if (x.type === 'next') {
    const next = readNext(x);
    const seats = readSeats(x.seats);
    return next && seats && { type: 'next', seats, ...next };
  }
  const state = readState(x.state);
  if (x.type === 'host' && isKey(key) && state) return { type: 'host', code, key, state };
  return;
}

export function readServerMessage(text: string): ServerMessage | undefined {
  const x = parse(text);
  if (!isRecord(x)) return;
  const { type, others, busy, host, desk, seat, seal } = x;
  if (type === 'none' || type === 'closed' || type === 'taken') return { type };
  if (type === 'occupied') return isOneOf(ALL_DESKS, desk) ? { type, desk } : undefined;
  if (type === 'next') {
    const next = readNext(x);
    return next && (seat === null || isOneOf(SEATS, seat)) ? { type, seat, ...next } : undefined;
  }
  const state = readState(x.state);
  if (type !== 'room' || !state || typeof host !== 'boolean') return;
  if (typeof others !== 'number' || typeof busy !== 'number') return;
  const desks = Array.isArray(x.desks)
    ? ALL_DESKS.filter((k) => (x.desks as unknown[]).includes(k))
    : [];
  const message: ServerMessage = { type, state, others, busy, host, desks };
  if (seal === undefined) return message;
  return isBelow(seal, SEALS) ? { ...message, seal } : undefined;
}
