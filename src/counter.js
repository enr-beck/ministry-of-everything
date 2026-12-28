/* The counter: sees the applicant and the form, solves the quirks and stamps. */
import { faxMachine, sandwich, scene, signArt, signatureArt } from './art.js';
import { DESKS, helperDesk } from './desks.js';
import { language, texts } from './i18n.js';
import * as R from './rules.js';
import { $, enter, leave, save, shift, state } from './session.js';
import { newCode, readCode, solve } from './shift.js';
import { storyFor } from './stories.js';

const PAPER_COLOURS = ['#ffc4d0', '#ffe66b', '#b9ccff'];
/* Where the torch points when the power goes out: at the door, so that the applicant has to be found */
const TORCH_START = { x: 55, y: 105 };
const TORCH_STEP = 20;
let timer = 0;
let torch = TORCH_START;

const freshQuirk = () => ({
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

export const newCounter = (code, time, quirks) => ({
  role: 'counter',
  code,
  /* One of the TIMES, for the next shift */
  time,
  /* 0 means that there is no clock */
  minutes: R.minutesFor(readCode(code).level, time),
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
  /* For each case so far: when it began, how long it took and what went wrong */
  records: [],
  end: null,
});

export function openCounter(newState) {
  /* A reload can bring a new version in the middle of a shift that began without records or a choice of time */
  enter({ records: [], time: newState.minutes ? 'normal' : 'none', ...newState });
  $('decision').reset();
  $('message').textContent = '';
  drawOptions('fee', R.FEES);
  drawOptions('paper', texts.papers, { style: (i) => `--f:${PAPER_COLOURS[i]}` });
  drawnStamps = '';
  torch = TORCH_START;
  draw();
  clearInterval(timer);
  timer = setInterval(tick, 500);
}

function tick() {
  if (state?.role !== 'counter') {
    clearInterval(timer);
    return;
  }
  tickClock();
  tickLunch();
  tickQuirk();
}

const minutes = (seconds) =>
  Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
const lose = (seconds) => {
  if (state.minutes) state.endsAt -= seconds * 1000;
};
const price = (seconds) => (state.minutes ? texts.quirks.price(seconds) : '');
const players = () => readCode(state.code).players;
/* Whoever helps with circulars, fires and quirks, as words for the texts */
const helper = () => texts.desks[helperDesk(players())];
const currentCase = () => shift.cases[state.case];
const currentFault = () => shift.faults[state.case]?.id;
const inDisguise = (c = currentCase()) => state.quirks && c.species === 'shapeshifter';
/* What the counter gets to see. The shapeshifter even copies the quirk of whoever it pretends to be. */
const apparentSpecies = (c = currentCase()) =>
  inDisguise(c) ? shift.quirks.disguise.as : c.species;
/* The species if it is up to its tricks in this shift */
const activeQuirk = (c = currentCase()) => (state.quirks ? apparentSpecies(c) : '');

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

function drawOptions(name, labels, { style = () => '', order = labels.map((_, i) => i) } = {}) {
  $(name + '-options').innerHTML = order
    .map(
      (i) =>
        `<label style="${style(i)}"><input type="radio" name="${name}" id="${name}${i}" value="${i}">${labels[i]}</label>`,
    )
    .join('');
}

/* Only redrawn for a new case, so that the choice stays after a complaint */
let drawnStamps = '';
function drawStamps(cursed) {
  const key = state.code + state.case;
  if (key === drawnStamps) return;
  drawnStamps = key;
  $('stamp-options').classList.toggle('cursed', cursed);
  if (cursed)
    drawOptions(
      'stamp',
      texts.stamps.map((_, i) => texts.quirks.witch.words[shift.quirks.curse[i]]),
      { order: shift.quirks.order },
    );
  else drawOptions('stamp', texts.stamps);
}

function draw() {
  if (state.case >= 0 && !state.end) record();
  save();
  $('counter-code').textContent = $('big-code').textContent = state.code;
  $('complaints').textContent = texts.bar.complaints(state.complaints, R.MAX_COMPLAINTS);
  $('case-number').textContent =
    state.case < 0 ? '' : texts.bar.caseOf(state.case + 1, shift.cases.length);
  $('waiting').hidden = state.case >= 0;
  $('others').textContent = texts.waiting.others(
    Object.keys(DESKS[players()]).map((k) => texts.desks[k].name),
  );
  $('desk').hidden = state.case < 0 || !!state.end;
  $('end').hidden = !state.end;
  tickClock();
  if (state.end) {
    drawEnd();
    return;
  }
  if (state.case < 0) return;

  const c = currentCase();
  const quirk = activeQuirk();
  const dark = currentFault() === 'powerCut';
  const mode = state.quirk.ashes
    ? 'ashes'
    : quirk === 'dwarf' && !state.quirk.hasStool
      ? 'hidden'
      : '';
  $('window').innerHTML = scene(apparentSpecies(), c.hat, c.item, texts.counter.scene, {
    mode,
    day: texts.days[c.day],
    moon: shift.moon,
    float: shift.quirks.float,
    chewing: state.quirk.eaten,
    tell: inDisguise() ? shift.quirks.disguise.tell : '',
    offended: c.firstVisit !== undefined && !state.quirk.ashes,
    marks: quirk === 'troll' ? shift.quirks.heads.map((head) => head.mark) : [],
    torch: dark ? torch : undefined,
  });
  $('window').classList.toggle('dark', dark);
  $('window').tabIndex = dark ? 0 : -1;
  const story = storyFor(texts, R.REQUESTS[c.request].id, c, apparentSpecies());
  $('speech').textContent = texts.counter.quote(
    c.firstVisit === undefined ? story : `${texts.counter.grumbles[c.grumble]} ${story}`,
  );
  drawFields(c, quirk);
  drawStamps(quirk === 'witch');
  drawMotto();
  drawCirculars();
  drawFault();
  const burning = drawFire();
  $('decision').hidden = burning || state.quirk.dry;
  if (!burning && !state.quirk.start) {
    /* Everything that depends on time waits until the counter can talk again */
    state.quirk.start = Math.max(Date.now(), state.lunchEndsAt);
    save();
  }
  drawQuirk(c, burning ? '' : quirk);
  tickQuirk();
}

function drawFields(c, quirk) {
  const t = texts.counter;
  const digits = (n) =>
    `<span class="signs">${[...String(n)].map((d) => signArt(shift.quirks.digits[d], texts.quirks.alien.sign)).join('')}</span>`;
  const number = (n) => (quirk === 'alien' ? digits(n) : n);
  const unlessRobot = (value) => (quirk === 'robot' ? texts.quirks.robot.error : value);
  const signature = (kind) => signatureArt(kind, t.signature[kind]);
  const name = [...c.name].map((x, i) =>
    shift.quirks.burnt.includes(i)
      ? `<span class="hole" role="img" aria-label="${texts.quirks.dragon.hole}"></span>`
      : x,
  );
  /* What each head of the troll claims */
  const claims = (claim) =>
    shift.quirks.heads
      .map((head, i) => `<span class="claim">${texts.quirks.troll.heads[i]}: ${claim(head)}</span>`)
      .join('');
  const values = {
    request: t.requestAnswer,
    name: quirk === 'dragon' ? name.join('') : c.name,
    number: unlessRobot(number(c.number)),
    age:
      quirk === 'troll' ? claims((head) => t.years(head.age)) : unlessRobot(t.years(number(c.age))),
    species: t.speciesAnswer,
    signature:
      quirk === 'troll'
        ? claims((head) => signature(head.signature) || texts.quirks.troll.unsigned)
        : unlessRobot(signature(c.signature)),
  };
  $('fields').innerHTML = Object.entries(values)
    .map(
      ([k, v]) =>
        `<div><dt>${t.fields[k]}</dt><dd data-field="${k}">${state.quirk.eaten ? '' : v}</dd></div>`,
    )
    .join('');
  $('fields').classList.toggle('mirrored', quirk === 'medusa');
}

function drawMotto() {
  $('motto').hidden = !shift.motto;
  if (!shift.motto) return;
  const t = texts.counter.motto;
  $('motto').innerHTML =
    `<h3>${t.title(texts.mottos[shift.motto].title)}</h3><p>${t.text(texts.desks.archive)}</p>`;
}

function drawCirculars() {
  const list = shift.circulars.filter((x) => state.case >= x.from);
  $('circulars').hidden = !list.length;
  $('circulars').innerHTML =
    `<h3>${list.length ? texts.counter.circulars[list.length - 1](helper()) : ''}</h3><p>` +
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
  const burning = currentFault() === 'fire' && !state.firesOut.includes(state.case);
  $('fire').hidden = !burning;
  if (burning) {
    const t = texts.fax;
    $('fire').innerHTML =
      `<h2>${t.title}</h2><p>${t.text(helper())}</p>${faxMachine(fire.lamp, fire.symbol, t.label)}` +
      `<div class="buttons">${texts.grips.map((g, i) => `<button data-grip="${i}">${g}</button>`).join('')}</div>` +
      `<p role="status" class="status">${state.grips.length ? t.first(texts.grips[state.grips[0]]) : state.fireNote}</p>`;
  }
  return burning;
}

/* ---------- Power cut and lunch break ---------- */

const lunchLeft = () => Math.ceil((state.lunchEndsAt - Date.now()) / 1000);

const FAULT_BOXES = {
  powerCut() {
    const t = texts.faults.powerCut;
    return `<h2>${t.title}</h2><p>${t.text}</p>`;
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
};

function drawFault() {
  const box = FAULT_BOXES[currentFault()];
  $('fault').hidden = !box;
  $('fault').innerHTML = box ? box() : '';
}

function tickLunch() {
  const left = $('lunch-left');
  if (!left || state.end) return;
  if (lunchLeft() > 0) left.textContent = minutes(lunchLeft());
  else drawFault();
}

function pointTorch(x, y) {
  const within = (value, max) => Math.min(max, Math.max(0, value));
  torch = { x: within(x, 360), y: within(y, 290) };
  $('torch-light').setAttribute('cx', torch.x);
  $('torch-light').setAttribute('cy', torch.y);
}

$('window').onpointerdown = $('window').onpointermove = (e) => {
  if (!$('torch-light')) return;
  const box = $('window').querySelector('svg').getBoundingClientRect();
  pointTorch(
    ((e.clientX - box.left) / box.width) * 360,
    ((e.clientY - box.top) / box.height) * 290,
  );
};

$('window').onkeydown = (e) => {
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
    e.key
  ];
  if (!step || !$('torch-light')) return;
  e.preventDefault();
  pointTorch(torch.x + step[0] * TORCH_STEP, torch.y + step[1] * TORCH_STEP);
};

/* ---------- Quirks ---------- */

const quirkNote = () => `<p role="status" class="status">${state.quirk.note}</p>`;
const choices = (kind, labels) =>
  `<div class="buttons">${labels.map((x, i) => `<button data-${kind}="${i}">${x}</button>`).join('')}</div>`;

const QUIRK_BOXES = {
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

function drawQuirk(c, quirk) {
  $('quirk').hidden = !quirk;
  if (quirk) $('quirk').innerHTML = QUIRK_BOXES[quirk](c);
}

/* Shows how much time is left until something happens */
function countDown(id, seconds, happen) {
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
    $('quirk').querySelector('[data-do=refill]').hidden = !empty;
    for (const el of $('fields').querySelectorAll('dd')) {
      el.style.opacity = Math.max(0.08, 1 - seconds / R.GHOST_SECONDS);
      if (empty) el.textContent = '';
    }
  }
}

/* ---------- Actions ---------- */

/* The record of the current case, which begins when the case is first drawn */
const record = () => (state.records[state.case] ??= { startedAt: Date.now(), mistakes: [] });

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

function finish(how) {
  stopRecord();
  state.end = { how, seconds: Math.round((Date.now() - state.startedAt) / 1000) };
  draw();
  scrollTo(0, 0);
}

$('next').onclick = () => {
  state.case = 0;
  state.startedAt = Date.now();
  state.endsAt = Date.now() + state.minutes * 60000;
  draw();
};

$('fire').onclick = (e) => {
  const button = e.target.closest('[data-grip]');
  if (!button) return;
  state.grips.push(Number(button.dataset.grip));
  if (state.grips.length === 2) {
    const { lamp, symbol } = shift.faults[state.case];
    if (state.grips.join() === shift.fax[`${lamp}-${symbol}`].join()) {
      state.firesOut.push(state.case);
      state.fireNote = '';
    } else {
      lose(15);
      record().mistakes.push({ kind: 'grips' });
      state.fireNote = state.minutes ? texts.fax.worseTimed : texts.fax.worse;
    }
    state.grips = [];
  }
  draw();
};

$('quirk').onclick = (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  const { question, stool, water, treat, do: action } = button.dataset;
  const quirk = state.quirk;
  if (question) {
    quirk.asked.push(question);
    quirk.questionsLeft--;
  }
  if (stool) {
    const t = texts.quirks.dwarf;
    const name = t.stools[stool];
    quirk.hasStool = Number(stool) === shift.quirks.stools[currentCase().hat];
    if (!quirk.hasStool) {
      lose(10);
      record().mistakes.push({ kind: 'stool', stool });
    }
    quirk.note = quirk.hasStool ? t.fits(name) : t.wobbles(name) + (state.minutes ? t.lost : '');
  }
  if (water) {
    const t = texts.quirks.mermaid;
    const name = t.waters[water];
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
    const name = t.treats[treat];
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
  if (state.end) return;
  const t = texts.counter;
  const chosen = new FormData(e.target);
  const parts = ['stamp', 'fee', 'paper'];
  if (!parts.every((k) => chosen.has(k))) {
    $('message').textContent = t.incomplete;
    return;
  }
  const right = solve(shift, state.case);
  const wrong = parts.filter((k) => Number(chosen.get(k)) !== right[k]);
  if (wrong.length) {
    const answer = Object.fromEntries(wrong.map((k) => [k, Number(chosen.get(k))]));
    record().mistakes.push({ kind: 'answer', answer });
    if (complain()) return;
    draw();
    $('message').textContent = t.wrong[wrong.length];
    return;
  }
  const done = texts.requests[R.REQUESTS[currentCase().request].id].title;
  e.target.reset();
  if (state.case === shift.cases.length - 1) {
    finish('done');
    return;
  }
  stopRecord();
  state.case++;
  state.quirk = freshQuirk();
  draw();
  $('message').textContent = t.right(done);
  scrollTo(0, 0);
};

/* ---------- End of the shift ---------- */

/* A whole answer or only its wrong parts, in words. A cursed stamp also gets the word that was on it. */
function answerText({ stamp, fee, paper }, c) {
  const curse =
    activeQuirk(c) === 'witch' ? ` (${texts.quirks.witch.words[shift.quirks.curse[stamp]]})` : '';
  return [
    stamp !== undefined && texts.stamps[stamp] + curse,
    fee !== undefined && texts.end.fee(R.FEES[fee]),
    paper !== undefined && texts.papers[paper],
  ]
    .filter(Boolean)
    .join(', ');
}

const MISTAKES = {
  answer: ({ answer }, c) => texts.end.mistakes.answer(answerText(answer, c)),
  grips: () => texts.end.mistakes.grips,
  stool: ({ stool }) => texts.end.mistakes.stool(texts.quirks.dwarf.stools[stool]),
  water: ({ water }) => texts.end.mistakes.water(texts.quirks.mermaid.waters[water]),
  treat: ({ treat }) => texts.end.mistakes.treat(texts.quirks.werewolf.treats[treat]),
  ashes: () => texts.end.mistakes.ashes,
};

/* The same mistake several times is one line with a number */
function mistakeList(mistakes, c) {
  const counts = new Map();
  for (const mistake of mistakes) {
    const text = MISTAKES[mistake.kind](mistake, c);
    counts.set(text, (counts.get(text) ?? 0) + 1);
  }
  const lines = [...counts].map(([text, n]) => `<li>${text}${n > 1 ? ` (${n}×)` : ''}</li>`);
  return lines.length ? `<ul>${lines.join('')}</ul>` : `<p>${texts.end.noMistakes}</p>`;
}

function reviewCase(entry, i) {
  /* Missing if the shift began in a version without records */
  if (!entry) return '';
  const t = texts.end;
  const c = shift.cases[i];
  const open = state.end.how !== 'done' && i === state.case;
  const fault = { fire: texts.fax, ...texts.faults }[shift.faults[i]?.id];
  const notes = [
    t.wanted(c.name, texts.requests[R.REQUESTS[c.request].id].title),
    c.firstVisit !== undefined && t.cameBack(c.firstVisit + 1),
    inDisguise(c) && t.shapeshifter(texts.species[shift.quirks.disguise.as][0]),
    fault && t.fault(fault.title),
  ];
  return (
    `<li><div class="heading"><h3>${t.case(i + 1, texts.species[c.species][0])}</h3>` +
    `<span>${t.took(minutes(entry.seconds))}${open ? `, ${t.open}` : ''}</span></div>` +
    `<p>${notes.filter(Boolean).join(' ')}</p>` +
    `<p>${t.correct(answerText(solve(shift, i), c))}</p>${mistakeList(entry.mistakes, c)}</li>`
  );
}

function drawEnd() {
  const t = texts.end;
  const { how, seconds } = state.end;
  $('end').innerHTML =
    `<div class="verdict">${t.stamp[how]}</div><h2>${t.title[how]}</h2>` +
    `<p>${how === 'done' ? '' : t.solved(state.case, shift.cases.length) + ' '}${t.used(minutes(seconds), state.complaints)}</p>` +
    `<p>${t.swap}</p>` +
    `<div class="row"><button class="go" id="again">${t.again}</button><button id="home">${t.home}</button></div>` +
    `<h2>${t.review}</h2>${shift.motto ? `<p>${t.motto(texts.mottos[shift.motto])}</p>` : ''}<ol class="review">${state.records.map(reviewCase).join('')}</ol>`;
  $('again').onclick = () => {
    const { level } = readCode(state.code);
    openCounter(newCounter(newCode(language, players(), level), state.time, state.quirks));
  };
  $('home').onclick = () => {
    leave();
    dispatchEvent(new Event('left'));
  };
}
