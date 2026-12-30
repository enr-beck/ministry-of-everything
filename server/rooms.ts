/* The rooms: who is in which one, its clock and its event. Everything is only in memory. After a restart
   the counter opens its room again by itself. */
import type { Desk, Seats } from '../src/desks.ts';
import {
  type ClientMessage,
  isSameForm,
  type NextShift,
  type RoomState,
  type ServerMessage,
} from '../src/room-messages.ts';

/* A connected device */
export interface Member {
  send(message: ServerMessage): void;
}
/* What is known about one of the others */
interface Place {
  device: string | undefined;
  desk: Desk | undefined;
}
interface Room {
  key: string;
  host: Member | undefined;
  others: Map<Member, Place>;
  /* Those of the others who look busy while the boss is here */
  busy: Set<Member>;
  /* What one of the others has put on the form in the state */
  seal: number | undefined;
  state: RoomState;
  /* When the time in the state was right */
  setAt: number;
  hostSeenAt: number;
  /* Once the next shift has begun, the room only sends latecomers there, for example a phone that was locked */
  next?: { shift: NextShift; seats: Seats };
}

export const MAX_ROOMS = 500;
export const MAX_OTHERS = 8;
/* As long as a device remembers its shift, see KEEP in src/session.ts */
export const KEEP_WITHOUT_HOST = 60 * 60 * 1000;

export class Rooms {
  #rooms = new Map<string, Room>();
  #codes = new Map<Member, string>();
  #now: () => number;

  constructor(now = Date.now) {
    this.#now = now;
  }

  get size() {
    return this.#rooms.size;
  }

  receive(member: Member, message: ClientMessage) {
    if (message.type === 'close') {
      this.#close(member);
      return;
    }
    if (message.type === 'busy') {
      this.#lookBusy(member);
      return;
    }
    if (message.type === 'seal') {
      this.#seal(member, message);
      return;
    }
    if (message.type === 'next') {
      this.#startNext(member, message);
      return;
    }
    /* A connection belongs to one room for good */
    const before = this.#codes.get(member);
    if (before !== undefined && before !== message.code) return;
    if (message.type === 'join') this.#join(member, message);
    else this.#host(member, message);
  }

  /* The connection is gone. The room waits for its counter, because phones like to be locked. */
  left(member: Member) {
    const room = this.#roomOf(member);
    this.#codes.delete(member);
    if (!room) return;
    room.others.delete(member);
    room.busy.delete(member);
    if (room.host === member) {
      room.host = undefined;
      room.hostSeenAt = this.#now();
    }
    this.#tell(room);
  }

  /* Now and then: shows everyone that the connection is alive, and removes abandoned rooms */
  heartbeat() {
    for (const [code, room] of this.#rooms)
      if (!room.host && this.#now() - room.hostSeenAt > KEEP_WITHOUT_HOST) this.#remove(code);
      else this.#tell(room);
  }

  #roomOf(member: Member) {
    return this.#rooms.get(this.#codes.get(member) ?? '');
  }

  #host(member: Member, { code, key, state }: Extract<ClientMessage, { type: 'host' }>) {
    let room = this.#rooms.get(code);
    if (room ? room.key !== key : this.#rooms.size >= MAX_ROOMS) {
      member.send({ type: 'taken' });
      return;
    }
    if (room?.next) {
      this.#sendOn(room, member, 'counter');
      return;
    }
    const now = this.#now();
    room ??= {
      key,
      host: member,
      others: new Map(),
      busy: new Set(),
      seal: undefined,
      state,
      setAt: now,
      hostSeenAt: now,
    };
    /* After a reload the old connection may still look alive */
    if (room.host && room.host !== member) this.#codes.delete(room.host);
    /* The next visit of the boss begins from scratch */
    if (state.event !== 'boss') room.busy.clear();
    if (!isSameForm(state.form, room.state.form)) room.seal = undefined;
    Object.assign(room, { host: member, state, setAt: now });
    this.#rooms.set(code, room);
    this.#codes.set(member, code);
    this.#tell(room);
  }

  /* Also comes again when a device chooses a desk */
  #join(member: Member, { code, device, desk }: Extract<ClientMessage, { type: 'join' }>) {
    const room = this.#rooms.get(code);
    if (room?.next) {
      this.#sendOn(room, member, desk);
      return;
    }
    /* After a reload the old connection may still look alive, and would keep the desk */
    for (const [other, place] of room?.others ?? [])
      if (other !== member && device !== undefined && place.device === device) {
        this.#codes.delete(other);
        room!.others.delete(other);
        room!.busy.delete(other);
      }
    const isFull = room && !room.others.has(member) && room.others.size >= MAX_OTHERS;
    if (!room || room.host === member || isFull) {
      member.send({ type: 'none' });
      return;
    }
    const isTaken = [...room.others].some(
      ([other, place]) => other !== member && desk !== undefined && place.desk === desk,
    );
    if (desk && isTaken) member.send({ type: 'occupied', desk });
    room.others.set(member, { device, desk: isTaken ? undefined : desk });
    this.#codes.set(member, code);
    this.#tell(room);
  }

  /* Everyone gets the next shift and their seat in it. They leave by themselves and meet in its new room. */
  #startNext(
    member: Member,
    { code, time, quirks, features, seats }: Extract<ClientMessage, { type: 'next' }>,
  ) {
    const room = this.#roomOf(member);
    if (room?.host !== member || room.state.phase !== 'over') return;
    room.next = { shift: { code, time, quirks, ...(features && { features }) }, seats };
    this.#sendOn(room, member, 'counter');
    for (const [other, { desk }] of room.others) this.#sendOn(room, other, desk);
    room.host = undefined;
    room.hostSeenAt = this.#now();
    room.others.clear();
    room.busy.clear();
  }

  #sendOn({ next }: Room, member: Member, from: keyof Seats | undefined) {
    this.#codes.delete(member);
    member.send({ type: 'next', ...next!.shift, seat: (from && next!.seats[from]) ?? null });
  }

  #lookBusy(member: Member) {
    const room = this.#roomOf(member);
    if (!room?.others.has(member) || room.state.event !== 'boss') return;
    room.busy.add(member);
    this.#tell(room);
  }

  /* The first one counts, in case two devices are at the same desk */
  #seal(member: Member, { form, seal }: Extract<ClientMessage, { type: 'seal' }>) {
    const room = this.#roomOf(member);
    if (!room?.others.has(member) || room.seal !== undefined) return;
    if (!isSameForm(form, room.state.form)) return;
    room.seal = seal;
    this.#tell(room);
  }

  #close(member: Member) {
    const code = this.#codes.get(member);
    if (code !== undefined && this.#rooms.get(code)?.host === member) this.#remove(code);
  }

  #remove(code: string) {
    const room = this.#rooms.get(code)!;
    this.#rooms.delete(code);
    if (room.host) this.#codes.delete(room.host);
    for (const other of room.others.keys()) {
      this.#codes.delete(other);
      other.send({ type: 'closed' });
    }
  }

  #tell(room: Room) {
    const { phase, left } = room.state;
    const passed = phase === 'running' ? this.#now() - room.setAt : 0;
    const message: ServerMessage = {
      type: 'room',
      state: { ...room.state, left: left === null ? null : Math.max(0, left - passed) },
      others: room.others.size,
      busy: room.busy.size,
      host: !!room.host,
      desks: [...room.others.values()].flatMap(({ desk }) => desk ?? []),
    };
    if (room.seal !== undefined) message.seal = room.seal;
    for (const member of [room.host, ...room.others.keys()]) member?.send(message);
  }
}
