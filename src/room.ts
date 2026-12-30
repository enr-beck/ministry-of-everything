/* The connection of this device to the room of its shift, if the counter has opened one. The game never waits
   for it: without a server or a network, the devices play without a room as before. */
import type { Desk, Seats } from './desks.ts';
import {
  type ClientMessage,
  type FormOnItsWay,
  HEARTBEAT_SECONDS,
  type NextShift,
  readServerMessage,
  ROOM_PATH,
  type RoomEvent,
  type RoomState,
  type ServerMessage,
} from './room-messages.ts';
import type { ShiftReview } from './shift-review.ts';

export interface RoomView {
  /* searching: never reached the room so far; lost: reached it before; closed: the shift is over for good */
  status: 'searching' | 'open' | 'lost' | 'closed' | 'taken';
  /* From here on as the server said it last */
  phase: RoomState['phase'];
  /* The milliseconds left at a time of this device, see timeLeft. null: no clock */
  left: number | null;
  leftAt: number;
  event: RoomEvent | null;
  form?: FormOnItsWay | undefined;
  /* What somebody has put on that form */
  seal?: number | undefined;
  review?: ShiftReview | undefined;
  others: number;
  busy: number;
  /* Whether this device is one of the busy ones */
  looksBusy: boolean;
  /* Whether the counter is connected */
  host: boolean;
  /* The desks that are taken, including the one of this device */
  desks: Desk[];
}
/* Sent as the event "next" as soon as the counter has started the next shift, see src/main.ts */
export type NextSeat = Extract<ServerMessage, { type: 'next' }>;

/* Only a running shift uses up its time */
export const timeLeft = ({ phase, left, leftAt }: RoomView) =>
  left === null ? null : Math.max(0, left - (phase === 'running' ? Date.now() - leftAt : 0));

/* What the counter shares: one that waits has "left", a running one "endsAt" */
export interface Shared {
  phase: RoomState['phase'];
  clock: { left: number } | { endsAt: number } | null;
  event: RoomEvent | null;
  form: FormOnItsWay | undefined;
  /* Only once the shift is over */
  review?: ShiftReview | undefined;
}

/* Seconds between two attempts. Whoever has never seen the room gives up after the last one. */
const PAUSES = [1, 2, 4, 8, 15];
/* Longer than this without a word, and the connection is dead even if the browser has not noticed */
const SILENCE = 2.5 * HEARTBEAT_SECONDS * 1000;

const url = () => new URL(ROOM_PATH, document.baseURI);

/* Whether this address has a room server. Exactly 204, because some servers answer with a page to everything. */
export async function hasRooms() {
  try {
    return (await fetch(url(), { cache: 'no-store' })).status === 204;
  } catch {
    return false;
  }
}

export const newKey = () =>
  [...crypto.getRandomValues(new Uint8Array(16))]
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('');

interface Options {
  code: string;
  /* Only the counter has one */
  key?: string;
  /* This device was in the room before, for example before a reload */
  known?: boolean;
  onChange: (view: RoomView) => void;
  /* Not for the counter: which device this is, its desk, and what happens if somebody else has that desk */
  device?: string;
  desk?: Desk | undefined;
  onOccupied?: () => void;
}

class Room {
  #options: Options;
  #view: RoomView;
  #socket: WebSocket | undefined;
  #heardAt = 0;
  #failures = 0;
  #retry: ReturnType<typeof setTimeout> | undefined;
  #watch: ReturnType<typeof setInterval>;
  #shared: Shared | undefined;
  #looksBusy = false;

  constructor(options: Options) {
    this.#options = options;
    this.#view = {
      status: options.known ? 'lost' : 'searching',
      phase: 'waiting',
      left: null,
      leftAt: 0,
      event: null,
      others: 0,
      busy: 0,
      looksBusy: false,
      host: false,
      desks: [],
    };
    this.#watch = setInterval(this.#check, 5000);
    addEventListener('online', this.#check);
    document.addEventListener('visibilitychange', this.#check);
    this.#connect();
  }

  share(shared: Shared) {
    if (JSON.stringify(shared) === JSON.stringify(this.#shared)) return;
    this.#shared = shared;
    if (this.#socket?.readyState === WebSocket.OPEN) this.#introduce();
  }

  /* This device has chosen a desk */
  takeDesk(desk: Desk) {
    this.#options.desk = desk;
    if (this.#socket?.readyState === WebSocket.OPEN) this.#introduce();
  }

  startNext(shift: NextShift, seats: Seats) {
    if (this.#socket?.readyState === WebSocket.OPEN) this.#send({ type: 'next', ...shift, seats });
  }

  /* Remembered until the boss is gone, because a new connection has to say it again */
  lookBusy() {
    this.#looksBusy = true;
    if (this.#socket?.readyState === WebSocket.OPEN) this.#send({ type: 'busy' });
    this.#change({ ...this.#view, looksBusy: true });
  }

  /* Not remembered here. The desk sends it again until the server knows it. */
  sendSeal(form: FormOnItsWay, seal: number) {
    if (this.#socket?.readyState === WebSocket.OPEN) this.#send({ type: 'seal', form, seal });
  }

  /* The counter takes the room with it */
  leave() {
    if (this.#options.key && this.#socket?.readyState === WebSocket.OPEN)
      this.#send({ type: 'close' });
    this.#stop();
  }

  #stop() {
    clearInterval(this.#watch);
    removeEventListener('online', this.#check);
    document.removeEventListener('visibilitychange', this.#check);
    this.#drop();
  }

  #drop() {
    clearTimeout(this.#retry);
    this.#retry = undefined;
    const socket = this.#socket;
    this.#socket = undefined;
    if (!socket) return;
    socket.onopen = socket.onmessage = socket.onclose = null;
    socket.close();
  }

  #send(message: ClientMessage) {
    this.#socket!.send(JSON.stringify(message));
  }

  #introduce() {
    const { code, key, device, desk } = this.#options;
    if (!key) {
      this.#send({ type: 'join', code, device, desk });
      if (this.#looksBusy) this.#send({ type: 'busy' });
      return;
    }
    if (!this.#shared) return;
    const { phase, clock, event, form, review } = this.#shared;
    const left = clock && Math.max(0, 'left' in clock ? clock.left : clock.endsAt - Date.now());
    this.#send({ type: 'host', code, key, state: { phase, left, event, form, review } });
  }

  #connect() {
    this.#drop();
    const socket = new WebSocket(url().href.replace(/^http/, 'ws'));
    this.#socket = socket;
    this.#heardAt = Date.now();
    socket.onopen = () => this.#introduce();
    socket.onmessage = (e) => this.#hear(String(e.data));
    socket.onclose = () => this.#fail();
  }

  #hear(text: string) {
    const message = readServerMessage(text);
    if (!message) return;
    this.#heardAt = Date.now();
    if (message.type === 'room') {
      this.#failures = 0;
      const { state, others, busy, host, desks, seal } = message;
      if (state.event !== 'boss') this.#looksBusy = false;
      this.#change({
        status: 'open',
        ...state,
        leftAt: this.#heardAt,
        others,
        busy,
        looksBusy: this.#looksBusy,
        host,
        seal,
        desks,
      });
    } else if (message.type === 'occupied') {
      if (message.desk !== this.#options.desk) return;
      this.#options.desk = undefined;
      this.#options.onOccupied?.();
    } else if (message.type === 'next') {
      this.#stop();
      dispatchEvent(new CustomEvent<NextSeat>('next', { detail: message }));
    } else if (message.type === 'none') {
      /* The counter may only be reconnecting */
      this.#fail();
    } else {
      this.#stop();
      this.#change({ ...this.#view, status: message.type });
    }
  }

  #fail() {
    this.#drop();
    const { status } = this.#view;
    if (status === 'open') this.#change({ ...this.#view, status: 'lost' });
    const hopeless = status === 'searching' && !this.#options.key;
    if (hopeless && this.#failures >= PAUSES.length) {
      this.#stop();
      return;
    }
    const pause = PAUSES[Math.min(this.#failures++, PAUSES.length - 1)]!;
    this.#retry = setTimeout(() => this.#connect(), pause * 1000);
  }

  /* Also right after a phone was unlocked, when the old connection often only looks alive */
  #check = (e?: Event) => {
    if (document.hidden) return;
    if (this.#socket) {
      if (Date.now() - this.#heardAt > SILENCE) {
        this.#fail();
        if (this.#retry) this.#connect();
      }
    } else if (e) this.#connect();
  };

  #change(view: RoomView) {
    this.#view = view;
    this.#options.onChange(view);
  }
}

/* A device is in one room at most */
let room: Room | undefined;

export function enterRoom(options: Options) {
  leaveRoom();
  room = new Room(options);
}
export function leaveRoom() {
  room?.leave();
  room = undefined;
}
/* Tells everyone what is going on at the counter. Without a room, nothing happens. */
export const share = (shared: Shared) => room?.share(shared);
/* Asks for this desk. Whoever comes first gets it. */
export const takeDesk = (desk: Desk) => room?.takeDesk(desk);
/* Sends everyone in the room to the next shift, this device as well */
export const startNext = (shift: NextShift, seats: Seats) => room?.startNext(shift, seats);
/* Tells the counter that this desk looks busy for the boss */
export const lookBusy = () => room?.lookBusy();
/* Sends a form back to the counter with this seal */
export const sendSeal = (form: FormOnItsWay, seal: number) => room?.sendSeal(form, seal);
