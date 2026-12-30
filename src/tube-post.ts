/* The real tube post, only while the devices are connected: some forms need a seal from another desk. The desk
   reads out which office the form is for, the counter looks up the seal of that office and describes it, and
   the desk finds it among similar ones. The room only learns that a form is on its way and which seal somebody
   has put on it. Which one is right comes from the code, with random numbers of its own, so that a shift
   without a room stays the same. */
import { type Desk, desksFor, type Players } from './desks.ts';
import type { RoomView } from './room.ts';
import { drawWith, randomFrom, readCode, type Shift } from './shift.ts';
import type { StationFaults } from './station-faults.ts';

/* Every combination of two animals, two directions, and with or without a crown */
export const SEALS = 8;
export const sealParts = (seal: number) => ({
  animal: seal & 1,
  left: !!(seal & 2),
  crown: !!(seal & 4),
});
/* Their names are in the texts and sound alike */
export const OFFICES = 4;
/* How many forms of a shift need a seal at most, and how many seals a desk has */
export const SEALED_FORMS = 2;
export const SEALS_AT_DESK = 6;
export const WRONG_SEAL_SECONDS = 10;
/* Giving up has to cost more than one wrong seal */
export const RECALL_SECONDS = 30;
/* If a desk is missing for longer than this, nobody has to wait for it */
export const ALONE_SECONDS = 10;

export interface SealedForm {
  case: number;
  desk: Desk;
  office: number;
}
export interface PostPlan {
  forms: SealedForm[];
  /* The seal of each office */
  offices: number[];
  /* What every desk has, in the order in which it lies there */
  seals: number[];
}

export function planPost(
  code: string,
  { cases, faults }: Pick<Shift, 'cases' | 'faults'>,
  stations: Pick<StationFaults, 'at'>,
): PostPlan {
  const { players, level } = readCode(code)!;
  const { shuffle } = drawWith(randomFrom(`${code.slice(1)}-tube-post`));
  /* The quietest cases come first. The first case is meant to be easy, so it only helps out, and in the
     internship there are enough others. */
  const effort = (i: number) => {
    if (!i) return level === 'internship' ? 4 : 1;
    if (stations.at[i]) return 3;
    const fault = faults[i]?.id;
    return fault === 'powerCut' || fault === 'lunchBreak' ? 2 : 0;
  };
  const chosen = shuffle([...cases.keys()])
    /* Nothing goes through a blocked tube, and the boss already keeps everybody busy */
    .filter((i) => faults[i]?.id !== 'blockedTube' && faults[i]?.id !== 'boss')
    .sort((a, b) => effort(a) - effort(b))
    .slice(0, SEALED_FORMS)
    .sort((a, b) => a - b);
  const desks = shuffle(desksFor(players).map(([desk]) => desk));
  const forOffices = shuffle([...Array(OFFICES).keys()]);
  const seals = shuffle([...Array(SEALS).keys()]).slice(0, SEALS_AT_DESK);
  return {
    forms: chosen.map((at, i) => ({
      case: at,
      desk: desks[i % desks.length]!,
      office: forOffices[i]!,
    })),
    offices: shuffle(seals).slice(0, OFFICES),
    seals,
  };
}

/* Whether somebody sits at every desk */
export const everyoneIsHere = (room: RoomView | null, players: Players) =>
  room?.status === 'open' &&
  room.host &&
  desksFor(players).every(([desk]) => room.desks.includes(desk));
