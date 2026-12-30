/* The certificate at the end of a shift: which grade, title and remark the team gets. */
import type { CounterState, Mistake } from './session.ts';

/* 0 is the best one. The last two are for shifts that ended too early. */
export const GRADES = 6;
export const TITLES = 3;
const WORST_FINISHED = 3;

type Ended = Pick<CounterState, 'code' | 'case' | 'complaints' | 'records'> & {
  end: NonNullable<CounterState['end']>;
};
export type Remark = Mistake['kind'] | 'none';

/* The remark is about the first of these that happened, so the rarest and worst come first */
export const REMARKS: readonly Remark[] = [
  'ashes',
  'treat',
  'boss',
  'late',
  'grips',
  'tube',
  'recall',
  'seal',
  'water',
  'stool',
  'answer',
  'none',
];

const mistakesOf = ({ records }: Ended) => records.flatMap((entry) => entry?.mistakes ?? []);

/* While a shift is not done, the number of its current case is also the number of finished ones */
export const solvedCases = (state: Ended, cases: number) =>
  state.end.how === 'done' ? cases : state.case;

/* Every mistake costs a grade, also those that are no complaint */
export function gradeOf(state: Ended, cases: number) {
  if (state.end.how !== 'done')
    return solvedCases(state, cases) * 2 >= cases ? GRADES - 2 : GRADES - 1;
  /* A shift that began in a version without records only knows its complaints */
  return Math.min(WORST_FINISHED, Math.max(mistakesOf(state).length, state.complaints));
}

/* Which of the titles of a grade. Depends on the code, so that it stays the same after a reload. */
export const titleOf = (code: string) =>
  [...code].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % TITLES;

export function remarkOf(state: Ended): Remark {
  const kinds = new Set<Remark>(mistakesOf(state).map((mistake) => mistake.kind));
  return REMARKS.find((kind) => kinds.has(kind)) ?? (state.complaints ? 'answer' : 'none');
}
