/* The waiting room of connected devices: who is already there, before the shift begins. */
import { desksFor, type Players, type Seat } from './desks.ts';
import { texts } from './i18n.ts';
import type { RoomView } from './room.ts';

export const seatName = (seat: Seat) =>
  seat === 'counter' ? texts.stations.counter : texts.desks[seat];

/* Only redrawn when something has changed, because the room reports again and again and a screen reader
   would read it out each time */
export function drawCrew(box: HTMLElement, room: RoomView | null, players: Players, me: Seat) {
  const content = () => {
    if (room?.status !== 'open' || room.phase !== 'waiting') return '';
    const t = texts.room.crew;
    const isThere = (seat: Seat) => (seat === 'counter' ? room.host : room.desks.includes(seat));
    const seats: Seat[] = ['counter', ...desksFor(players).map(([desk]) => desk)];
    const rows = seats.map((seat) => {
      const status = seat === me ? t.you : isThere(seat) ? t.there : t.free;
      return `<li class="${seat === me || isThere(seat) ? 'there' : ''}"><b>${seatName(seat).name}</b> <span>${status}</span></li>`;
    });
    const standing = room.others - room.desks.length;
    return `<ul>${rows.join('')}</ul>${standing > 0 ? `<p>${t.standing(standing)}</p>` : ''}`;
  };
  const html = content();
  box.hidden = !html;
  if (box.dataset.shown === html) return;
  box.dataset.shown = html;
  box.innerHTML = html;
}
