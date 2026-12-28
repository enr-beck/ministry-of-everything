/* A shift is computed from its code alone. The two devices are not connected, so both have to get
   exactly the same result: any change to the order of the random numbers changes every shift. */
import { PLAYERS } from './desks.js';
import { LANGUAGES } from './lang/index.js';
import * as R from './rules.js';

const LETTERS = 'ABDEFHKLMNPRSTUW';
/* Only ever add at the end. The number of players is part of the code as well, 16 letters are enough
   for five languages. */
const CODE_LANGUAGES = ['de', 'en'];
const CODE_MODES = CODE_LANGUAGES.flatMap((language) =>
  PLAYERS.map((players) => ({ language, players })),
);

/* A code is three random letters, one for language and number of players, and a check letter.
   The check letter notices every single wrong letter. */
const checkLetter = (four) =>
  LETTERS[[...four].reduce((sum, x, i) => sum + LETTERS.indexOf(x) * [3, 5, 7, 9][i], 4) % 16];

export function newCode(language, players = 2, random = Math.random) {
  const three = [0, 0, 0].map(() => LETTERS[Math.floor(random() * 16)]).join('');
  const mode = CODE_MODES.findIndex((m) => m.language === language && m.players === players);
  const four = three + LETTERS[mode];
  return four + checkLetter(four);
}

/* Language and number of players of a code, or undefined if there is no such code */
export function readCode(code) {
  if (code.length !== 5 || [...code].some((x) => !LETTERS.includes(x))) return undefined;
  if (checkLetter(code.slice(0, 4)) !== code[4]) return undefined;
  return CODE_MODES[LETTERS.indexOf(code[3])];
}

function randomFrom(code) {
  let a = 2166136261;
  for (const c of code) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeShift(code) {
  const { language, players } = readCode(code);
  const { names, passwords, locale } = LANGUAGES[language];
  const random = randomFrom(code);
  const below = (n) => Math.floor(random() * n);
  const pick = (list) => list[below(list.length)];
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = below(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const species = shuffle(R.SPECIES);
  const requests = shuffle([...R.REQUESTS.keys()]);
  const groups = shuffle(names);
  const files = [];
  const cases = [];
  for (let i = 0; i < R.CASES; i++) {
    const group = shuffle(groups[i]).map((name) => ({
      name,
      warnings: below(4),
      banned: random() < 0.3,
    }));
    files.push(...group);
    cases.push({
      ...group[0],
      species: species[i],
      request: requests[i],
      hat: pick(R.HATS),
      item: pick(R.ITEMS),
      age: pick(R.AGES),
      signature: pick(R.SIGNATURES),
      number: 100 + below(900),
    });
  }
  files.sort((a, b) => a.name.localeCompare(b.name, locale));

  const byKey = (keys, values) => Object.fromEntries(keys.map((k, i) => [k, values[i]]));
  const fees = byKey(R.SPECIES, shuffle([0, 1, 1, 1, 2, 2, 2, 3, below(4)]));
  const papers = byKey(R.ITEMS, shuffle([0, 1, 2, below(3)]));
  const circularIds = shuffle([...R.CIRCULARS.keys()]).slice(0, 2);
  const words = shuffle(passwords);
  /* With four players the first one comes right away, otherwise the caretaker has nothing to do */
  const from = players === 4 ? [0, 3] : [1, 3];
  const circulars = circularIds.map((id, i) => ({ id, password: words[i], from: from[i] }));

  const fax = {};
  for (const lamp of R.LAMPS)
    for (const symbol of R.SYMBOLS) fax[lamp + '-' + symbol] = shuffle([0, 1, 2, 3]).slice(0, 2);
  const fire = () => ({ lamp: pick(R.LAMPS), symbol: pick(R.SYMBOLS) });
  const fires = [fire(), fire()];

  for (const c of cases) c.story = below(3);
  /* The same for the whole shift. It is part of each case because the rules only get to see that. */
  const day = pick(R.DAYS);
  for (const c of cases) c.day = day;
  const stools = byKey(R.HATS, shuffle([0, 1, 2, 3]));
  const quirks = {
    /* For each stamp the cursed word on it, and the order in which the stamps lie there */
    curse: shuffle([0, 1, 2]),
    order: shuffle([0, 1, 2]),
    stools,
    /* For each digit its sign, and the digit missing in the dictionary */
    digits: shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    missingDigit: below(10),
  };
  const shift = { cases, files, fees, papers, circulars, fax, faults: {}, quirks };

  /* The other quirks depend on the case. Every species comes at most once in a shift. */
  const indexOf = (kind) => cases.findIndex((c) => c.species === kind);

  /* Places of the burnt letters. What is left of the name still fits only one file. */
  quirks.burnt = [];
  const dragon = cases[indexOf('dragon')];
  if (dragon) {
    const { name } = dragon;
    for (const at of shuffle([...name].flatMap((x, i) => (x === ' ' ? [] : [i])))) {
      const burnt = [...quirks.burnt, at];
      if (burnt.length <= R.BURNT_LETTERS && matchingFiles(files, name, burnt).length === 1)
        quirks.burnt = burnt;
    }
  }

  /* The mark that comes first in "honesty" belongs to the honest head */
  quirks.honesty = shuffle(R.TROLL_MARKS);
  quirks.heads = [];
  const troll = cases[indexOf('troll')];
  if (troll) {
    const { age, signature } = troll;
    const marks = shuffle(R.TROLL_MARKS).slice(0, 2);
    const honest = quirks.honesty.find((mark) => marks.includes(mark));
    const lie = {
      age: pick(R.AGES.filter((x) => x >= 100 !== age >= 100)),
      signature: pick(R.SIGNATURES.filter((x) => x !== signature)),
    };
    quirks.heads = marks.map((mark) => ({ mark, ...(mark === honest ? { age, signature } : lie) }));
  }

  const as = pick(Object.keys(R.DISGUISES));
  quirks.disguise = { as, tell: pick(R.DISGUISES[as]) };
  const shapeshifter = indexOf('shapeshifter');
  if (shapeshifter >= 0) {
    /* Whoever falls for the disguise has to get the wrong fee. If both would pay the same in the end,
       the shapeshifter swaps fees with somebody else. 0 and 40 never end up the same, so this works. */
    for (const other of ['shapeshifter', ...R.SPECIES.filter((k) => k !== as)]) {
      shift.fees = { ...fees, [other]: fees.shapeshifter, shapeshifter: fees[other] };
      if (solve(shift, shapeshifter).fee !== solve(fallFor(shift), shapeshifter).fee) break;
    }
  }

  /* For each case its fault, the first one has none */
  shuffle(R.FAULTS).forEach((id, i) => {
    shift.faults[i + 1] = id === 'fire' ? { id, ...fires.pop() } : { id };
  });
  return shift;
}

/* All files that fit what is left of a name. A hole is exactly one letter. */
export const matchingFiles = (files, name, burnt) =>
  files.filter(
    (f) =>
      f.name.length === name.length &&
      [...f.name].every((x, i) => (burnt.includes(i) ? x !== ' ' : x === name[i])),
  );

/* The same shift for players who take the shapeshifter for what it pretends to be */
export const fallFor = (shift) => ({
  ...shift,
  cases: shift.cases.map((c) =>
    c.species === 'shapeshifter' ? { ...c, species: shift.quirks.disguise.as } : c,
  ),
});

export function solve(shift, i) {
  const c = shift.cases[i];
  let fee = shift.fees[c.species];
  if (c.age >= 100) fee = Math.max(0, fee - 1);
  if (c.warnings >= 2) fee = Math.min(R.FEES.length - 1, fee + 1);
  let result = {
    stamp: R.REQUESTS[c.request].lines.find(([fits]) => fits(c))[1],
    fee,
    paper: c.signature === 'red' ? R.YELLOW : shift.papers[c.item],
  };
  for (const x of shift.circulars) if (i >= x.from) result = R.CIRCULARS[x.id].apply(result);
  return result;
}
