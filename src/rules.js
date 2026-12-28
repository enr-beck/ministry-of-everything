/* The rules without any text. The wording for each entry is in src/lang, in the same order. */
export const APPROVED = 0;
export const REJECTED = 1;
export const ROOM_404 = 2;

export const FEES = [0, 5, 13, 40];
/* One step up or down, as far as there is one */
export const stepUp = (fee) => Math.min(FEES.length - 1, fee + 1);
export const stepDown = (fee) => Math.max(0, fee - 1);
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
   in a new order in every shift. At most two of them can be a fire and one a lunch break.
   With "motto", the whole shift has one of the MOTTOS. */
export const LEVELS = {
  internship: { cases: 5, minutes: 10, motto: false, faults: [] },
  clerk: { cases: 5, minutes: 10, motto: true, faults: ['fire', 'fire', 'powerCut', 'lunchBreak'] },
  headOfOffice: {
    cases: 6,
    minutes: 8,
    motto: true,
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
/* Whoever was rejected comes back this many cases later at the earliest, with one of so many opening
   lines in src/lang */
export const RETURN_AFTER = 2;
export const GRUMBLES = 3;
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

/* The first line that fits decides the stamp. Two requests in a row are easy to mix up on purpose,
   so every story in src/lang may only fit one of the two. */
export const REQUESTS = [
  {
    id: 'coffinParking',
    lines: [
      [banned, REJECTED],
      [is('vampire'), APPROVED],
      [(c) => !old(c), ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'coffinReturn',
    lines: [
      [(c) => c.warnings > 1, REJECTED],
      [unsigned, ROOM_404],
      [brings('plant'), ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'hauntingPermit',
    lines: [
      [(c) => c.species === 'ghost' && unsigned(c), APPROVED],
      [unsigned, REJECTED],
      [wears('topHat'), ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'hauntingComplaint',
    lines: [
      [is('ghost'), REJECTED],
      [old, REJECTED],
      [wears('hardHat'), APPROVED],
      [always, ROOM_404],
    ],
  },
  {
    id: 'dragonUpstairs',
    lines: [
      [wears('hardHat'), APPROVED],
      [brings('chicken'), REJECTED],
      [warned, REJECTED],
      [always, ROOM_404],
    ],
  },
  {
    id: 'dragonGroundFloor',
    lines: [
      [brings('chicken'), APPROVED],
      [wears('flowers'), REJECTED],
      [evenNumber, ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'curseRenewal',
    lines: [
      [(c) => c.species === 'witch' && c.warnings < 2, APPROVED],
      [redInk, ROOM_404],
      [banned, REJECTED],
      [evenNumber, APPROVED],
      [always, REJECTED],
    ],
  },
  {
    id: 'curseFirst',
    lines: [
      [is('witch'), ROOM_404],
      [redInk, APPROVED],
      [warned, REJECTED],
      [always, APPROVED],
    ],
  },
  {
    id: 'gravityExemption',
    lines: [
      [brings('umbrella'), APPROVED],
      [(c) => c.species === 'ghost' || c.species === 'alien', REJECTED],
      [old, ROOM_404],
      [always, REJECTED],
    ],
  },
  {
    id: 'gravityReturn',
    lines: [
      [brings('suitcase'), APPROVED],
      [is('robot'), REJECTED],
      [wears('none'), ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'shadowExchange',
    lines: [
      [is('vampire'), REJECTED],
      [brings('suitcase'), APPROVED],
      [byThree, ROOM_404],
      [always, REJECTED],
    ],
  },
  {
    id: 'shadowLoss',
    lines: [
      [is('vampire'), ROOM_404],
      [wears('topHat'), REJECTED],
      [(c) => !old(c), APPROVED],
      [always, REJECTED],
    ],
  },
  {
    id: 'mondayAbolition',
    lines: [
      [on('monday'), ROOM_404],
      [wears('flowers'), APPROVED],
      [is('robot'), REJECTED],
      [always, APPROVED],
    ],
  },
  {
    id: 'weekendExtension',
    lines: [
      [on('friday'), APPROVED],
      [banned, REJECTED],
      [brings('suitcase'), ROOM_404],
      [always, REJECTED],
    ],
  },
  {
    id: 'timeTravelPast',
    lines: [
      [is('troll'), ROOM_404],
      [old, REJECTED],
      [wears('topHat'), APPROVED],
      [unsigned, ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'timeTravelFuture',
    lines: [
      [is('shapeshifter'), ROOM_404],
      [old, APPROVED],
      [brings('plant'), REJECTED],
      [byThree, ROOM_404],
      [always, APPROVED],
    ],
  },
  {
    id: 'treasureBurial',
    lines: [
      [is('dragon'), REJECTED],
      [brings('chicken'), ROOM_404],
      [warned, REJECTED],
      [always, APPROVED],
    ],
  },
  {
    id: 'treasureDig',
    lines: [
      [is('dwarf'), APPROVED],
      [(c) => c.warnings > 1, REJECTED],
      [wears('hardHat'), APPROVED],
      [always, ROOM_404],
    ],
  },
];

/* Who pays nothing at full moon */
export const NIGHT_SPECIES = ['vampire', 'ghost', 'witch'];

/* The motto of a shift is one special rule for all of its cases. "applicant" changes what the rules get
   to see, "result" changes the result, before any circulars. */
export const MOTTOS = {
  fullMoon: { result: (r, c) => (NIGHT_SPECIES.includes(c.species) ? { ...r, fee: 0 } : r) },
  openDay: { result: (r) => ({ ...r, stamp: r.stamp === REJECTED ? ROOM_404 : r.stamp }) },
  inspection: { applicant: (c) => ({ ...c, warnings: c.warnings * 2 }) },
  savingsWeek: { result: (r, c, shift) => ({ ...r, paper: shift.papers[c.item] }) },
  anniversary: { result: (r, c) => (old(c) ? r : { ...r, fee: stepDown(r.fee) }) },
};

/* What a circular "changes" says how it works. Those for the stamp, the fee or the paper get the finished
   result and the case. Those for the case change what the rules get to see. "previous" cancels the circular
   before it, so it only ever comes second. The two circulars of a shift never change the same thing.
   None of them may ask for age, signature or number, because the robot only answers three questions. */
export const CIRCULARS = [
  {
    id: 'stampsSwapped',
    changes: 'stamp',
    apply: (r) => ({ ...r, stamp: [REJECTED, APPROVED, ROOM_404][r.stamp] }),
  },
  { id: 'coffeePrice', changes: 'fee', apply: (r) => ({ ...r, fee: stepUp(r.fee) }) },
  {
    id: 'noPink',
    changes: 'paper',
    apply: (r) => ({ ...r, paper: r.paper === PINK ? BLUE : r.paper }),
  },
  {
    id: 'no404',
    changes: 'stamp',
    apply: (r) => ({ ...r, stamp: r.stamp === ROOM_404 ? REJECTED : r.stamp }),
  },
  {
    id: 'noYellow',
    changes: 'paper',
    apply: (r) => ({ ...r, paper: r.paper === YELLOW ? PINK : r.paper }),
  },
  {
    id: 'secondSignature',
    changes: 'stamp',
    apply: (r) => ({ ...r, stamp: r.stamp === APPROVED ? ROOM_404 : r.stamp }),
  },
  {
    id: 'plantsWelcome',
    changes: 'stamp',
    apply: (r, c) => ({ ...r, stamp: c.item === 'plant' ? APPROVED : r.stamp }),
  },
  { id: 'sale', changes: 'fee', apply: (r) => ({ ...r, fee: stepDown(r.fee) }) },
  {
    id: 'rejectionFee',
    changes: 'fee',
    apply: (r) => ({ ...r, fee: r.stamp === REJECTED ? stepUp(r.fee) : r.fee }),
  },
  {
    id: 'chickenFee',
    changes: 'fee',
    apply: (r, c) => ({ ...r, fee: c.item === 'chicken' ? stepUp(r.fee) : r.fee }),
  },
  {
    id: 'blueWashed',
    changes: 'paper',
    apply: (r) => ({ ...r, paper: r.paper === BLUE ? PINK : r.paper }),
  },
  {
    id: 'approvedYellow',
    changes: 'paper',
    apply: (r) => ({ ...r, paper: r.stamp === APPROVED ? YELLOW : r.paper }),
  },
  { id: 'hatsOff', changes: 'case', apply: (c) => ({ ...c, hat: 'none' }) },
  { id: 'warningsExpired', changes: 'case', apply: (c) => ({ ...c, warnings: 0 }) },
  { id: 'joke', changes: 'previous' },
];

/* What the robot answers. Three of these are always enough. */
export const QUESTIONS = [
  { id: 'old', answer: old },
  { id: 'signed', answer: (c) => !unsigned(c) },
  { id: 'signedRed', answer: redInk },
  { id: 'evenNumber', answer: evenNumber },
  { id: 'byThree', answer: byThree },
];
