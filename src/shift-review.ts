/* What the counter tells the other desks about a finished shift: how it went, but not what would have been
   correct. Every device computes that from the code. */
import { PLAYERS } from './desks.ts';
import { FEES, MAX_COMPLAINTS, type Result } from './rules.ts';
import { SEALS } from './tube-post.ts';
import type { CaseRecord, CounterState, Mistake } from './session.ts';

export const ENDS = ['done', 'time', 'complaints'] as const;
type End = NonNullable<CounterState['end']>;
/* The same mistake several times is sent only once, with a number */
interface CaseReview {
  seconds: number;
  mistakes: { times: number; mistake: Mistake }[];
}
export interface ShiftReview {
  quirks: boolean;
  case: number;
  complaints: number;
  end: End;
  /* null if the shift began in a version without records */
  cases: (CaseReview | null)[];
}
/* All that is needed to draw the end of a shift, see src/shift-end.ts */
export type EndedShift = Pick<
  CounterState,
  'code' | 'quirks' | 'case' | 'complaints' | 'records'
> & { end: End; endedAt: number };

const MAX_CASES = 10;
/* Besides the counter */
const MAX_DESKS = PLAYERS.at(-1)! - 1;
/* More different ones than any case can lead to */
const MAX_KINDS = 20;
const MAX_TIMES = 99;

function reviewCase(entry: CaseRecord | null | undefined): CaseReview | null {
  if (!entry) return null;
  const counts = new Map<string, number>();
  for (const mistake of entry.mistakes) {
    const key = JSON.stringify(mistake);
    counts.set(key, Math.min(MAX_TIMES, (counts.get(key) ?? 0) + 1));
  }
  const mistakes = [...counts].map(([key, times]) => ({
    times,
    mistake: JSON.parse(key) as Mistake,
  }));
  /* Never negative, even if someone has changed the clock of the device */
  return { seconds: Math.max(0, entry.seconds ?? 0), mistakes };
}

export const reviewOf = (state: CounterState, { how, seconds }: End): ShiftReview => ({
  quirks: state.quirks,
  case: state.case,
  complaints: state.complaints,
  end: { how, seconds: Math.max(0, seconds) },
  cases: Array.from(state.records, reviewCase),
});

export const endedShift = (code: string, review: ShiftReview, endedAt: number): EndedShift => ({
  code,
  quirks: review.quirks,
  case: review.case,
  complaints: review.complaints,
  end: review.end,
  endedAt,
  records: review.cases.map(
    (entry) =>
      entry && {
        startedAt: 0,
        seconds: entry.seconds,
        mistakes: entry.mistakes.flatMap(({ times, mistake }) =>
          Array.from({ length: times }, () => mistake),
        ),
      },
  ),
});

/* ---------- Reading what came over the network. Only what is known, so that nothing else is passed on ---------- */

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null;
const isCount = (x: unknown, max = Number.MAX_SAFE_INTEGER): x is number =>
  Number.isInteger(x) && (x as number) >= 0 && (x as number) <= max;
/* One of the four or fewer choices at the counter, which come from the page as text */
const isChoice = (x: unknown): x is string => typeof x === 'string' && /^[0-3]$/.test(x);

function readAnswer(x: unknown): Partial<Result> | undefined {
  if (!isRecord(x)) return;
  const answer: Partial<Result> = {};
  for (const [part, choices] of [
    ['stamp', 3],
    ['fee', FEES.length],
    ['paper', 3],
  ] as const) {
    const value = x[part];
    if (value === undefined) continue;
    if (!isCount(value, choices - 1)) return;
    answer[part] = value;
  }
  return answer;
}

const MISTAKES: {
  [K in Mistake['kind']]: (x: Record<string, unknown>) => Extract<Mistake, { kind: K }> | undefined;
} = {
  answer(x) {
    const answer = readAnswer(x.answer);
    return answer && { kind: 'answer', answer };
  },
  grips: () => ({ kind: 'grips' }),
  ashes: () => ({ kind: 'ashes' }),
  tube: () => ({ kind: 'tube' }),
  boss: () => ({ kind: 'boss' }),
  late: ({ desks }) => (isCount(desks, MAX_DESKS) && desks ? { kind: 'late', desks } : undefined),
  seal: ({ seal }) => (isCount(seal, SEALS - 1) ? { kind: 'seal', seal } : undefined),
  recall: () => ({ kind: 'recall' }),
  stool: ({ stool }) => (isChoice(stool) ? { kind: 'stool', stool } : undefined),
  water: ({ water }) => (isChoice(water) ? { kind: 'water', water } : undefined),
  treat: ({ treat }) => (isChoice(treat) && treat !== '3' ? { kind: 'treat', treat } : undefined),
};

function readMistake(x: unknown): Mistake | undefined {
  if (!isRecord(x) || typeof x.kind !== 'string' || !Object.hasOwn(MISTAKES, x.kind)) return;
  return MISTAKES[x.kind as Mistake['kind']](x);
}

/* undefined for anything that is not right */
function readCase(x: unknown): CaseReview | null | undefined {
  if (x === null) return null;
  if (!isRecord(x) || !isCount(x.seconds)) return;
  if (!Array.isArray(x.mistakes) || x.mistakes.length > MAX_KINDS) return;
  const mistakes: CaseReview['mistakes'] = [];
  for (const entry of x.mistakes as unknown[]) {
    if (!isRecord(entry) || !isCount(entry.times, MAX_TIMES) || !entry.times) return;
    const mistake = readMistake(entry.mistake);
    if (!mistake) return;
    mistakes.push({ times: entry.times, mistake });
  }
  return { seconds: x.seconds, mistakes };
}

export function readReview(x: unknown): ShiftReview | undefined {
  if (!isRecord(x) || !isRecord(x.end) || !Array.isArray(x.cases)) return;
  const { quirks, complaints } = x;
  const { seconds } = x.end;
  const how = ENDS.find((end) => end === (x.end as Record<string, unknown>).how);
  if (typeof quirks !== 'boolean' || !isCount(complaints, MAX_COMPLAINTS)) return;
  if (!how || !isCount(seconds) || !isCount(x.case, MAX_CASES - 1)) return;
  if (x.cases.length > x.case + 1) return;
  const cases = (x.cases as unknown[]).map(readCase);
  if (!cases.every((entry) => entry !== undefined)) return;
  return { quirks, case: x.case, complaints, end: { how, seconds }, cases };
}
