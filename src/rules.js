/* The rules without any text. The wording for each entry is in src/lang, in the same order. */
export const APPROVED = 0;
export const REJECTED = 1;
export const ROOM_404 = 2;

export const FEES = [0, 5, 13, 40];
export const PINK = 0;
export const YELLOW = 1;
export const BLUE = 2;

export const SPECIES = [
  'vampire',
  'ghost',
  'robot',
  'witch',
  'dwarf',
  'alien',
  'dragon',
  'troll',
  'shapeshifter',
];
export const HATS = ['none', 'topHat', 'hardHat', 'flowers'];
export const ITEMS = ['umbrella', 'chicken', 'suitcase', 'plant'];
export const AGES = [7, 34, 61, 99, 100, 212, 481];
export const SIGNATURES = ['blue', 'red', 'missing'];
/* The office is closed at weekends. Every shift takes place on one of these days. */
export const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
export const LAMPS = ['red', 'white', 'blue'];
export const SYMBOLS = ['snail', 'pretzel', 'anchor'];
/* Number of buttons on the burning fax machine and of stools for the dwarf */
export const GRIPS = 4;
export const STOOLS = 4;

/* How difficult a shift is. The first case is always quiet. After that every case has one of the faults,
   in a new order in every shift. At most two of them can be a fire and one a lunch break. */
export const LEVELS = {
  internship: { cases: 5, minutes: 10, faults: [] },
  clerk: { cases: 5, minutes: 10, faults: ['fire', 'fire', 'powerCut', 'lunchBreak'] },
  headOfOffice: {
    cases: 6,
    minutes: 8,
    faults: ['fire', 'fire', 'powerCut', 'powerCut', 'lunchBreak'],
  },
};
export const MAX_COMPLAINTS = 3;
/* Seconds until the vampire crumbles and until the ghost's form is empty */
export const VAMPIRE_SECONDS = 90;
export const GHOST_SECONDS = 20;
/* How long the counter has their mouth full */
export const LUNCH_SECONDS = 30;
export const ROBOT_QUESTIONS = 3;
/* Most letters of the name that the dragon burns */
export const BURNT_LETTERS = 7;
/* Every head of the troll has one of these, and they show which one is honest */
export const TROLL_MARKS = ['noseRing', 'eyePatch', 'plaster', 'monocle'];
/* Who the shapeshifter pretends to be, and the detail that is wrong. They are the ones listed for the
   real vampire and witch under "species" in src/lang. */
export const DISGUISES = {
  vampire: ['skin', 'fangs', 'collar'],
  witch: ['skin', 'nose', 'wart'],
};

const always = () => true;
const old = (c) => c.age >= 100;
const unsigned = (c) => c.signature === 'missing';
const redInk = (c) => c.signature === 'red';
const evenNumber = (c) => c.number % 2 === 0;
const byThree = (c) => c.number % 3 === 0;
const banned = (c) => c.banned;
const warned = (c) => c.warnings > 0;
const is = (species) => (c) => c.species === species;
const wears = (hat) => (c) => c.hat === hat;
const brings = (item) => (c) => c.item === item;
const on = (day) => (c) => c.day === day;

/* Every request has several versions of its rules, and the shift code decides which one applies. The
   first line that fits decides the stamp. Two requests in a row are easy to mix up on purpose,
   so every story in src/lang may only fit one of the two. The example on the page "How to play" uses
   the first version. */
export const REQUESTS = [
  {
    id: 'coffinParking',
    versions: [
      [
        [banned, REJECTED],
        [is('vampire'), APPROVED],
        [(c) => !old(c), ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), ROOM_404],
        [is('vampire'), REJECTED],
        [redInk, APPROVED],
        [evenNumber, REJECTED],
        [always, APPROVED],
      ],
      [
        [old, APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [wears('hardHat'), APPROVED],
        [always, ROOM_404],
      ],
    ],
  },
  {
    id: 'coffinReturn',
    versions: [
      [
        [(c) => c.warnings > 1, REJECTED],
        [unsigned, ROOM_404],
        [brings('plant'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('vampire'), ROOM_404],
        [banned, REJECTED],
        [unsigned, APPROVED],
        [wears('topHat'), REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), APPROVED],
        [warned, ROOM_404],
        [old, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'hauntingPermit',
    versions: [
      [
        [(c) => c.species === 'ghost' && unsigned(c), APPROVED],
        [unsigned, REJECTED],
        [wears('topHat'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('ghost'), REJECTED],
        [wears('flowers'), REJECTED],
        [old, APPROVED],
        [warned, ROOM_404],
        [always, APPROVED],
      ],
      [
        [wears('none'), ROOM_404],
        [redInk, APPROVED],
        [banned, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'hauntingComplaint',
    versions: [
      [
        [is('ghost'), REJECTED],
        [old, REJECTED],
        [wears('hardHat'), APPROVED],
        [always, ROOM_404],
      ],
      [
        [brings('chicken'), REJECTED],
        [is('ghost'), APPROVED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
      [
        [banned, ROOM_404],
        [old, APPROVED],
        [evenNumber, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'dragonUpstairs',
    versions: [
      [
        [wears('hardHat'), APPROVED],
        [brings('chicken'), REJECTED],
        [warned, REJECTED],
        [always, ROOM_404],
      ],
      [
        [is('dragon'), APPROVED],
        [wears('hardHat'), ROOM_404],
        [brings('plant'), REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('chicken'), APPROVED],
        [redInk, REJECTED],
        [byThree, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'dragonGroundFloor',
    versions: [
      [
        [brings('chicken'), APPROVED],
        [wears('flowers'), REJECTED],
        [evenNumber, ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('dragon'), ROOM_404],
        [brings('chicken'), REJECTED],
        [brings('umbrella'), APPROVED],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('flowers'), APPROVED],
        [wears('none'), REJECTED],
        [unsigned, ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'curseRenewal',
    versions: [
      [
        [(c) => c.species === 'witch' && c.warnings < 2, APPROVED],
        [redInk, ROOM_404],
        [banned, REJECTED],
        [evenNumber, APPROVED],
        [always, REJECTED],
      ],
      [
        [is('witch'), REJECTED],
        [(c) => c.warnings > 1, ROOM_404],
        [brings('chicken'), APPROVED],
        [redInk, REJECTED],
        [always, APPROVED],
      ],
      [
        [old, APPROVED],
        [unsigned, ROOM_404],
        [wears('topHat'), APPROVED],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'curseFirst',
    versions: [
      [
        [is('witch'), ROOM_404],
        [redInk, APPROVED],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [is('witch'), APPROVED],
        [wears('flowers'), REJECTED],
        [banned, ROOM_404],
        [always, APPROVED],
      ],
      [
        [redInk, REJECTED],
        [brings('plant'), ROOM_404],
        [evenNumber, APPROVED],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'gravityExemption',
    versions: [
      [
        [brings('umbrella'), APPROVED],
        [(c) => c.species === 'ghost' || c.species === 'alien', REJECTED],
        [old, ROOM_404],
        [always, REJECTED],
      ],
      [
        [brings('suitcase'), REJECTED],
        [is('alien'), APPROVED],
        [wears('none'), APPROVED],
        [warned, ROOM_404],
        [always, REJECTED],
      ],
      [
        [is('dragon'), REJECTED],
        [brings('umbrella'), ROOM_404],
        [unsigned, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'gravityReturn',
    versions: [
      [
        [brings('suitcase'), APPROVED],
        [is('robot'), REJECTED],
        [wears('none'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), ROOM_404],
        [(c) => c.species === 'ghost' || c.species === 'alien', REJECTED],
        [byThree, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('hardHat'), APPROVED],
        [brings('chicken'), REJECTED],
        [old, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'shadowExchange',
    versions: [
      [
        [is('vampire'), REJECTED],
        [brings('suitcase'), APPROVED],
        [byThree, ROOM_404],
        [always, REJECTED],
      ],
      [
        [is('vampire'), APPROVED],
        [wears('topHat'), REJECTED],
        [(c) => !old(c), APPROVED],
        [always, ROOM_404],
      ],
      [
        [is('ghost'), REJECTED],
        [redInk, ROOM_404],
        [brings('umbrella'), APPROVED],
        [warned, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'shadowLoss',
    versions: [
      [
        [is('vampire'), ROOM_404],
        [wears('topHat'), REJECTED],
        [(c) => !old(c), APPROVED],
        [always, REJECTED],
      ],
      [
        [is('vampire'), REJECTED],
        [brings('umbrella'), ROOM_404],
        [evenNumber, APPROVED],
        [always, REJECTED],
      ],
      [
        [is('shapeshifter'), ROOM_404],
        [brings('plant'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'mondayAbolition',
    versions: [
      [
        [on('monday'), ROOM_404],
        [wears('flowers'), APPROVED],
        [is('robot'), REJECTED],
        [always, APPROVED],
      ],
      [
        [on('monday'), APPROVED],
        [brings('suitcase'), ROOM_404],
        [old, REJECTED],
        [always, APPROVED],
      ],
      [
        [on('friday'), REJECTED],
        [is('robot'), APPROVED],
        [wears('hardHat'), ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'weekendExtension',
    versions: [
      [
        [on('friday'), APPROVED],
        [banned, REJECTED],
        [brings('suitcase'), ROOM_404],
        [always, REJECTED],
      ],
      [
        [on('friday'), REJECTED],
        [is('vampire'), ROOM_404],
        [wears('flowers'), APPROVED],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [on('monday'), APPROVED],
        [brings('umbrella'), ROOM_404],
        [(c) => !old(c), REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'timeTravelPast',
    versions: [
      [
        [is('troll'), ROOM_404],
        [old, REJECTED],
        [wears('topHat'), APPROVED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('robot'), REJECTED],
        [old, APPROVED],
        [brings('chicken'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('topHat'), REJECTED],
        [brings('plant'), APPROVED],
        [redInk, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'timeTravelFuture',
    versions: [
      [
        [is('shapeshifter'), ROOM_404],
        [old, APPROVED],
        [brings('plant'), REJECTED],
        [byThree, ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('robot'), APPROVED],
        [old, REJECTED],
        [brings('suitcase'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('plant'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [wears('none'), ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'treasureBurial',
    versions: [
      [
        [is('dragon'), REJECTED],
        [brings('chicken'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [is('dwarf'), REJECTED],
        [brings('chicken'), APPROVED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
      [
        [is('dragon'), APPROVED],
        [brings('suitcase'), REJECTED],
        [wears('hardHat'), APPROVED],
        [evenNumber, ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'treasureDig',
    versions: [
      [
        [is('dwarf'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [wears('hardHat'), APPROVED],
        [always, ROOM_404],
      ],
      [
        [is('dwarf'), ROOM_404],
        [brings('chicken'), APPROVED],
        [old, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('hardHat'), REJECTED],
        [wears('flowers'), ROOM_404],
        [byThree, APPROVED],
        [always, REJECTED],
      ],
    ],
  },
];

/* Circulars change the result, in the order in which they arrive */
export const CIRCULARS = [
  { id: 'stampsSwapped', apply: (r) => ({ ...r, stamp: [REJECTED, APPROVED, ROOM_404][r.stamp] }) },
  { id: 'coffeePrice', apply: (r) => ({ ...r, fee: Math.min(FEES.length - 1, r.fee + 1) }) },
  { id: 'noPink', apply: (r) => ({ ...r, paper: r.paper === PINK ? BLUE : r.paper }) },
  { id: 'no404', apply: (r) => ({ ...r, stamp: r.stamp === ROOM_404 ? REJECTED : r.stamp }) },
  { id: 'noYellow', apply: (r) => ({ ...r, paper: r.paper === YELLOW ? PINK : r.paper }) },
];

/* What the robot answers. Three of these are always enough. */
export const QUESTIONS = [
  { id: 'old', answer: old },
  { id: 'signed', answer: (c) => !unsigned(c) },
  { id: 'signedRed', answer: redInk },
  { id: 'evenNumber', answer: evenNumber },
  { id: 'byThree', answer: byThree },
];
