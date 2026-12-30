/* The rules without any text. The wording for each entry is in src/lang, in the same order. */
export const APPROVED = 0;
export const REJECTED = 1;
export const ROOM_404 = 2;

/* What a case leads to: places in "stamps" and "papers" in src/lang and in FEES */
export interface Result {
  stamp: number;
  fee: number;
  paper: number;
}

export const FEES = [0, 5, 13, 40];
/* One step up or down, as far as there is one */
export const stepUp = (fee: number) => Math.min(FEES.length - 1, fee + 1);
export const stepDown = (fee: number) => Math.max(0, fee - 1);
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
  'medusa',
  'mermaid',
  'werewolf',
] as const;
export type Species = (typeof SPECIES)[number];
export const HATS = ['none', 'topHat', 'hardHat', 'flowers'] as const;
export type Hat = (typeof HATS)[number];
export const ITEMS = ['umbrella', 'chicken', 'suitcase', 'plant'] as const;
export type Item = (typeof ITEMS)[number];
export const AGES = [7, 34, 61, 99, 100, 212, 481];
export const SIGNATURES = ['blue', 'red', 'missing'] as const;
export type Signature = (typeof SIGNATURES)[number];
/* The office is closed at weekends. Every shift takes place on one of these days. */
export const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'] as const;
export type Day = (typeof DAYS)[number];
export const LAMPS = ['red', 'white', 'blue'] as const;
export type Lamp = (typeof LAMPS)[number];
export const SYMBOLS = ['snail', 'pretzel', 'anchor'] as const;
export type FaxSymbol = (typeof SYMBOLS)[number];
/* Number of buttons on the burning fax machine and of stools for the dwarf */
export const GRIPS = 4;
export const STOOLS = 4;
/* The phase of the moon is the same for the whole shift, like the day */
export const MOONS = ['new', 'waxing', 'full', 'waning'] as const;
export type Moon = (typeof MOONS)[number];
/* What floats in the mermaid's bathtub shows which of the kinds of water it needs */
export const FLOATS = ['duck', 'boat', 'bottle', 'lily'] as const;
export type Float = (typeof FLOATS)[number];
export const WATERS = 4;
/* Number of things that can calm the werewolf */
export const TREATS = 3;

/* The interns' idea of order. Three are enough, because only three files have names that sound alike.
   They are also told apart without seeing red and green: one is dark, one light and one in between. */
export const EYES = ['blue', 'yellow', 'red'] as const;
export type Eyes = (typeof EYES)[number];

/* How difficult a shift is. The first case is always quiet. After that every case has one of the faults,
   drawn anew for every shift. None comes more often than it is in the list, and there are at least as many
   as cases that need one. At most two of them can be a fire.
   With "motto", the whole shift has one of the MOTTOS. */
export type LevelId = 'internship' | 'clerk' | 'headOfOffice';
export type FaultId = 'fire' | 'powerCut' | 'lunchBreak' | 'blockedTube' | 'intern' | 'boss';
const FAULTS: readonly FaultId[] = [
  'fire',
  'fire',
  'powerCut',
  'lunchBreak',
  'blockedTube',
  'intern',
  'boss',
];
export interface Level {
  cases: number;
  minutes: number;
  motto: boolean;
  faults: readonly FaultId[];
}
export const LEVELS: Record<LevelId, Level> = {
  internship: { cases: 5, minutes: 10, motto: false, faults: [] },
  clerk: { cases: 5, minutes: 10, motto: true, faults: FAULTS },
  headOfOffice: {
    cases: 6,
    minutes: 8,
    motto: true,
    faults: [...FAULTS, 'powerCut'],
  },
};
/* How much time there is, compared to the minutes of the level. Only the clock at the counter depends
   on it, so it is not part of the code. 0 means that there is no clock. */
export const TIMES = { tight: 0.7, normal: 1, plenty: 1.5, none: 0 };
export type TimeId = keyof typeof TIMES;
export const minutesFor = (level: LevelId, time: TimeId) =>
  Math.round(LEVELS[level].minutes * TIMES[time]);
export const MAX_COMPLAINTS = 3;
/* Seconds until the vampire crumbles and until the ghost's form is empty */
/* After that, whoever is at the counter gets impatient. It only shows. */
export const IMPATIENT_SECONDS = 45;
export const VAMPIRE_SECONDS = 90;
export const GHOST_SECONDS = 20;
/* Seconds until the mermaid's bathtub is empty and until the werewolf eats the form */
export const BATHTUB_SECONDS = 60;
export const WEREWOLF_SECONDS = 45;
/* How long the counter has their mouth full */
export const LUNCH_SECONDS = 30;
/* The boss comes this long after the case has begun and stays for a while. Whoever does not type for some
   seconds is caught, but gets longer for the first key. After being annoyed so often, the boss gives up. */
export const BOSS_AFTER_SECONDS = 15;
export const BOSS_SECONDS = 10;
export const BOSS_IDLE_SECONDS = 2;
export const BOSS_FIRST_KEY_SECONDS = 4;
export const BOSS_PATIENCE = 3;
/* If the devices are connected, the boss comes to all desks at once. The others have this long to press
   their button, and each desk that is too late costs the team time. */
export const BOSS_EVERYONE_SECONDS = 5;
export const BOSS_LATE_SECONDS = 10;
/* The devices are not connected. Whoever pulls the lever of the tube post gets a number that depends on the
   time, so two numbers show how far apart the pulls were. If the clock of a device is wrong, that can never
   work, so the file comes loose by itself after some tries. */
export const TUBE_NUMBERS = 100;
export const TUBE_SECONDS_APART = 2;
export const TUBE_TRIES = 3;
export const pressureAt = (time: number) => Math.floor(time / 1000) % TUBE_NUMBERS;
export function pulledTogether(a: number, b: number) {
  const apart = Math.abs(a - b);
  return Math.min(apart, TUBE_NUMBERS - apart) <= TUBE_SECONDS_APART;
}
export const ROBOT_QUESTIONS = 3;
/* Whoever was rejected comes back this many cases later at the earliest, with one of so many opening
   lines in src/lang */
export const RETURN_AFTER = 2;
export const GRUMBLES = 3;
/* Most letters of the name that the dragon burns */
export const BURNT_LETTERS = 7;
/* Every head of the troll has one of these, and they show which one is honest */
export const TROLL_MARKS = ['noseRing', 'eyePatch', 'plaster', 'monocle'] as const;
export type TrollMark = (typeof TROLL_MARKS)[number];
/* Who the shapeshifter pretends to be, and the detail that is wrong. They are the ones listed for the
   real vampire and witch under "species" in src/lang. */
export const DISGUISES = {
  vampire: ['skin', 'fangs', 'collar'],
  witch: ['skin', 'nose', 'wart'],
} as const;
export type Disguise = keyof typeof DISGUISES;
export type Tell = (typeof DISGUISES)[Disguise][number];

/* What the rules know about a case */
export interface Facts {
  species: Species;
  /* Place in REQUESTS */
  request: number;
  hat: Hat;
  item: Item;
  age: number;
  signature: Signature;
  number: number;
  warnings: number;
  banned: boolean;
  day: Day;
}
type Condition = (c: Facts) => boolean;

const always: Condition = () => true;
const old: Condition = (c) => c.age >= 100;
const unsigned: Condition = (c) => c.signature === 'missing';
const redInk: Condition = (c) => c.signature === 'red';
const evenNumber: Condition = (c) => c.number % 2 === 0;
const byThree: Condition = (c) => c.number % 3 === 0;
const banned: Condition = (c) => c.banned;
const warned: Condition = (c) => c.warnings > 0;
const is =
  (species: Species): Condition =>
  (c) =>
    c.species === species;
const wears =
  (hat: Hat): Condition =>
  (c) =>
    c.hat === hat;
const brings =
  (item: Item): Condition =>
  (c) =>
    c.item === item;
const on =
  (day: Day): Condition =>
  (c) =>
    c.day === day;

export type RequestId =
  | 'coffinParking'
  | 'coffinReturn'
  | 'hauntingPermit'
  | 'hauntingComplaint'
  | 'dragonUpstairs'
  | 'dragonGroundFloor'
  | 'curseRenewal'
  | 'curseFirst'
  | 'gravityExemption'
  | 'gravityReturn'
  | 'shadowExchange'
  | 'shadowLoss'
  | 'mondayAbolition'
  | 'weekendExtension'
  | 'timeTravelPast'
  | 'timeTravelFuture'
  | 'treasureBurial'
  | 'treasureDig'
  | 'humanRecognition'
  | 'applianceRecognition'
  | 'saucerLanding'
  | 'saucerLaunch'
  | 'tollIntroduction'
  | 'tollIncrease'
  | 'statueInstallation'
  | 'statueRemoval'
  | 'bathingPermit'
  | 'bathingBan'
  | 'dogTaxRegistration'
  | 'dogTaxCancellation';
/* When a line fits, and the stamp it leads to */
export type Line = readonly [fits: Condition, stamp: number];

/* Every request has several versions of its rules, and the shift code decides which one applies. The
   first line that fits decides the stamp. Two requests in a row are easy to mix up on purpose,
   so every story in src/lang may only fit one of the two. The example on the page "How to play" uses
   the first version.
   Those with "only" at the end are never made by anybody else. The vampire and the witch have none, because
   the shapeshifter pretends to be one of them, and nobody should be able to tell from the request. */
export interface Request {
  id: RequestId;
  only?: Species;
  versions: readonly Line[][];
}
/* How often somebody with requests of their own makes one of them */
export const OWN_REQUEST_CHANCE = 0.5;
export const REQUESTS: readonly Request[] = [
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
  {
    id: 'humanRecognition',
    only: 'robot',
    versions: [
      [
        [wears('topHat'), APPROVED],
        [redInk, REJECTED],
        [old, ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('umbrella'), REJECTED],
        [wears('none'), ROOM_404],
        [byThree, REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('chicken'), APPROVED],
        [warned, REJECTED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'applianceRecognition',
    only: 'robot',
    versions: [
      [
        [brings('plant'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [old, ROOM_404],
        [always, APPROVED],
      ],
      [
        [wears('none'), APPROVED],
        [banned, REJECTED],
        [redInk, ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), ROOM_404],
        [old, APPROVED],
        [evenNumber, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'saucerLanding',
    only: 'alien',
    versions: [
      [
        [brings('umbrella'), REJECTED],
        [wears('hardHat'), APPROVED],
        [evenNumber, ROOM_404],
        [always, REJECTED],
      ],
      [
        [on('monday'), ROOM_404],
        [brings('chicken'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), APPROVED],
        [old, REJECTED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'saucerLaunch',
    only: 'alien',
    versions: [
      [
        [brings('suitcase'), APPROVED],
        [on('friday'), REJECTED],
        [byThree, ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('plant'), REJECTED],
        [wears('flowers'), ROOM_404],
        [redInk, APPROVED],
        [always, REJECTED],
      ],
      [
        [brings('chicken'), ROOM_404],
        [banned, APPROVED],
        [warned, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'tollIntroduction',
    only: 'troll',
    versions: [
      [
        [old, APPROVED],
        [wears('topHat'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('suitcase'), APPROVED],
        [banned, REJECTED],
        [evenNumber, ROOM_404],
        [always, REJECTED],
      ],
      [
        [wears('hardHat'), REJECTED],
        [unsigned, ROOM_404],
        [brings('chicken'), APPROVED],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'tollIncrease',
    only: 'troll',
    versions: [
      [
        [brings('umbrella'), ROOM_404],
        [(c) => c.warnings > 1, REJECTED],
        [wears('none'), APPROVED],
        [always, ROOM_404],
      ],
      [
        [on('friday'), APPROVED],
        [old, REJECTED],
        [wears('hardHat'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('chicken'), REJECTED],
        [byThree, APPROVED],
        [banned, ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'statueInstallation',
    only: 'medusa',
    versions: [
      [
        [brings('plant'), APPROVED],
        [wears('hardHat'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [redInk, REJECTED],
        [old, APPROVED],
        [brings('suitcase'), ROOM_404],
        [always, APPROVED],
      ],
      [
        [banned, ROOM_404],
        [wears('topHat'), APPROVED],
        [evenNumber, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'statueRemoval',
    only: 'medusa',
    versions: [
      [
        [wears('hardHat'), APPROVED],
        [brings('suitcase'), REJECTED],
        [unsigned, ROOM_404],
        [always, REJECTED],
      ],
      [
        [old, REJECTED],
        [wears('flowers'), APPROVED],
        [(c) => c.warnings > 1, ROOM_404],
        [always, APPROVED],
      ],
      [
        [brings('chicken'), APPROVED],
        [brings('plant'), ROOM_404],
        [redInk, REJECTED],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'bathingPermit',
    only: 'mermaid',
    versions: [
      [
        [brings('umbrella'), REJECTED],
        [wears('topHat'), APPROVED],
        [byThree, ROOM_404],
        [always, APPROVED],
      ],
      [
        [on('friday'), ROOM_404],
        [brings('chicken'), REJECTED],
        [old, APPROVED],
        [always, REJECTED],
      ],
      [
        [wears('flowers'), APPROVED],
        [(c) => c.warnings > 1, REJECTED],
        [unsigned, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'bathingBan',
    only: 'mermaid',
    versions: [
      [
        [old, APPROVED],
        [brings('suitcase'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('topHat'), APPROVED],
        [brings('umbrella'), REJECTED],
        [evenNumber, ROOM_404],
        [always, REJECTED],
      ],
      [
        [brings('plant'), ROOM_404],
        [redInk, APPROVED],
        [banned, ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
  {
    id: 'dogTaxRegistration',
    only: 'werewolf',
    versions: [
      [
        [brings('chicken'), REJECTED],
        [(c) => c.warnings > 1, ROOM_404],
        [wears('none'), APPROVED],
        [always, REJECTED],
      ],
      [
        [old, APPROVED],
        [unsigned, ROOM_404],
        [wears('flowers'), REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('umbrella'), APPROVED],
        [banned, REJECTED],
        [evenNumber, ROOM_404],
        [always, APPROVED],
      ],
    ],
  },
  {
    id: 'dogTaxCancellation',
    only: 'werewolf',
    versions: [
      [
        [brings('suitcase'), APPROVED],
        [on('monday'), ROOM_404],
        [warned, REJECTED],
        [always, APPROVED],
      ],
      [
        [wears('topHat'), APPROVED],
        [brings('chicken'), ROOM_404],
        [redInk, REJECTED],
        [always, APPROVED],
      ],
      [
        [brings('plant'), REJECTED],
        [old, APPROVED],
        [(c) => c.warnings > 1, ROOM_404],
        [always, REJECTED],
      ],
    ],
  },
];

/* Who pays nothing at full moon */
export const NIGHT_SPECIES: readonly Species[] = ['vampire', 'ghost', 'witch', 'werewolf'];

/* The part of a shift that decides the results. The example on the page "How to play" only has the fees
   and papers that its case needs. */
export interface Solvable {
  motto?: MottoId | undefined;
  cases: readonly Facts[];
  /* For each request the version of its rules */
  versions: readonly number[];
  /* Places in FEES, and the colours of the paper */
  fees: Partial<Record<Species, number>>;
  papers: Partial<Record<Item, number>>;
  /* Places in CIRCULARS, and the case from which each one applies */
  circulars: readonly { id: number; from: number }[];
}

/* The motto of a shift is one special rule for all of its cases. "applicant" changes what the rules get
   to see, "result" changes the result, before any circulars. */
export type MottoId = 'fullMoon' | 'openDay' | 'inspection' | 'savingsWeek' | 'anniversary';
export interface Motto {
  applicant?: (c: Facts) => Facts;
  result?: (r: Result, c: Facts, shift: Pick<Solvable, 'papers'>) => Result;
}
export const MOTTOS: Record<MottoId, Motto> = {
  fullMoon: { result: (r, c) => (NIGHT_SPECIES.includes(c.species) ? { ...r, fee: 0 } : r) },
  openDay: { result: (r) => ({ ...r, stamp: r.stamp === REJECTED ? ROOM_404 : r.stamp }) },
  inspection: { applicant: (c) => ({ ...c, warnings: c.warnings * 2 }) },
  savingsWeek: { result: (r, c, shift) => ({ ...r, paper: shift.papers[c.item]! }) },
  anniversary: { result: (r, c) => (old(c) ? r : { ...r, fee: stepDown(r.fee) }) },
};

export type CircularId =
  | 'stampsSwapped'
  | 'coffeePrice'
  | 'noPink'
  | 'no404'
  | 'noYellow'
  | 'secondSignature'
  | 'plantsWelcome'
  | 'sale'
  | 'rejectionFee'
  | 'chickenFee'
  | 'blueWashed'
  | 'approvedYellow'
  | 'hatsOff'
  | 'warningsExpired'
  | 'joke';
export type Circular = { id: CircularId } & (
  | { changes: 'stamp' | 'fee' | 'paper'; apply: (r: Result, c: Facts) => Result }
  | { changes: 'case'; apply: (c: Facts) => Facts }
  | { changes: 'previous' }
);

/* What a circular "changes" says how it works. Those for the stamp, the fee or the paper get the finished
   result and the case. Those for the case change what the rules get to see. "previous" cancels the circular
   before it, so it only ever comes second. The two circulars of a shift never change the same thing.
   None of them may ask for age, signature or number, because the robot only answers three questions. */
export const CIRCULARS: readonly Circular[] = [
  {
    id: 'stampsSwapped',
    changes: 'stamp',
    apply: (r) => ({ ...r, stamp: [REJECTED, APPROVED, ROOM_404][r.stamp]! }),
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
export type QuestionId = 'old' | 'signed' | 'signedRed' | 'evenNumber' | 'byThree';
export const QUESTIONS: readonly { id: QuestionId; answer: Condition }[] = [
  { id: 'old', answer: old },
  { id: 'signed', answer: (c) => !unsigned(c) },
  { id: 'signedRed', answer: redInk },
  { id: 'evenNumber', answer: evenNumber },
  { id: 'byThree', answer: byThree },
];
