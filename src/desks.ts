/* Who has which tabs, by number of players. The counter always exists in addition.
   The texts are in src/lang under "desks" and "archive.steps.lists". */
export const PLAYERS = [2, 3, 4] as const;
export type Players = (typeof PLAYERS)[number];

export type Desk = 'archive' | 'cashier' | 'caretaker';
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

/* The desk that opens circulars and helps with fires and quirks */
export const helperDesk = (players: Players) =>
  desksFor(players).find(([, tabs]) => tabs.includes('quirks'))![0];
