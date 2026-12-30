/* Faults that hit a single desk while the devices are connected. Whoever is hit needs what another desk
   has. The counter only tells the room which fault it is. Everything about it comes from the code, but
   with random numbers of its own, so that a shift without a room stays the same. */
import { type Desk, desksFor, type Players, type Tab } from './desks.ts';
import type { RoomView } from './room.ts';
import type { RoomEvent } from './room-messages.ts';
import { SPECIES, type Species } from './rules.ts';
import { drawWith, randomFrom, readCode, type Shift } from './shift.ts';

export type StationFault = Extract<RoomEvent, 'jammedDrawer' | 'tornFees' | 'jammedLocker'>;
/* The ones with a lock. The page behind it cannot be read before it is open. */
export type Jam = Exclude<StationFault, 'tornFees'>;
/* The page that each fault makes useless. Whichever desk has it is hit. */
export const STATION_FAULTS: Record<StationFault, { tab: Tab }> = {
  jammedDrawer: { tab: 'files' },
  tornFees: { tab: 'fees' },
  jammedLocker: { tab: 'circulars' },
};
/* Other events hit every desk */
const isStationFault = (event: RoomEvent | null): event is StationFault =>
  event !== null && Object.hasOwn(STATION_FAULTS, event);
export const isJam = (fault: StationFault | undefined): fault is Jam =>
  fault === 'jammedDrawer' || fault === 'jammedLocker';

/* What it says on the locks. In every language they are easy to mix up when heard. */
export const PLATES = ['B 13', 'B 30', 'D 13', 'D 30', 'P 13', 'P 30'] as const;
export type Plate = (typeof PLATES)[number];
export const KEYS = 4;
/* How long a wrong key is stuck */
export const KEY_SECONDS = 10;
/* Rows missing in the table of fees. Each has a stain of its own at the edge. */
export const TORN_ROWS = 4;

export interface StationFaults {
  /* By the place of the case */
  at: Record<number, StationFault | undefined>;
  plates: Record<Jam, Plate>;
  /* The key for each lock, the same for the whole shift */
  keys: Record<Plate, number>;
  /* The place in this list is the stain. The scrap has the fees that belong to them. */
  torn: Species[];
  scrap: number[];
}

export function stationFaults(code: string, { cases, faults, fees, quirks }: Shift): StationFaults {
  const { players } = readCode(code)!;
  const { below, shuffle } = drawWith(randomFrom(`${code.slice(1)}-stations`));
  const [drawer, locker] = shuffle(PLATES) as [Plate, Plate];
  const opens = shuffle([0, 1, 2, 3, below(KEYS), below(KEYS)]);

  /* Not together with whatever already hits every desk or keeps the counter from everything else */
  const free = shuffle(
    Object.entries(faults).flatMap(([i, fault]) =>
      fault && fault.id !== 'powerCut' && fault.id !== 'boss' ? [Number(i)] : [],
    ),
  );
  /* Each of them at most once. Only the caretaker has a locker. */
  const kinds: StationFault[] = ['jammedDrawer', 'tornFees'];
  if (players === 4) kinds.push('jammedLocker');
  const chosen = shuffle(kinds).slice(0, free.length);
  const at: StationFaults['at'] = {};
  /* The drawer picks first, because the intern already makes enough of a mess of the files */
  if (chosen.includes('jammedDrawer')) {
    const place = free.findIndex((i) => faults[i]!.id !== 'intern');
    if (place >= 0) at[free.splice(place, 1)[0]!] = 'jammedDrawer';
  }
  for (const fault of chosen) if (fault !== 'jammedDrawer') at[free.pop()!] = fault;

  /* The fee that is needed is always missing, also for whoever falls for the shapeshifter */
  const tornAt = Object.keys(at).find((i) => at[Number(i)] === 'tornFees');
  const current = tornAt === undefined ? undefined : cases[Number(tornAt)]!.species;
  const needed: Species[] = current ? [current] : [];
  if (current === 'shapeshifter') needed.push(quirks.disguise.as);
  const others = shuffle(SPECIES.filter((k) => !needed.includes(k)));
  const torn = shuffle([...needed, ...others].slice(0, TORN_ROWS));
  return {
    at,
    plates: { jammedDrawer: drawer, jammedLocker: locker },
    keys: Object.fromEntries(PLATES.map((x, i) => [x, opens[i]!])) as Record<Plate, number>,
    torn,
    scrap: torn.map((k) => fees[k]),
  };
}

/* Which desk is hit, and which one has what it needs: the next one, or the counter if there is no other */
export function whoIsHit(fault: StationFault, players: Players) {
  const desks = desksFor(players);
  const at = desks.findIndex(([, tabs]) => tabs.includes(STATION_FAULTS[fault].tab));
  const hit = desks[at]![0];
  const helper: Desk | 'counter' =
    desks.length === 1 ? 'counter' : desks[(at + 1) % desks.length]![0];
  return { hit, helper };
}

/* The fault as this device has to show it. Only while everybody is connected, because otherwise the one
   who could help might not know about it. */
export function stationFault(room: RoomView | null, players: Players): StationFault | undefined {
  if (room?.status !== 'open' || !room.host || room.phase !== 'running') return;
  if (room.others < desksFor(players).length) return;
  return isStationFault(room.event) ? room.event : undefined;
}
