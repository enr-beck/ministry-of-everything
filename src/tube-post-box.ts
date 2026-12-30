/* What the counter and the other desks see of a form that needs a seal (src/tube-post.ts). */
import { sealPicture } from './art.ts';
import type { DeskName } from './lang/de.ts';
import { bold } from './html.ts';
import { texts } from './i18n.ts';
import type { FormOnItsWay } from './room-messages.ts';
import type { ArchiveState, PostState } from './session.ts';
import { sealParts, type PostPlan } from './tube-post.ts';

export function sealName(seal: number) {
  const { animal, left, crown } = sealParts(seal);
  return texts.post.seal(texts.post.animals[animal]!, left, crown);
}
export const sealArt = (seal: number) => sealPicture(sealParts(seal), sealName(seal));

export function counterPost(
  { step, note }: PostState,
  who: DeskName,
  { offices }: PostPlan,
  recallPrice: string,
) {
  const t = texts.post;
  const status = `<p role="status" class="status">${note}</p>`;
  if (step === 'done') return `<h2>${t.doneTitle}</h2>${status}`;
  const seals = `<ul class="offices">${offices.map((seal, i) => `<li>${sealArt(seal)}${bold(t.offices[i]!)}</li>`).join('')}</ul>`;
  if (step === 'here')
    return `<h2>${t.title}</h2><p>${t.text(who)}</p>${status}<button class="go" data-do="send">${t.send(who)}</button>${seals}`;
  return `<h2>${t.awayTitle}</h2><p>${t.awayText(who)}</p>${seals}<button data-do="recall">${t.recall}${recallPrice}</button>`;
}

export function deskPost(
  { place, round }: FormOnItsWay,
  { forms, seals }: PostPlan,
  sealing: ArchiveState['sealing'],
) {
  const t = texts.post;
  if (sealing?.sent) return `<h2>${t.deskTitle}</h2><p role="status" class="status">${t.sent}</p>`;
  const options = seals.map(
    (seal) =>
      `<label><input type="radio" name="seal" value="${seal}" ${seal === sealing?.seal ? 'checked' : ''}>${sealArt(seal)}</label>`,
  );
  return (
    `<h2>${t.deskTitle}</h2><p role="status">${round ? `${t.again} ` : ''}${t.deskText}</p>` +
    `<form><div class="slip"><p>${t.slip}<b class="plate">${t.offices[forms[place]!.office]}</b></p>` +
    `<div class="seal-place">${sealing ? sealArt(sealing.seal) : ''}</div></div>` +
    `<fieldset><legend>${t.choose}</legend><div class="opt seals">${options.join('')}</div></fieldset>` +
    `<button class="go" ${sealing ? '' : 'disabled'}>${t.sendBack}</button></form>`
  );
}
