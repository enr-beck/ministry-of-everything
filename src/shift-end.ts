/* The end of a shift, at the counter and at every connected desk: verdict, certificate and case by case. */
import { gradeOf, remarkOf, solvedCases, titleOf } from './certificate.ts';
import { canShare, type Certificate, drawCertificate, shareOrSave } from './certificate-image.ts';
import { minutes } from './html.ts';
import { texts } from './i18n.ts';
import { sealName } from './tube-post-box.ts';
import * as R from './rules.ts';
import type { Mistake } from './session.ts';
import { readCode, type Shift, solve } from './shift.ts';
import type { EndedShift } from './shift-review.ts';

interface Context {
  shift: Shift;
  /* Whether the applicant had cursed the stamps */
  cursed: boolean;
}

/* A whole answer or only its wrong parts, in words. A cursed stamp also gets the word that was on it. */
function answerText({ stamp, fee, paper }: Partial<R.Result>, { shift, cursed }: Context) {
  const curse =
    stamp !== undefined && cursed
      ? ` (${texts.quirks.witch.words[shift.quirks.curse[stamp]!]})`
      : '';
  return [
    stamp !== undefined && texts.stamps[stamp] + curse,
    fee !== undefined && texts.end.fee(R.FEES[fee]!),
    paper !== undefined && texts.papers[paper],
  ]
    .filter(Boolean)
    .join(', ');
}

const MISTAKES: {
  [K in Mistake['kind']]: (mistake: Extract<Mistake, { kind: K }>, context: Context) => string;
} = {
  answer: ({ answer }, context) => texts.end.mistakes.answer(answerText(answer, context)),
  grips: () => texts.end.mistakes.grips,
  stool: ({ stool }) => texts.end.mistakes.stool(texts.quirks.dwarf.stools[Number(stool)]!),
  water: ({ water }) => texts.end.mistakes.water(texts.quirks.mermaid.waters[Number(water)]!),
  treat: ({ treat }) => texts.end.mistakes.treat(texts.quirks.werewolf.treats[Number(treat)]!),
  ashes: () => texts.end.mistakes.ashes,
  tube: () => texts.end.mistakes.tube,
  boss: () => texts.end.mistakes.boss,
  seal: ({ seal }) => texts.end.mistakes.seal(sealName(seal)),
  recall: () => texts.end.mistakes.recall,
  late: ({ desks }) => texts.end.mistakes.late(desks),
};

/* The same mistake several times is one line with a number */
function mistakeList(mistakes: Mistake[], context: Context) {
  const counts = new Map<string, number>();
  for (const mistake of mistakes) {
    /* The compiler does not see that the function belongs to the kind of this mistake */
    const describe = MISTAKES[mistake.kind] as (mistake: Mistake, context: Context) => string;
    const text = describe(mistake, context);
    counts.set(text, (counts.get(text) ?? 0) + 1);
  }
  const lines = [...counts].map(([text, n]) => `<li>${text}${n > 1 ? ` (${n}×)` : ''}</li>`);
  return lines.length ? `<ul>${lines.join('')}</ul>` : `<p>${texts.end.noMistakes}</p>`;
}

function reviewCase(shift: Shift, ended: EndedShift, i: number) {
  const entry = ended.records[i];
  /* Missing if the shift began in a version without records */
  if (!entry) return '';
  const t = texts.end;
  const c = shift.cases[i]!;
  const open = ended.end.how !== 'done' && i === ended.case;
  const inDisguise = ended.quirks && c.species === 'shapeshifter';
  const species = inDisguise ? shift.quirks.disguise.as : c.species;
  const context = { shift, cursed: ended.quirks && species === 'witch' };
  const id = shift.faults[i]?.id;
  const fault = id && { fire: texts.fax, ...texts.faults }[id];
  const notes = [
    t.wanted(c.name, texts.requests[R.REQUESTS[c.request]!.id].title),
    c.firstVisit !== undefined && t.cameBack(c.firstVisit + 1),
    inDisguise && t.shapeshifter(texts.species[shift.quirks.disguise.as][0]),
    fault && t.fault(fault.title),
  ];
  return (
    `<li><div class="heading"><h3>${t.case(i + 1, texts.species[c.species][0])}</h3>` +
    `<span>${t.took(minutes(entry.seconds!))}${open ? `, ${t.open}` : ''}</span></div>` +
    `<p>${notes.filter(Boolean).join(' ')}</p>` +
    `<p>${t.correct(answerText(solve(shift, i), context))}</p>${mistakeList(entry.mistakes, context)}</li>`
  );
}

async function drawCertificateBox(box: HTMLElement, shift: Shift, ended: EndedShift) {
  const t = texts.certificate;
  const { code, end } = ended;
  const all = shift.cases.length;
  const grade = t.grades[gradeOf(ended, all)]!;
  const title = grade.titles[titleOf(code)]!;
  const remark = t.remarks[remarkOf(ended)];
  /* Whoever was at the counter last */
  const { name, species, hat } = shift.cases[ended.case]!;
  const content: Certificate = {
    office: texts.title,
    heading: t.heading,
    reference: t.reference(
      code,
      new Date(ended.endedAt).toLocaleDateString(texts.locale, {
        dateStyle: 'long',
      }),
    ),
    sentence: grade.sentence,
    gradeLabel: t.gradeLabel,
    mark: grade.mark,
    grade: grade.name,
    title,
    remarkLabel: t.remarkLabel,
    remark,
    facts: [
      t.cases(solvedCases(ended, all), all),
      t.complaints(ended.complaints),
      texts.start.levels[readCode(code)!.level].name,
    ],
    witnessLabel: t.witnessLabel,
    witness: t.witness(name, texts.species[species][0]),
    photo: { species, hat },
    stamp: texts.end.stamp[end.how],
  };
  const picture = box.querySelector<HTMLImageElement>('.certificate')!;
  const button = box.querySelector<HTMLButtonElement>('.share')!;
  picture.alt = t.alt(grade.mark, grade.name, title, grade.sentence, remark);
  const { blob, url } = await drawCertificate(content);
  const file = new File([blob], t.file, { type: 'image/png' });
  /* The next shift may already have begun, or another tab is open */
  if (!picture.isConnected) return;
  picture.src = url;
  button.textContent = canShare(file) ? t.share : t.save;
  button.onclick = () => shareOrSave(file, url);
  button.hidden = false;
}

/* actions: what this device can do next, as HTML */
export function drawShiftEnd(box: HTMLElement, shift: Shift, ended: EndedShift, actions: string) {
  const t = texts.end;
  const { how, seconds } = ended.end;
  box.innerHTML =
    `<div class="verdict">${t.stamp[how]}</div><h2>${t.title[how]}</h2>` +
    `<p>${how === 'done' ? '' : t.solved(ended.case, shift.cases.length) + ' '}${t.used(minutes(seconds), ended.complaints)}</p>` +
    `<img class="certificate" width="1080" height="1350"><button class="share" hidden></button>${actions}` +
    `<h2>${t.review}</h2>${shift.motto ? `<p>${t.motto(texts.mottos[shift.motto])}</p>` : ''}` +
    `<ol class="review">${Array.from(ended.records, (_, i) => reviewCase(shift, ended, i)).join('')}</ol>`;
  drawCertificateBox(box, shift, ended);
}
