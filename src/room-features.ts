/* What the counter can turn off while the devices are connected. The counter decides alone what happens at the
   other desks, so they do not have to know about it. */
export const ROOM_FEATURES = ['tubePost', 'stationFaults', 'boss', 'powerCut'] as const;
export type RoomFeature = (typeof ROOM_FEATURES)[number];

/* Only what is turned off is remembered, so that anything new is on at first */
const KEY = 'ministry-of-everything-room-off';

export function chosenFeatures(): RoomFeature[] {
  try {
    const off = localStorage.getItem(KEY)?.split('.') ?? [];
    return ROOM_FEATURES.filter((k) => !off.includes(k));
  } catch {
    return [...ROOM_FEATURES];
  }
}

export function rememberFeatures(on: readonly RoomFeature[]) {
  try {
    localStorage.setItem(KEY, ROOM_FEATURES.filter((k) => !on.includes(k)).join('.'));
  } catch {}
}
