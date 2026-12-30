/* A shift is computed from its code alone. The two devices are not connected, so both have to get
   exactly the same result: any change to the order of the random numbers changes every shift. */
import { type Players, PLAYERS } from './desks.ts';
import { type LanguageId, LANGUAGES } from './lang/index.ts';
import * as R from './rules.ts';

/* Raise this by one whenever the same code leads to a different shift or different rules than before.
   npm test notices when that is necessary. Devices with different numbers refuse each other's codes. */
export const SHIFT_VERSION = 10;

export interface Applicant extends R.Facts {
  name: string;
  eyes: R.Eyes;
  /* Which of the stories they tell, see src/stories.ts */
  story: number;
  /* Only for somebody who comes back: what they say first, and the case of their first visit */
  grumble?: number;
  firstVisit?: number;
}
/* What is in the files of the archive */
export type PersonFile = Pick<Applicant, 'name' | 'eyes' | 'warnings' | 'banned'>;
export type Fault =
  { id: 'fire'; lamp: R.Lamp; symbol: R.FaxSymbol } | { id: Exclude<R.FaultId, 'fire'> };
export interface TrollHead {
  mark: R.TrollMark;
  age: number;
  signature: R.Signature;
}
export interface Quirks {
  curse: number[];
  order: number[];
  stools: Record<R.Hat, number>;
  digits: number[];
  missingDigit: number;
  burnt: number[];
  honesty: R.TrollMark[];
  heads: TrollHead[];
  disguise: { as: R.Disguise; tell: R.Tell };
  float: R.Float;
  waters: Record<R.Float, number>;
  treats: Record<R.Moon, number>;
}
export interface Shift extends R.Solvable {
  cases: Applicant[];
  files: PersonFile[];
  fees: Record<R.Species, number>;
  papers: Record<R.Item, number>;
  circulars: { id: number; password: string; from: number }[];
  /* For each lamp and symbol the two buttons to press */
  fax: Record<`${R.Lamp}-${R.FaxSymbol}`, number[]>;
  /* By the place of the case. The first one has none. */
  faults: Record<number, Fault | undefined>;
  quirks: Quirks;
  moon: R.Moon;
}
interface Random {
  below: (n: number) => number;
  pick: <T>(list: readonly T[]) => T;
  shuffle: <T>(list: readonly T[]) => T[];
}
/* What a code says besides the random part */
export interface Mode {
  language: LanguageId;
  players: Players;
  level: R.LevelId;
}

const LETTERS = 'ABDEFHKLMNPRSTUW';
/* Everything about a shift that has to be known on all devices. Only ever add at the end. */
const CODE_LANGUAGES: LanguageId[] = ['de', 'en'];
const CODE_MODES: Mode[] = (Object.keys(R.LEVELS) as R.LevelId[]).flatMap((level) =>
  CODE_LANGUAGES.flatMap((language) => PLAYERS.map((players) => ({ language, players, level }))),
);

/* A code is one letter for the version, four that stand for a number, and a check letter. The remainder
   of the number is the mode, the rest is random. The version and the check letter have to stay where
   they are, otherwise older devices do not recognise a newer code.
   The check letter notices every single wrong letter. */
const checkLetter = (letters: string) =>
  LETTERS[
    [...letters].reduce((sum, x, i) => sum + LETTERS.indexOf(x) * [3, 5, 7, 9, 11][i]!, 4) % 16
  ];

export function newCode(
  language: LanguageId,
  players: Players = 2,
  level: R.LevelId = 'clerk',
  random = Math.random,
) {
  const mode = CODE_MODES.findIndex(
    (m) => m.language === language && m.players === players && m.level === level,
  );
  const number =
    Math.floor(random() * Math.floor(16 ** 4 / CODE_MODES.length)) * CODE_MODES.length + mode;
  const four = [12, 8, 4, 0].map((bits) => LETTERS[(number >> bits) & 15]).join('');
  const five = LETTERS[SHIFT_VERSION % 16]! + four;
  return five + checkLetter(five);
}

/* Compares the version of a code with the one on this device: 0 if they are the same, -1 if the code is
   from an older version and 1 if it is from a newer one, or undefined if there is no such code */
export function compareVersion(code: string): -1 | 0 | 1 | undefined {
  if (code.length < 5 || code.length > 6) return undefined;
  if ([...code].some((x) => !LETTERS.includes(x))) return undefined;
  if (checkLetter(code.slice(0, -1)) !== code.at(-1)) return undefined;
  /* Before codes had a version, they had five letters, and the fourth was one of the first six */
  if (code.length === 5) return LETTERS.indexOf(code[3]!) < 6 ? -1 : undefined;
  /* The letters start again after 16 versions, so the shorter way round decides */
  const ahead = (LETTERS.indexOf(code[0]!) - SHIFT_VERSION) & 15;
  if (!ahead) return 0;
  return ahead <= 8 ? 1 : -1;
}

/* Language, number of players and level of a code, or undefined if it does not work on this device */
export function readCode(code: string): Mode | undefined {
  if (compareVersion(code) !== 0) return undefined;
  const number = [...code.slice(1, 5)].reduce((sum, x) => sum * 16 + LETTERS.indexOf(x), 0);
  return CODE_MODES[number % CODE_MODES.length];
}

export function randomFrom(code: string) {
  let a = 2166136261;
  for (const c of code) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawWith(random: () => number): Random {
  const below = (n: number) => Math.floor(random() * n);
  /* Never called with an empty list */
  const pick = <T>(list: readonly T[]) => list[below(list.length)]!;
  const shuffle = <T>(list: readonly T[]) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = below(i + 1);
      [a[i], a[j]] = [a[j]!, a[i]!];
    }
    return a;
  };
  return { below, pick, shuffle };
}

/* Only for codes that readCode understands */
export function makeShift(code: string): Shift {
  const { language, players, level } = readCode(code)!;
  const { cases: count, faults, motto: withMotto } = R.LEVELS[level];
  const { names, passwords, locale } = LANGUAGES[language];
  /* Without the version, so that a new one does not change the shifts by itself */
  const random = randomFrom(code.slice(1));
  const { below, pick, shuffle } = drawWith(random);

  const species = shuffle(R.SPECIES);
  const requestsOf = (kind?: R.Species) =>
    [...R.REQUESTS.keys()].filter((i) => R.REQUESTS[i]!.only === kind);
  const requests = shuffle(requestsOf());
  const groups = shuffle(names);
  const files: PersonFile[] = [];
  const cases: Applicant[] = [];
  for (let i = 0; i < count; i++) {
    /* Names that sound alike never have the same colour of eyes */
    const eyes = shuffle(R.EYES);
    const group = shuffle(groups[i]!).map((name, at) => ({
      name,
      eyes: eyes[at]!,
      warnings: below(4),
      banned: random() < 0.3,
    }));
    files.push(...group);
    const own = requestsOf(species[i]);
    cases.push({
      ...group[0]!,
      species: species[i]!,
      request: own.length && random() < R.OWN_REQUEST_CHANCE ? pick(own) : requests[i]!,
      hat: pick(R.HATS),
      item: pick(R.ITEMS),
      age: pick(R.AGES),
      signature: pick(R.SIGNATURES),
      number: 100 + below(900),
      /* "story" and "day" follow below, because their random numbers come later */
    } as Applicant);
  }
  files.sort((a, b) => a.name.localeCompare(b.name, locale));

  const byKey = <K extends string>(keys: readonly K[], values: number[]) =>
    Object.fromEntries(keys.map((k, i) => [k, values[i]])) as Record<K, number>;
  const fees = byKey(R.SPECIES, shuffle([0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, below(4)]));
  const papers = byKey(R.ITEMS, shuffle([0, 1, 2, below(3)]));
  /* Two that change different things. The one that cancels the previous one cannot come first. */
  const circularIds = shuffle([...R.CIRCULARS.keys()]);
  const changes = (id: number) => R.CIRCULARS[id]!.changes;
  const first = circularIds.find((id) => changes(id) !== 'previous')!;
  const second = circularIds.find((id) => changes(id) !== changes(first))!;
  const words = shuffle(passwords);
  /* With four players the first one comes right away, otherwise the caretaker has nothing to do */
  const from = players === 4 ? [0, 3] : [1, 3];
  const circulars = [first, second].map((id, i) => ({
    id,
    password: words[i]!,
    from: from[i]!,
  }));

  const fax = {} as Shift['fax'];
  for (const lamp of R.LAMPS)
    for (const symbol of R.SYMBOLS) fax[`${lamp}-${symbol}`] = shuffle([0, 1, 2, 3]).slice(0, 2);
  const fire = () => ({ lamp: pick(R.LAMPS), symbol: pick(R.SYMBOLS) });
  const fires = [fire(), fire()];

  for (const c of cases) c.story = below(3);
  /* The same for the whole shift. It is part of each case because the rules only get to see that. */
  const day = pick(R.DAYS);
  for (const c of cases) c.day = day;
  /* For each request the version of its rules, also for those that nobody makes in this shift */
  const versions = R.REQUESTS.map((r) => below(r.versions.length));
  const stools = byKey(R.HATS, shuffle([0, 1, 2, 3]));
  const quirks = {
    /* For each stamp the cursed word on it, and the order in which the stamps lie there */
    curse: shuffle([0, 1, 2]),
    order: shuffle([0, 1, 2]),
    stools,
    /* For each digit its sign, and the digit missing in the dictionary */
    digits: shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    missingDigit: below(10),
    /* The rest follows below, because it depends on the finished cases */
  } as Quirks;
  /* Before the quirks, because the shapeshifter needs the right fees */
  const motto = withMotto ? pick(Object.keys(R.MOTTOS) as R.MottoId[]) : undefined;
  /* Only the moon is missing, it follows at the end */
  const shift = {
    motto,
    cases,
    files,
    versions,
    fees,
    papers,
    circulars,
    fax,
    faults: {},
    quirks,
  } as Omit<Shift, 'moon'> as Shift;

  /* The other quirks depend on the case. So far every species comes at most once, and whoever comes back
     at the end of this function keeps everything that the quirks depend on. */
  const indexOf = (kind: R.Species) => cases.findIndex((c) => c.species === kind);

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

  const as = pick(Object.keys(R.DISGUISES) as R.Disguise[]);
  quirks.disguise = { as, tell: pick<R.Tell>(R.DISGUISES[as]) };
  const shapeshifter = indexOf('shapeshifter');
  if (shapeshifter >= 0) {
    /* Whoever falls for the disguise has to get the wrong fee. If both would pay the same in the end,
       the shapeshifter swaps fees with somebody else. 0 and 40 never end up the same, so this works.
       At full moon the disguise is free, so there it can also take the fee of whoever it pretends to be. */
    for (const other of ['shapeshifter', ...R.SPECIES.filter((k) => k !== as), as] as const) {
      shift.fees = { ...fees, [other]: fees.shapeshifter, shapeshifter: fees[other] };
      if (solve(shift, shapeshifter).fee !== solve(fallFor(shift), shapeshifter).fee) break;
    }
  }

  /* For each case its fault, the first one has none */
  shuffle(faults)
    .slice(0, count - 1)
    .forEach((id, i) => {
      shift.faults[i + 1] = id === 'fire' ? { id, ...fires.pop()! } : { id };
    });

  /* What floats in the mermaid's bathtub, and which water belongs to it */
  quirks.float = pick(R.FLOATS);
  quirks.waters = byKey(R.FLOATS, shuffle([0, 1, 2, 3]));
  /* The moon above the door never contradicts the motto. The treats calm the werewolf in each phase. */
  shift.moon = pick(R.MOONS.filter((k) => !motto || (k === 'full') === (motto === 'fullMoon')));
  quirks.treats = byKey(R.MOONS, shuffle([0, 1, 2, below(3)]));
  return bringBack(shift, { below, pick, shuffle });
}

/* Somebody who was rejected takes the place of a later case, with the same request and one more warning
   than in the file. The counter only gets on with the right stamp, so every device knows from the code
   alone who was rejected. In some shifts there is nobody suitable. */
function bringBack(shift: Shift, { below, pick, shuffle }: Random): Shift {
  const { cases } = shift;
  const visits = cases.flatMap((_, first) =>
    cases.flatMap((_, again) => (again >= first + R.RETURN_AFTER ? [{ first, again }] : [])),
  );
  for (const { first, again } of shuffle(visits)) {
    const c = cases[first]!;
    const back = {
      ...c,
      item: pick(R.ITEMS.filter((x) => x !== c.item)),
      number: 100 + below(900),
      /* Another story than the first time, see src/stories.ts */
      story: c.story ? 0 : 1,
      grumble: below(R.GRUMBLES),
      firstVisit: first,
    };
    /* With one warning in the file, the second one raises the fee. If every warning counts twice,
       the first one already does. */
    for (const warnings of [c.warnings, 1, 0]) {
      const withBack = (warningsNow: number): Shift => ({
        ...shift,
        cases: cases.map((x, i) => {
          if (i === first) return { ...c, warnings };
          return i === again ? { ...back, warnings: warningsNow } : x;
        }),
        files: shift.files.map((f) => (f.name === c.name ? { ...f, warnings } : f)),
      });
      const result = withBack(warnings + 1);
      const rejected = solve(result, first).stamp === R.REJECTED;
      /* Whoever forgets the new warning has to get something wrong */
      const [right, forgotten] = [solve(result, again), solve(withBack(warnings), again)];
      const matters = (Object.keys(right) as (keyof R.Result)[]).some(
        (k) => right[k] !== forgotten[k],
      );
      /* The disguise still has to matter, both times */
      const fooled = fallFor(result);
      const disguised =
        c.species !== 'shapeshifter' ||
        [first, again].every((i) => solve(result, i).fee !== solve(fooled, i).fee);
      if (rejected && matters && disguised) return result;
    }
  }
  return shift;
}

/* All files that fit what is left of a name. A hole is exactly one letter. */
export const matchingFiles = (files: PersonFile[], name: string, burnt: number[]) =>
  files.filter(
    (f) =>
      f.name.length === name.length &&
      [...f.name].every((x, i) => (burnt.includes(i) ? x !== ' ' : x === name[i])),
  );

/* From the visit of the intern on, the files are sorted by eye colour and the names on the forms are stained */
export const internWasHere = (shift: Pick<Shift, 'faults'>, i: number) =>
  Object.entries(shift.faults).some(([at, fault]) => fault?.id === 'intern' && Number(at) <= i);

/* What the coffee leaves of a name: for each of its words the beginning and the end that it shares with the
   names that sound alike. Between them is a stain, or nothing if the whole word is the same. */
export function stainedName(alike: readonly string[]): [start: string, end: string | undefined][] {
  const words = alike.map((name) => name.split(' '));
  return words[0]!.map((word, at) => {
    const all = words.map((x) => x[at]!);
    if (all.every((x) => x === word)) return [word, undefined];
    const shortest = Math.min(...all.map((x) => x.length));
    let start = 0;
    while (start < shortest && all.every((x) => x[start] === word[start])) start++;
    let end = 0;
    while (end < shortest - start && all.every((x) => x.at(-1 - end) === word.at(-1 - end))) end++;
    return [word.slice(0, start), word.slice(word.length - end)];
  });
}

/* The same shift for players who take the shapeshifter for what it pretends to be */
export const fallFor = (shift: Shift): Shift => ({
  ...shift,
  cases: shift.cases.map((c) =>
    c.species === 'shapeshifter' ? { ...c, species: shift.quirks.disguise.as } : c,
  ),
});

/* The lines that apply to a request in this shift */
export const linesOf = (shift: Pick<R.Solvable, 'versions'>, request: number) =>
  R.REQUESTS[request]!.versions[shift.versions[request]!]!;

/* The circulars that apply to a case, in the order in which they arrived */
function circularsFor(shift: R.Solvable, i: number) {
  const rules: Exclude<R.Circular, { changes: 'previous' }>[] = [];
  for (const x of shift.circulars) {
    if (i < x.from) continue;
    const rule = R.CIRCULARS[x.id]!;
    if (rule.changes === 'previous') rules.pop();
    else rules.push(rule);
  }
  return rules;
}

export function solve(shift: R.Solvable, i: number): R.Result {
  const motto = shift.motto && R.MOTTOS[shift.motto];
  const circulars = circularsFor(shift, i);
  let c = motto?.applicant?.(shift.cases[i]!) ?? shift.cases[i]!;
  for (const x of circulars) if (x.changes === 'case') c = x.apply(c);
  let fee = shift.fees[c.species]!;
  if (c.age >= 100) fee = R.stepDown(fee);
  if (c.warnings >= 2) fee = R.stepUp(fee);
  let result = {
    stamp: linesOf(shift, c.request).find(([fits]) => fits(c))![1],
    fee,
    paper: c.signature === 'red' ? R.YELLOW : shift.papers[c.item]!,
  };
  if (motto?.result) result = motto.result(result, c, shift);
  for (const x of circulars) if (x.changes !== 'case') result = x.apply(result, c);
  return result;
}
