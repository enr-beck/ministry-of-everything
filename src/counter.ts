/* The counter: sees the applicant and the form, solves the quirks and stamps. */
import {
  bossArt,
  coin,
  faxMachine,
  PAPER_COLOURS,
  sandwich,
  scene,
  signArt,
  signatureArt,
  stampHandle,
  tubePost,
} from './art.ts';
import { drawCrew, seatName } from './crew.ts';
import { desksFor, helperDesk, type Seat, swapSeats } from './desks.ts';
import { faultArt, withPicture } from './fault-art.ts';
import { minutes } from './html.ts';
import { language, texts } from './i18n.ts';
import { enterRoom, leaveRoom, newKey, type RoomView, share, startNext } from './room.ts';
import { type FormOnItsWay, isSameForm } from './room-messages.ts';
import type { RoomFeature } from './room-features.ts';
import * as R from './rules.ts';
import {
  $,
  type CaseRecord,
  type CounterState,
  enter,
  type FaultState,
  leave,
  type QuirkState,
  save,
  state as current,
} from './session.ts';
import {
  type Applicant,
  type Fault,
  internWasHere,
  newCode,
  readCode,
  type Shift,
  solve,
  stainedName,
  type TrollHead,
} from './shift.ts';
import { drawShiftEnd } from './shift-end.ts';
import type { Mood } from './moods.ts';
import { reviewOf } from './shift-review.ts';
import { drawSoundButton, play } from './sounds.ts';
import { stationBox } from './station-box.ts';
import { stationFault, type StationFaults, stationFaults } from './station-faults.ts';
import * as post from './tube-post.ts';
import { counterPost, sealArt, sealName } from './tube-post-box.ts';
import { storyFor } from './stories.ts';

/* Where the torch points when the power goes out: at the door, so that the applicant has to be found */
const TORCH_START = { x: 55, y: 105 };
const TORCH_STEP = 20;
/* Set by openCounter, before anything else here is used */
let state: CounterState;
let shift: Shift;
let stations: StationFaults;
let postPlan: post.PostPlan;
/* Since when a desk has been missing, or 0 */
let aloneSince = 0;
let timer: ReturnType<typeof setInterval> | undefined;
let torch = TORCH_START;
/* null until something is known about the room */
let room: RoomView | null = null;

const freshQuirk = (): QuirkState => ({
  start: 0,
  asked: [],
  questionsLeft: R.ROBOT_QUESTIONS,
  hasStool: false,
  ashes: false,
  unharmed: false,
  /* The mermaid's bathtub is empty, the werewolf has eaten the form or has calmed down */
  dry: false,
  eaten: false,
  calm: false,
  note: '',
});

const freshFault = (): FaultState => ({
  pressure: null,
  tries: 0,
  loose: false,
  bossAt: 0,
  typedAt: 0,
  typed: 0,
  caught: 0,
  bossGone: false,
  note: '',
});

export const newCounter = (
  code: string,
  time: R.TimeId,
  quirks: boolean,
  room?: string,
  features?: RoomFeature[],
): CounterState => ({
  role: 'counter',
  code,
  /* One of the TIMES, for the next shift */
  time,
  /* 0 means that there is no clock */
  minutes: R.minutesFor(readCode(code)!.level, time),
  quirks,
  case: -1,
  complaints: 0,
  startedAt: 0,
  endsAt: 0,
  firesOut: [],
  grips: [],
  fireNote: '',
  lunchEndsAt: 0,
  quirk: freshQuirk(),
  fault: freshFault(),
  /* For each case so far: when it began, how long it took and what went wrong */
  records: [],
  room,
  features,
  end: null,
});

export function openCounter(newState: CounterState) {
  /* A reload can bring a new version in the middle of a shift that began without records or a choice of time */
  const defaults = { records: [], time: newState.minutes ? 'normal' : 'none' } as const;
  state = { ...defaults, ...newState };
  shift = enter(state);
  stations = stationFaults(state.code, shift);
  postPlan = post.planPost(state.code, shift, stations);
  aloneSince = 0;
  openRoom();
  $<HTMLFormElement>('decision').reset();
  $('message').textContent = '';
  drawOptions('fee', R.FEES.map(coin));
  drawOptions(
    'paper',
    texts.papers.map((name) => `<span class="stack">${name}</span>`),
    { style: (i) => `--f:${PAPER_COLOURS[i]![0]};--edge:${PAPER_COLOURS[i]![1]}` },
  );
  drawnStamps = '';
  torch = TORCH_START;
  drawSoundButton($('sounds'), texts.bar.sounds);
  draw();
  clearInterval(timer);
  timer = setInterval(tick, 500);
}

/* ---------- The room, if the devices are connected ---------- */

function openRoom() {
  room = null;
  if (!state.room) {
    leaveRoom();
    return;
  }
  const onChange = (view: RoomView) => {
    room = view;
    drawRoom();
    receiveForm(view);
  };
  enterRoom({ code: state.code, key: state.room, onChange });
}

const isOn = (feature: RoomFeature) => state.features?.includes(feature) ?? true;

/* What hits the other desks as well */
function sharedEvent() {
  if (state.case < 0 || state.end) return null;
  if (currentFault() === 'powerCut') return isOn('powerCut') ? 'powerCut' : null;
  if (bossIsEverywhere()) return 'boss';
  /* One after the other: first the form has to come back */
  if (isWaitingForPost() || !isOn('stationFaults')) return null;
  return stations.at[state.case] ?? null;
}

/* Only the clock and what happens at every desk, nothing about the case. After the shift also how it went. */
function shareShift() {
  const running = state.case >= 0;
  share({
    phase: state.end ? 'over' : running ? 'running' : 'waiting',
    clock: !state.minutes
      ? null
      : running
        ? { endsAt: state.endsAt }
        : { left: state.minutes * 60000 },
    event: sharedEvent(),
    form: formOnItsWay(),
    review: state.end ? reviewOf(state, state.end) : undefined,
  });
}

function drawRoom() {
  const t = texts.room;
  const all = desksFor(players()).length;
  const isOpen = room?.status === 'open';
  const others = isOpen ? t.connected(room!.others, all) : t.lost;
  $('counter-room').textContent = state.room ? others : '';
  $('connected').textContent = !state.room ? '' : room?.status === 'taken' ? t.taken : others;
  drawCrew($('counter-crew'), room, players(), 'counter');
  $('others').hidden = !$('counter-crew').hidden;
  drawSwap();
  const fault = sharedEvent() && stationFault(room, players());
  stationBox($('counter-station'), 'counter', fault, stations, players());
}

/* The next shift with swapped roles, as long as somebody is there to swap with */
const nextSeats = () =>
  room?.status === 'open' && room.phase === 'over' ? swapSeats(players(), room.desks) : undefined;

function drawSwap() {
  const seats = nextSeats();
  const box = document.getElementById('swap');
  if (!state.end || !box) return;
  box.hidden = !seats;
  $('again').classList.toggle('go', !seats);
  if (!seats) return;
  const next = (Object.keys(seats) as Seat[]).find((seat) => seats[seat] === 'counter')!;
  $('swap-text').textContent = texts.end.swapText(seatName(next), seatName(seats.counter!));
}

const newShiftCode = () => newCode(language, players(), readCode(state.code)!.level);

function tick() {
  if (current?.role !== 'counter') {
    clearInterval(timer);
    return;
  }
  tickClock();
  tickLunch();
  tickBoss();
  tickPost();
  tickQuirk();
  tickMood();
}

const lose = (seconds: number) => {
  if (state.minutes) state.endsAt -= seconds * 1000;
};
const price = (seconds: number) => (state.minutes ? texts.quirks.price(seconds) : '');
const players = () => readCode(state.code)!.players;
/* Whoever helps with circulars, fires and quirks, as words for the texts */
const helper = () => texts.desks[helperDesk(players())];
const currentCase = () => shift.cases[state.case]!;
const currentFault = () => shift.faults[state.case]?.id;
const inDisguise = (c: R.Facts = currentCase()) => state.quirks && c.species === 'shapeshifter';
/* What the counter gets to see. The shapeshifter even copies the quirk of whoever it pretends to be. */
const apparentSpecies = (c: R.Facts = currentCase()) =>
  inDisguise(c) ? shift.quirks.disguise.as : c.species;
/* The species if it is up to its tricks in this shift */
const activeQuirk = (c: R.Facts = currentCase()) => (state.quirks ? apparentSpecies(c) : '');

function tickClock() {
  if (!state.minutes) {
    $('clock').textContent = texts.bar.noClock;
    return;
  }
  if (state.end) return;
  const left =
    state.case < 0
      ? state.minutes * 60
      : Math.max(0, Math.ceil((state.endsAt - Date.now()) / 1000));
  $('clock').textContent = minutes(left);
  $('clock').classList.toggle('short', left < 60);
  if (!left) finish('time');
}

/* ---------- Drawing ---------- */

function drawOptions(
  name: string,
  labels: readonly string[],
  {
    style = () => '',
    order = labels.map((_, i) => i),
  }: { style?: (i: number) => string; order?: number[] } = {},
) {
  $(name + '-options').innerHTML = order
    .map(
      (i) =>
        `<label style="${style(i)}"><input type="radio" name="${name}" id="${name}${i}" value="${i}">${labels[i]}</label>`,
    )
    .join('');
}

/* Under the witch's curse all stamps look the same, or their colours would give them away */
const stampTool = (word: string, kind: number | 'cursed') =>
  `<span class="tool tool-${kind}">${stampHandle}<b>${word}</b></span>`;
const isCursed = () => activeQuirk() === 'witch';
const wordOn = (stamp: number) =>
  isCursed() ? texts.quirks.witch.words[shift.quirks.curse[stamp]!]! : texts.stamps[stamp]!;

/* Puts the fee and the paper for the copy on the desk as soon as they are chosen */
function drawChoice() {
  const chosen = new FormData($<HTMLFormElement>('decision'));
  const paper = chosen.get('paper');
  $('carbon').hidden = paper === null;
  if (paper !== null) $('carbon').style.background = PAPER_COLOURS[Number(paper)]![0];
  const fee = chosen.get('fee');
  $('paid').innerHTML = fee === null ? '' : coin(R.FEES[Number(fee)]!);
}
$('decision').onchange = drawChoice;

const withoutMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The stamp comes down on a copy of the form, which then disappears. So nobody has to wait for it. */
function showStamping(stamp: number, right: boolean) {
  document.querySelector('.stamping')?.remove();
  if (withoutMotion()) return;
  const copy = $('sheet').cloneNode(true) as HTMLElement;
  for (const e of [copy, ...copy.querySelectorAll('[id], [data-field]')]) {
    /* The styles need to know the parts, everything else must only find the real form */
    if (e.id) e.classList.add(e.id);
    e.removeAttribute('id');
    e.removeAttribute('data-field');
  }
  copy.classList.add('stamping', right ? 'accepted' : 'refused');
  copy.inert = true;
  const kind = isCursed() ? 'cursed' : stamp;
  copy.insertAdjacentHTML(
    'beforeend',
    `<b class="imprint tool-${kind}">${wordOn(stamp)}</b>${stampTool(wordOn(stamp), kind)}`,
  );
  copy.onanimationend = (e) => {
    if (e.target === copy) copy.remove();
  };
  /* When the shift ends in the meantime */
  copy.onanimationcancel = copy.onanimationend;
  $('sheet').after(copy);
}

/* Only redrawn for a new case, so that the choice stays after a complaint */
let drawnStamps = '';
function drawStamps(cursed: boolean) {
  const key = state.code + state.case;
  if (key === drawnStamps) return;
  drawnStamps = key;
  $('stamp-options').classList.toggle('cursed', cursed);
  drawOptions(
    'stamp',
    texts.stamps.map((_, i) => stampTool(wordOn(i), cursed ? 'cursed' : i)),
    cursed ? { order: shift.quirks.order } : {},
  );
}

function draw() {
  if (state.case >= 0 && !state.end) record();
  save();
  shareShift();
  drawRoom();
  $('counter-code').textContent = $('big-code').textContent = state.code;
  $('complaints').innerHTML =
    `<span class="unseen">${texts.bar.complaints(state.complaints, R.MAX_COMPLAINTS)}</span>` +
    Array.from({ length: R.MAX_COMPLAINTS }, (_, i) =>
      i < state.complaints ? '<i class="full"></i>' : '<i></i>',
    ).join('');
  $('case-number').textContent =
    state.case < 0 ? '' : texts.bar.caseOf(state.case + 1, shift.cases.length);
  $('waiting').hidden = state.case >= 0;
  $('swapped').hidden = !state.swapped;
  $('others').textContent = texts.waiting.others(
    desksFor(players()).map(([k]) => texts.desks[k].name),
  );
  $('desk').hidden = state.case < 0 || !!state.end;
  $('end').hidden = !state.end;
  $('boss').hidden = true;
  tickClock();
  if (state.end) {
    drawEnd();
    return;
  }
  if (state.case < 0) return;

  const c = currentCase();
  const quirk = activeQuirk();
  drawWindow();
  const story = storyFor(texts, R.REQUESTS[c.request]!.id, c, apparentSpecies());
  $('speech').textContent = texts.counter.quote(
    c.firstVisit === undefined ? story : `${texts.counter.grumbles[c.grumble!]} ${story}`,
  );
  drawFields(c, quirk);
  drawStamps(quirk === 'witch');
  drawChoice();
  drawMotto();
  drawCirculars();
  /* First, because it begins the lunch break, which everything else waits for */
  drawFault();
  const burning = drawFire();
  drawPost(burning);
  const waiting = burning || isStuck() || isWaitingForPost();
  $('decision').hidden = waiting || state.quirk.dry;
  if (!waiting && !state.quirk.start) {
    /* Everything that depends on time waits until the counter can talk again */
    state.quirk.start = Math.max(Date.now(), state.lunchEndsAt);
    save();
  }
  drawBoss();
  drawQuirk(c, waiting ? '' : quirk);
  tickQuirk();
}

/* Whoever has to wait for a while drums on the counter and looks at the clock */
const isImpatient = () => Date.now() - record().startedAt > R.IMPATIENT_SECONDS * 1000;
let drawnMood: Mood = 'calm';

function picture(mood: Mood) {
  const c = currentCase();
  const quirk = activeQuirk();
  const mode = state.quirk.ashes
    ? 'ashes'
    : quirk === 'dwarf' && !state.quirk.hasStool
      ? 'hidden'
      : '';
  return scene(apparentSpecies(), c.hat, c.item, texts.counter.scene, {
    mode,
    /* Nobody can be seen who could show it */
    mood: mode ? 'calm' : mood,
    day: texts.days[c.day],
    moon: shift.moon,
    float: shift.quirks.float,
    chewing: state.quirk.eaten,
    eyes: internWasHere(shift, state.case) ? c.eyes : undefined,
    tell: inDisguise() ? shift.quirks.disguise.tell : '',
    offended: c.firstVisit !== undefined && !state.quirk.ashes,
    marks: quirk === 'troll' ? shift.quirks.heads.map((head) => head.mark) : [],
    torch: currentFault() === 'powerCut' ? torch : undefined,
  });
}

function drawWindow() {
  const dark = currentFault() === 'powerCut';
  drawnMood = isImpatient() ? 'impatient' : 'calm';
  $('window').innerHTML = picture(drawnMood);
  $('window').classList.toggle('dark', dark);
  $('window').tabIndex = dark ? 0 : -1;
}

function tickMood() {
  if (state.case >= 0 && !state.end && isImpatient() !== (drawnMood === 'impatient')) drawWindow();
}

/* What they think of the stamp, in front of the window for a moment. Like the stamp, it holds nobody up. */
function showReaction(mood: Mood) {
  removeReaction();
  /* In the dark nobody sees it */
  if (withoutMotion() || currentFault() === 'powerCut') return;
  const box = document.createElement('div');
  box.className = 'window reaction';
  box.ariaHidden = 'true';
  box.innerHTML = picture(mood);
  box.onanimationend = box.onanimationcancel = (e) => {
    if (e.target === box) box.remove();
  };
  $('window').after(box);
}
const removeReaction = () => document.querySelector('.reaction')?.remove();

/* The next one comes through the door, after the one before has left */
function comeIn() {
  if (withoutMotion()) return;
  const wall = $('wall');
  wall.classList.add('entering');
  wall.classList.toggle('after-reaction', !!document.querySelector('.reaction'));
  wall.onanimationend = (e) => {
    if (e.animationName === 'open') wall.classList.remove('entering', 'after-reaction');
  };
}

function drawFields(c: Applicant, quirk: R.Species | '') {
  const t = texts.counter;
  const digits = (n: number) =>
    `<span class="signs">${[...String(n)].map((d) => signArt(shift.quirks.digits[Number(d)]!, texts.quirks.alien.sign)).join('')}</span>`;
  const number = (n: number) => (quirk === 'alien' ? digits(n) : n);
  const unlessRobot = (value: string | number) =>
    quirk === 'robot' ? texts.quirks.robot.error : value;
  /* A missing signature has no name, because nothing is drawn */
  const names: Partial<Record<R.Signature, string>> = t.signature;
  const signature = (kind: R.Signature) => signatureArt(kind, names[kind]);
  const burntName = () =>
    [...c.name]
      .map((x, i) =>
        shift.quirks.burnt.includes(i)
          ? `<span class="hole" role="img" aria-label="${texts.quirks.dragon.hole}"></span>`
          : x,
      )
      .join('');
  const intern = texts.faults.intern;
  const stain = `<span class="stain" role="img" aria-label="${intern.stain}"></span>`;
  const coffeeName = () =>
    stainedName(texts.names.find((alike) => alike.includes(c.name))!)
      .map(([start, end]) => (end === undefined ? start : start + stain + end))
      .join(' ') + `<small>${intern.reminder}</small>`;
  /* The dragon's name has enough holes already. What is left of it fits only one file. */
  const name = () => {
    if (quirk === 'dragon') return burntName();
    return internWasHere(shift, state.case) ? coffeeName() : c.name;
  };
  /* What each head of the troll claims */
  const claims = (claim: (head: TrollHead) => string) =>
    shift.quirks.heads
      .map((head, i) => `<span class="claim">${texts.quirks.troll.heads[i]}: ${claim(head)}</span>`)
      .join('');
  const values = {
    request: t.requestAnswer,
    name: name(),
    number: unlessRobot(number(c.number)),
    age:
      quirk === 'troll' ? claims((head) => t.years(head.age)) : unlessRobot(t.years(number(c.age))),
    species: t.speciesAnswer,
    signature:
      quirk === 'troll'
        ? claims((head) => signature(head.signature) || texts.quirks.troll.unsigned)
        : unlessRobot(signature(c.signature)),
  };
  $('fields').innerHTML = (Object.entries(values) as [keyof typeof values, string | number][])
    .map(
      ([k, v]) =>
        `<div><dt>${t.fields[k]}</dt><dd data-field="${k}">${state.quirk.eaten || isStuck() || formOnItsWay() ? '' : v}</dd></div>`,
    )
    .join('');
  $('fields').classList.toggle('mirrored', quirk === 'medusa');
}

function drawMotto() {
  $('motto').hidden = !shift.motto;
  if (!shift.motto) return;
  const t = texts.counter.motto;
  /* What to do with it is only explained once, so that the desk stays clear */
  const explanation = state.case ? '' : `<p>${t.text(texts.desks.archive)}</p>`;
  $('motto').innerHTML = `<h3>${t.title(texts.mottos[shift.motto].title)}</h3>${explanation}`;
}

function drawCirculars() {
  const list = shift.circulars.filter((x) => state.case >= x.from);
  $('circulars').hidden = !list.length;
  $('circulars').innerHTML =
    `<h3>${list.length ? texts.counter.circulars[list.length - 1]!(helper()) : ''}</h3><p>` +
    list
      .map(
        (x, i) =>
          `${texts.counter.password}${list.length > 1 ? ` ${i + 1}` : ''}: <b>${x.password}</b>`,
      )
      .join('<br>') +
    '</p>';
}

function drawFire() {
  const fire = shift.faults[state.case];
  const burning = fire?.id === 'fire' && !state.firesOut.includes(state.case);
  $('fire').hidden = !burning;
  if (burning) {
    const t = texts.fax;
    $('fire').innerHTML =
      `<h2>${t.title}</h2><p>${t.text(helper())}</p>${faxMachine(fire.lamp, fire.symbol, t.label)}` +
      `<div class="buttons">${texts.grips.map((g, i) => `<button data-grip="${i}">${g}</button>`).join('')}</div>` +
      `<p role="status" class="status">${state.grips.length ? t.first(texts.grips[state.grips[0]!]!) : state.fireNote}</p>`;
  }
  return burning;
}

/* ---------- All other faults ---------- */

const lunchLeft = () => Math.ceil((state.lunchEndsAt - Date.now()) / 1000);

/* The form is still in the tube post */
const isStuck = () => currentFault() === 'blockedTube' && !state.fault.loose;

const FAULT_BOXES: Partial<Record<R.FaultId, () => string>> = {
  powerCut() {
    const t = texts.faults.powerCut;
    return withPicture(faultArt('powerCut'), t.title, t.text);
  },
  lunchBreak() {
    const t = texts.faults.lunchBreak;
    if (!state.lunchEndsAt) {
      state.lunchEndsAt = Date.now() + R.LUNCH_SECONDS * 1000;
      save();
    }
    if (lunchLeft() <= 0) return `<h2>${t.doneTitle}</h2><p>${t.doneText}</p>`;
    return `<h2>${t.title} <span id="lunch-left">${minutes(lunchLeft())}</span></h2><p>${t.text}</p>${sandwich(t.label)}`;
  },
  blockedTube() {
    const t = texts.faults.blockedTube;
    const { pressure, loose, note } = state.fault;
    const status = `<p role="status" class="status">${note}</p>`;
    if (loose) return `<h2>${t.doneTitle}</h2>${status}`;
    const action =
      pressure === null
        ? `<button class="go" data-do="pull">${t.pull}</button>`
        : `<form id="pressure-form"><label for="pressure">${t.question(helper())}</label>` +
          `<div class="password"><input type="text" id="pressure" inputmode="numeric" maxlength="2" autocomplete="off"><button class="go">${t.check}</button></div></form>`;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>${tubePost(t.label)}${action}${status}`;
  },
  intern() {
    const t = texts.faults.intern;
    return withPicture(faultArt('intern'), t.title, t.text(texts.desks.archive));
  },
  boss() {
    const t = texts.faults.boss;
    if (state.fault.bossGone) return `<h2>${t.doneTitle}</h2><p>${state.fault.note}</p>`;
    return withPicture(faultArt('boss'), t.title, t.text);
  },
};

function drawFault() {
  const fault = currentFault();
  const box = fault && FAULT_BOXES[fault];
  $('fault').hidden = !box;
  $('fault').innerHTML = box ? box() : '';
}

function tickLunch() {
  const left = $<HTMLElement | null>('lunch-left');
  if (!left || state.end) return;
  if (lunchLeft() > 0) left.textContent = minutes(lunchLeft());
  else drawFault();
}

$('fault').onclick = (e) => {
  if (!(e.target as Element).closest('[data-do=pull]')) return;
  state.fault.pressure = R.pressureAt(Date.now());
  state.fault.note = '';
  draw();
  $('pressure').focus();
};

$('fault').onsubmit = (e) => {
  e.preventDefault();
  const t = texts.faults.blockedTube;
  const fault = state.fault;
  const other = $<HTMLInputElement>('pressure').value.trim();
  if (!/^\d+$/.test(other)) return;
  if (R.pulledTogether(fault.pressure!, Number(other))) {
    fault.loose = true;
    fault.note = t.together;
  } else {
    lose(10);
    record().mistakes.push({ kind: 'tube' });
    fault.pressure = null;
    fault.tries++;
    fault.loose = fault.tries >= R.TUBE_TRIES;
    fault.note = (fault.loose ? t.byItself : t.apart) + (state.minutes ? t.lost : '');
  }
  draw();
};

/* ---------- Forms that need a seal from another desk ---------- */

const isWaitingForPost = () => !!state.post && state.post.step !== 'done';
const formHere = () => postPlan.forms.find((form) => form.case === state.case);

function formOnItsWay(): FormOnItsWay | undefined {
  if (state.post?.step !== 'away' || state.end) return;
  return { place: postPlan.forms.indexOf(formHere()!), round: state.post.round };
}

/* Decided once for each case, so that a form never needs a seal all of a sudden */
function startPost() {
  const needed =
    state.room && isOn('tubePost') && formHere() && post.everyoneIsHere(room, players());
  state.post = needed ? { step: 'here', round: 0, note: '' } : undefined;
}

function drawPost(burning: boolean) {
  $('post').hidden = !state.post || burning;
  $('post').innerHTML = state.post
    ? counterPost(state.post, texts.desks[formHere()!.desk], postPlan, price(post.RECALL_SECONDS))
    : '';
  const seal = state.post?.seal;
  $('seal-mark').hidden = seal === undefined;
  $('seal-mark').innerHTML = seal === undefined ? '' : sealArt(seal);
}

function receiveForm({ form, seal }: RoomView) {
  /* The room may still talk about the time before */
  if (seal === undefined || !state.post || !form || !isSameForm(form, formOnItsWay())) return;
  const t = texts.post;
  if (seal === postPlan.offices[formHere()!.office]) {
    state.post = { ...state.post, step: 'done', seal, note: t.right };
  } else {
    lose(post.WRONG_SEAL_SECONDS);
    record().mistakes.push({ kind: 'seal', seal });
    const note = t.wrong(sealName(seal)) + (state.minutes ? t.lost : '');
    state.post = { step: 'here', round: state.post.round + 1, note };
  }
  draw();
}

/* Nobody has to wait for a desk that is gone */
function tickPost() {
  if (!isWaitingForPost() || state.end || post.everyoneIsHere(room, players())) {
    aloneSince = 0;
    return;
  }
  aloneSince ||= Date.now();
  if (Date.now() - aloneSince < post.ALONE_SECONDS * 1000) return;
  state.post = { ...state.post!, step: 'done', note: texts.post.nobody };
  draw();
}

$('post').onclick = (e) => {
  const action = (e.target as Element).closest<HTMLElement>('[data-do]')?.dataset.do;
  if (!action || !isWaitingForPost()) return;
  if (action === 'send') state.post = { ...state.post!, step: 'away', note: '' };
  if (action === 'recall') {
    lose(post.RECALL_SECONDS);
    record().mistakes.push({ kind: 'recall' });
    state.post = { ...state.post!, step: 'done', note: texts.post.recalled };
  }
  draw();
};

/* ---------- The boss walks by ---------- */

const bossIsHere = () =>
  currentFault() === 'boss' &&
  !state.end &&
  !state.fault.bossGone &&
  state.fault.bossAt > 0 &&
  Date.now() >= state.fault.bossAt;

/* The other desks only have to look busy at the beginning of the visit, and once for each visit */
const bossIsEverywhere = () =>
  !!state.fault.everyoneUntil && state.fault.late === undefined && !state.end;

function sendBossEverywhere() {
  state.fault.everyoneUntil = Date.now() + R.BOSS_EVERYONE_SECONDS * 1000;
  save();
  shareShift();
}

/* Whoever is not connected is not missed. Nor is a second device at the same desk. */
function countLate() {
  const all = desksFor(players()).length;
  const late = room?.status === 'open' ? Math.max(0, Math.min(all, room.others) - room.busy) : 0;
  const fault = state.fault;
  fault.late = late;
  if (!late) {
    /* Nothing is redrawn, because the counter is in the middle of typing */
    save();
    shareShift();
    return;
  }
  const t = texts.faults.boss;
  const seconds = late * R.BOSS_LATE_SECONDS;
  lose(seconds);
  record().mistakes.push({ kind: 'late', desks: late });
  fault.note = t.late(late) + (state.minutes ? t.lateLost(seconds) : '');
  draw();
}

/* In front of everything else, because the counter may be looking at any part of the page */
function drawBoss() {
  if (currentFault() === 'boss' && !state.fault.bossAt) {
    state.fault.bossAt = Date.now() + R.BOSS_AFTER_SECONDS * 1000;
    save();
  }
  const here = bossIsHere();
  $('boss').hidden = !here;
  if (!here) return;
  const t = texts.faults.boss;
  $('boss').innerHTML =
    `<div>${bossArt(t.label)}<div><h2>${t.hereTitle}</h2><p role="status">${state.fault.note || t.hereText}</p></div></div>` +
    `<p id="typed" aria-hidden="true"></p><button class="go" id="type">${t.type}</button>`;
  drawTyped();
}

function drawTyped() {
  const { letter } = texts.faults.boss;
  const { typed } = state.fault;
  /* Three letters for each key, and only the end of a long letter */
  $('typed').textContent = letter
    .repeat(1 + Math.floor((typed * 3) / letter.length))
    .slice(0, typed * 3)
    .slice(-60);
}

function type() {
  state.fault.typed++;
  state.fault.typedAt = Date.now();
  save();
  drawTyped();
}

function caughtByBoss() {
  const t = texts.faults.boss;
  const fault = state.fault;
  lose(10);
  record().mistakes.push({ kind: 'boss' });
  fault.caught++;
  fault.bossGone = fault.caught >= R.BOSS_PATIENCE;
  fault.note = (fault.bossGone ? t.givesUp : t.caught) + (state.minutes ? t.lost : '');
  /* They look over the counter's shoulder once more from the beginning */
  fault.bossAt = Date.now();
  draw();
}

function tickBoss() {
  if (state.room && isOn('boss') && bossIsHere() && !state.fault.everyoneUntil)
    sendBossEverywhere();
  if (bossIsEverywhere() && Date.now() >= state.fault.everyoneUntil!) countLate();
  if (!bossIsHere()) return;
  const { bossAt, typedAt } = state.fault;
  const now = Date.now();
  const end = bossAt + R.BOSS_SECONDS * 1000;
  const patientUntil = Math.max(
    bossAt + R.BOSS_FIRST_KEY_SECONDS * 1000,
    typedAt + R.BOSS_IDLE_SECONDS * 1000,
  );
  if (Math.min(now, end) > patientUntil) {
    caughtByBoss();
  } else if (now >= end) {
    state.fault.bossGone = true;
    const t = texts.faults.boss;
    state.fault.note = state.fault.late ? t.doneLate : t.doneText;
    draw();
  } else if ($('boss').hidden) drawBoss();
}

$('boss').onclick = (e) => {
  if ((e.target as Element).closest('#type') && bossIsHere()) type();
};
/* A real keyboard works as well, but holding down one key is not typing. The button already counts
   its own keys as clicks. */
addEventListener('keydown', (e) => {
  if (state?.role !== 'counter' || current !== state || $('boss').hidden || !bossIsHere()) return;
  if (e.repeat || e.key.length > 1 || e.ctrlKey || e.metaKey || e.altKey) return;
  if ((e.target as Element).closest('button') && e.key === ' ') return;
  type();
});

function pointTorch(x: number, y: number) {
  const within = (value: number, max: number) => Math.min(max, Math.max(0, value));
  torch = { x: within(x, 360), y: within(y, 290) };
  $('torch-light').setAttribute('cx', String(torch.x));
  $('torch-light').setAttribute('cy', String(torch.y));
}

$('window').onpointerdown = $('window').onpointermove = (e) => {
  if (!$<Element | null>('torch-light')) return;
  const box = $('window').querySelector('svg')!.getBoundingClientRect();
  pointTorch(
    ((e.clientX - box.left) / box.width) * 360,
    ((e.clientY - box.top) / box.height) * 290,
  );
};

const TORCH_KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};
$('window').onkeydown = (e) => {
  const step = TORCH_KEYS[e.key];
  if (!step || !$<Element | null>('torch-light')) return;
  e.preventDefault();
  pointTorch(torch.x + step[0] * TORCH_STEP, torch.y + step[1] * TORCH_STEP);
};

/* ---------- Quirks ---------- */

const quirkNote = () => `<p role="status" class="status">${state.quirk.note}</p>`;
const choices = (kind: string, labels: string[]) =>
  `<div class="buttons">${labels.map((x, i) => `<button data-${kind}="${i}">${x}</button>`).join('')}</div>`;

const QUIRK_BOXES: Partial<Record<R.Species, (c: Applicant) => string>> = {
  vampire() {
    const t = texts.quirks.vampire;
    if (state.quirk.ashes) return `<h2>${t.ashesTitle}</h2><p>${t.ashesText}</p>`;
    if (state.quirk.unharmed) return `<h2>${t.unharmedTitle}</h2><p>${t.unharmedText}</p>`;
    if (!state.minutes) return `<h2>${t.noClockTitle}</h2><p>${t.noClockText}</p>`;
    return `<h2>${t.title} <span id="sunrise"></span></h2><p>${t.text}</p>`;
  },
  ghost() {
    const t = texts.quirks.ghost;
    return `<h2 id="fading"></h2><p>${t.text}</p><button data-do="refill">${t.refill}${price(15)}</button>`;
  },
  robot(c) {
    const t = texts.quirks.robot;
    const left = state.quirk.questionsLeft;
    const questions = R.QUESTIONS.map(({ id, answer }) => {
      const asked = state.quirk.asked.includes(id);
      const answered = asked ? `<b>${answer(c) ? t.yes : t.no}</b>` : '';
      return `<button data-question="${id}" ${asked || !left ? 'disabled' : ''} ${asked ? 'style="opacity:1"' : ''}><span>${t.questions[id]}</span>${answered}</button>`;
    }).join('');
    const restart = left ? '' : `<button data-do="restart">${t.restart}${price(15)}</button>`;
    return `<h2>${t.title}</h2><p>${t.text(left)}</p><div class="questions">${questions}</div>${restart}`;
  },
  witch() {
    const t = texts.quirks.witch;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>`;
  },
  dwarf() {
    const t = texts.quirks.dwarf;
    if (state.quirk.hasStool) return `<h2>${t.doneTitle}</h2>${quirkNote()}`;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>${choices('stool', t.stools)}${quirkNote()}`;
  },
  alien() {
    const t = texts.quirks.alien;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>`;
  },
  dragon() {
    const t = texts.quirks.dragon;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>`;
  },
  troll() {
    const t = texts.quirks.troll;
    return `<h2>${t.title}</h2><p>${t.text(helper())}</p>`;
  },
  medusa() {
    const t = texts.quirks.medusa;
    return `<h2>${t.title}</h2><p>${t.text}</p>`;
  },
  mermaid() {
    const t = texts.quirks.mermaid;
    const title = state.quirk.dry ? t.emptyTitle : `${t.title} <span id="bathtub-left"></span>`;
    const text = state.quirk.dry ? t.emptyText : t.text;
    return `<h2>${title}</h2><p>${text(helper())}</p>${choices('water', t.waters)}${quirkNote()}`;
  },
  werewolf() {
    const t = texts.quirks.werewolf;
    if (state.quirk.calm) return `<h2>${t.calmTitle}</h2>${quirkNote()}`;
    if (state.quirk.eaten)
      return `<h2>${t.eatenTitle}</h2>${quirkNote()}<p>${t.eatenText}</p><button data-do="refill">${t.refill}${price(15)}</button>`;
    return `<h2>${t.title} <span id="werewolf-left"></span></h2><p>${t.text(helper())}</p>${choices('treat', t.treats)}`;
  },
};

function drawQuirk(c: Applicant, quirk: R.Species | '') {
  $('quirk').hidden = !quirk;
  /* Only the shapeshifter has none, and it always shows the quirk of its disguise */
  if (quirk) $('quirk').innerHTML = QUIRK_BOXES[quirk]!(c);
}

/* Shows how much time is left until something happens */
function countDown(id: string, seconds: number, happen: () => void) {
  if (seconds > 0) {
    $(id).textContent = minutes(Math.ceil(seconds));
    return;
  }
  state.quirk.note = '';
  happen();
  draw();
}

/* The quirks that depend on time */
function tickQuirk() {
  if (state.case < 0 || state.end || !state.quirks || !state.quirk.start) return;
  const species = activeQuirk();
  const seconds = (Date.now() - state.quirk.start) / 1000;
  if (species === 'vampire' && state.minutes && !state.quirk.ashes && !state.quirk.unharmed) {
    if (seconds < R.VAMPIRE_SECONDS) {
      $('sunrise').textContent = minutes(Math.ceil(R.VAMPIRE_SECONDS - Math.max(0, seconds)));
      return;
    }
    if (inDisguise()) {
      state.quirk.unharmed = true;
      draw();
      return;
    }
    state.quirk.ashes = true;
    record().mistakes.push({ kind: 'ashes' });
    if (!complain()) draw();
  }
  if (species === 'mermaid' && !state.quirk.dry)
    countDown('bathtub-left', R.BATHTUB_SECONDS - seconds, () => {
      state.quirk.dry = true;
    });
  if (species === 'werewolf' && !state.quirk.calm && !state.quirk.eaten)
    countDown('werewolf-left', R.WEREWOLF_SECONDS - seconds, () => {
      state.quirk.eaten = true;
    });
  if (species === 'ghost') {
    const empty = seconds >= R.GHOST_SECONDS;
    $('fading').textContent = empty ? texts.quirks.ghost.empty : texts.quirks.ghost.fading;
    $('quirk').querySelector<HTMLElement>('[data-do=refill]')!.hidden = !empty;
    for (const el of $('fields').querySelectorAll('dd')) {
      el.style.opacity = String(Math.max(0.08, 1 - seconds / R.GHOST_SECONDS));
      if (empty) el.textContent = '';
    }
  }
}

/* ---------- Actions ---------- */

/* The record of the current case, which begins when the case is first drawn */
const record = (): CaseRecord =>
  (state.records[state.case] ??= { startedAt: Date.now(), mistakes: [] });

function stopRecord() {
  record().seconds = Math.round((Date.now() - record().startedAt) / 1000);
}

/* Returns true if that was one complaint too many */
function complain() {
  state.complaints++;
  if (state.complaints < R.MAX_COMPLAINTS) return false;
  finish('complaints');
  return true;
}

function finish(how: 'done' | 'time' | 'complaints') {
  stopRecord();
  state.end = { how, seconds: Math.round((Date.now() - state.startedAt) / 1000) };
  draw();
  scrollTo(0, 0);
}

/* The gong for the next queue number, and the fax machine if it is on fire */
function announce(delay = 0) {
  play('gong', delay);
  if (currentFault() === 'fire') play('fax', delay + 1);
}

$('next').onclick = () => {
  state.case = 0;
  state.startedAt = Date.now();
  state.endsAt = Date.now() + state.minutes * 60000;
  startPost();
  announce();
  comeIn();
  draw();
};

$('fire').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-grip]');
  if (!button) return;
  state.grips.push(Number(button.dataset.grip));
  if (state.grips.length === 2) {
    const { lamp, symbol } = shift.faults[state.case] as Extract<Fault, { id: 'fire' }>;
    if (state.grips.join() === shift.fax[`${lamp}-${symbol}`].join()) {
      state.firesOut.push(state.case);
      state.fireNote = '';
    } else {
      play('fax');
      lose(15);
      record().mistakes.push({ kind: 'grips' });
      state.fireNote = state.minutes ? texts.fax.worseTimed : texts.fax.worse;
    }
    state.grips = [];
  }
  draw();
};

$('quirk').onclick = (e) => {
  const button = (e.target as Element).closest('button');
  if (!button) return;
  const { question, stool, water, treat, do: action } = button.dataset;
  const quirk = state.quirk;
  if (question) {
    quirk.asked.push(question as R.QuestionId);
    quirk.questionsLeft--;
  }
  if (stool) {
    const t = texts.quirks.dwarf;
    const name = t.stools[Number(stool)]!;
    quirk.hasStool = Number(stool) === shift.quirks.stools[currentCase().hat];
    if (!quirk.hasStool) {
      lose(10);
      record().mistakes.push({ kind: 'stool', stool });
    }
    quirk.note = quirk.hasStool ? t.fits(name) : t.wobbles(name) + (state.minutes ? t.lost : '');
  }
  if (water) {
    const t = texts.quirks.mermaid;
    const name = t.waters[Number(water)]!;
    if (Number(water) === shift.quirks.waters[shift.quirks.float]) {
      quirk.dry = false;
      quirk.start = Date.now();
      quirk.note = t.fits(name);
    } else {
      lose(10);
      record().mistakes.push({ kind: 'water', water });
      quirk.note = t.wrong(name) + (state.minutes ? t.lost : '');
    }
  }
  if (treat) {
    const t = texts.quirks.werewolf;
    const name = t.treats[Number(treat)]!;
    quirk.calm = Number(treat) === shift.quirks.treats[shift.moon];
    quirk.note = quirk.calm ? t.fits(name) : t.wrong(name);
    if (!quirk.calm) {
      quirk.eaten = true;
      record().mistakes.push({ kind: 'treat', treat });
    }
  }
  if (action === 'restart') {
    lose(15);
    quirk.questionsLeft = R.ROBOT_QUESTIONS;
  }
  if (action === 'refill') {
    lose(15);
    quirk.start = Date.now();
    quirk.eaten = false;
  }
  draw();
};

$('decision').onsubmit = (e) => {
  e.preventDefault();
  if (state.end || isWaitingForPost()) return;
  if (bossIsHere()) {
    caughtByBoss();
    return;
  }
  const t = texts.counter;
  const form = e.target as HTMLFormElement;
  const chosen = new FormData(form);
  const parts = ['stamp', 'fee', 'paper'] as const;
  if (!parts.every((k) => chosen.has(k))) {
    $('message').textContent = t.incomplete;
    $('message').scrollIntoView({ block: 'nearest' });
    return;
  }
  /* When the stamp hits the paper */
  play('stamp', 0.12);
  const right = solve(shift, state.case);
  const wrong = parts.filter((k) => Number(chosen.get(k)) !== right[k]);
  showStamping(Number(chosen.get('stamp')), !wrong.length);
  if (wrong.length) {
    const answer = Object.fromEntries(wrong.map((k) => [k, Number(chosen.get(k))]));
    record().mistakes.push({ kind: 'answer', answer });
    if (complain()) return;
    draw();
    showReaction('angry');
    $('message').textContent = t.wrong[wrong.length]!;
    $('message').scrollIntoView({ block: 'nearest' });
    return;
  }
  const done = texts.requests[R.REQUESTS[currentCase().request]!.id].title;
  form.reset();
  if (state.case === shift.cases.length - 1) {
    finish('done');
    return;
  }
  /* Only an approval makes anybody happy */
  showReaction(right.stamp === R.APPROVED ? 'happy' : 'angry');
  /* The boss may have given up on the counter before the others had their time */
  if (bossIsEverywhere()) countLate();
  stopRecord();
  state.case++;
  state.quirk = freshQuirk();
  state.fault = freshFault();
  startPost();
  announce(0.4);
  comeIn();
  draw();
  $('message').textContent = t.right(done);
  scrollTo(0, 0);
};

/* ---------- End of the shift ---------- */

function drawEnd() {
  const t = texts.end;
  const end = state.end!;
  const endedAt = state.startedAt + end.seconds * 1000;
  drawShiftEnd(
    $('end'),
    shift,
    { ...state, end, endedAt },
    `<p>${t.swap}</p>` +
      `<div id="swap" hidden><button class="go" id="swap-roles">${t.swapRoles}</button><p id="swap-text"></p></div>` +
      `<div class="row"><button class="go" id="again">${t.again}</button><button id="home">${t.home}</button></div>`,
  );
  drawSwap();
  $('swap-roles').onclick = () => {
    const seats = nextSeats();
    /* The answer brings this device to the next shift like all the others */
    const { time, quirks, features } = state;
    if (seats) startNext({ code: newShiftCode(), time, quirks, features }, seats);
  };
  $('again').onclick = () => {
    /* The others leave the old room and find the new one with the new code */
    openCounter(
      newCounter(newShiftCode(), state.time, state.quirks, state.room && newKey(), state.features),
    );
  };
  $('home').onclick = () => {
    leave();
    dispatchEvent(new Event('left'));
  };
}
