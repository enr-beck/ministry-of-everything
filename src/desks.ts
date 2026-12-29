/* Who has which tabs, by number of players. The counter always exists in addition.
   The texts are in src/lang under "desks" and "archive.steps.lists". */
export const PLAYERS = [2, 3, 4];

export const DESKS = {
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

/* The desk that opens circulars and helps with fires and quirks */
export const helperDesk = (players) =>
  Object.keys(DESKS[players]).find((k) => DESKS[players][k].includes('quirks'));
