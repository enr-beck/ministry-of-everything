/* Who has which tabs, by number of players. The counter always exists in addition.
   The texts are in src/lang under "desks" and "archive.steps.lists". */
export const PLAYERS = [2, 3, 4] as const;
export type Players = (typeof PLAYERS)[number];

export type Desk = 'archive' | 'cashier' | 'caretaker';
/* Every place in a shift */
export type Seat = Desk | 'counter';
export type Tab =
  'steps' | 'motto' | 'rules' | 'files' | 'fees' | 'papers' | 'fax' | 'circulars' | 'quirks';

/* In the texts: what each desk has to do, by number of players */
export type DeskLists = Record<Players, Partial<Record<Desk, string[]>>>;

export const DESKS: Record<Players, Partial<Record<Desk, Tab[]>>> = {
  2: {
    archive: ['steps', 'motto', 'rules', 'files', 'fees', 'papers', 'fax', 'circulars', 'quirks'],
  },
  3: {
    archive: ['steps', 'motto', 'rules', 'files'],
    cashier: ['steps', 'fees', 'papers', 'fax', 'circulars', 'quirks'],
  },
  4: {
    archive: ['steps', 'motto', 'rules', 'files'],
    cashier: ['steps', 'fees', 'papers'],
    caretaker: ['steps', 'fax', 'circulars', 'quirks'],
  },
};

/* The desks for this number of players, each with its tabs */
export const desksFor = (players: Players) => Object.entries(DESKS[players]) as [Desk, Tab[]][];

/* Who sits where in the next shift, by where they sit now. Everyone moves up towards the counter, and the
   counter goes to the end. Desks that nobody has taken are skipped, so that somebody ends up at the counter. */
export type Seats = Partial<Record<Seat, Seat>>;
export function swapSeats(players: Players, taken: readonly Desk[]): Seats | undefined {
  const seats: Seat[] = ['counter', ...desksFor(players).map(([desk]) => desk)];
  const next = seats.findIndex((seat) => seat !== 'counter' && taken.includes(seat));
  if (next < 0) return;
  return Object.fromEntries(
    seats.map((seat, i) => [seat, seats[(i - next + seats.length) % seats.length]]),
  );
}

/* The desk that opens circulars and helps with fires and quirks */
export const helperDesk = (players: Players) =>
  desksFor(players).find(([, tabs]) => tabs.includes('quirks'))![0];

/* Whose furniture a tab belongs to. With four players every desk has only its own. Whoever has several
   desks at once finds the cabinet, the book and the locker again. */
export const furnitureOf = (tab: Tab, desk: Desk) =>
  tab === 'steps' ? desk : desksFor(4).find(([, tabs]) => tabs.includes(tab))![0];
