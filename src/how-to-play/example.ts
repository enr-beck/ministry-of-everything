/* The example case. Fixed on purpose instead of taken from a code, because the conversation in src/lang
   is written for it. tests/check.ts solves it with the real rules and compares. */
import type { Texts } from '../lang/index.ts';
import * as R from '../rules.ts';
import type { Applicant, PersonFile, Quirks, Shift } from '../shift.ts';

/* Places in "names" and "passwords" of a language */
const NAMES = 1;
const PASSWORD = 0;

const FILES = [
  { warnings: 3, banned: true, eyes: 'blue' },
  { warnings: 1, banned: false, eyes: 'yellow' },
  { warnings: 0, banned: false, eyes: 'red' },
] as const;
/* The applicant's file, and the one that sounds the same */
export const RIGHT_FILE = 1;
export const WRONG_FILE = 0;

/* The parts of a shift that the example needs */
export interface Example extends R.Solvable {
  files: PersonFile[];
  cases: [Applicant];
  circulars: [Shift['circulars'][number]];
  quirks: Pick<Quirks, 'curse'>;
}

export function makeExample(texts: Texts): Example {
  const files = FILES.map((file, i) => ({ name: texts.names[NAMES]![i]!, ...file }));
  const applicant: Applicant = {
    ...files[RIGHT_FILE]!,
    species: 'witch',
    request: R.REQUESTS.findIndex((r) => r.id === 'curseRenewal'),
    story: 0,
    hat: 'flowers',
    item: 'chicken',
    age: 212,
    signature: 'red',
    number: 460,
    day: 'tuesday',
  };
  return {
    files,
    versions: R.REQUESTS.map(() => 0),
    cases: [applicant],
    fees: { witch: R.FEES.indexOf(13) },
    papers: { chicken: R.BLUE },
    circulars: [
      {
        id: R.CIRCULARS.findIndex((x) => x.id === 'stampsSwapped'),
        password: texts.passwords[PASSWORD]!,
        from: 0,
      },
    ],
    /* For each stamp the cursed word on it, as in src/shift.ts */
    quirks: { curse: [2, 1, 0] },
  };
}
