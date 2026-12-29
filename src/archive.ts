/* Everything the counter does not know, sorted into tabs. With more than two players, several desks
   share the tabs (src/desks.ts). */
import { bossArt, SIGNS, signArt } from './art.ts';
import { type Desk, type DeskLists, desksFor, type Tab } from './desks.ts';
import { bold, list, minutes, table } from './html.ts';
import { texts } from './i18n.ts';
import { enterRoom, lookBusy, type RoomView, timeLeft } from './room.ts';
import * as R from './rules.ts';
import { $, type ArchiveState, enter, leave, save, state as current } from './session.ts';
import { linesOf, type PersonFile, readCode, type Shift } from './shift.ts';
import { drawShiftEnd } from './shift-end.ts';
import { endedShift } from './shift-review.ts';

/* Set by openArchive, before anything else here is used */
let state: ArchiveState;
let shift: Shift;
/* null as long as there is no room */
let room: RoomView | null = null;
/* What the boss sees at this desk. Whoever was caught reads about it for a moment. */
let boss: 'idle' | 'busy' | 'caught' | null = null;
let caughtUntil = 0;
const CAUGHT_SECONDS = 5;
let timer: ReturnType<typeof setInterval> | undefined;

const players = () => readCode(state.code)!.players;
/* Without faults or a motto nobody needs the tab about them */
const desks = () =>
  Object.fromEntries(
    desksFor(players()).map(([desk, tabs]) => [
      desk,
      tabs.filter(
        (tab) =>
          (tab !== 'fax' || Object.keys(shift.faults).length) && (tab !== 'motto' || shift.motto),
      ),
    ]),
  ) as Partial<Record<Desk, Tab[]>>;

export function openArchive(newState: ArchiveState) {
  state = newState;
  shift = enter(newState);
  const names = Object.keys(desks()) as Desk[];
  if (names.length === 1) state.desk = names[0]!;
  room = null;
  boss = null;
  drawBoss();
  const onChange = (view: RoomView) => {
    room = view;
    state.room = view.status !== 'closed';
    followBoss(view);
    if (receiveReview(view)) {
      draw();
      scrollTo(0, 0);
      return;
    }
    save();
    drawRoom();
  };
  /* The counter may have opened one. If not, this gives up after a while */
  enterRoom({ code: state.code, known: !!state.room, onChange });
  draw();
  clearInterval(timer);
  timer = setInterval(tick, 500);
}

/* ---------- The room, if the counter has connected the devices ---------- */

/* Returns true if the shift has just ended. The same review comes again with every message. */
function receiveReview({ review }: RoomView) {
  if (!review || state.ended || review.case >= shift.cases.length) return false;
  state.ended = endedShift(state.code, review, Date.now());
  state.tab = 'review';
  return true;
}

function drawReview() {
  const t = texts.end;
  $('folder').innerHTML = '<div class="shift-end"></div>';
  drawShiftEnd(
    $('folder').querySelector<HTMLElement>('.shift-end')!,
    shift,
    state.ended!,
    `<p>${t.swap}</p><div class="row"><button data-do="home">${t.home}</button></div>`,
  );
}

function tick() {
  if (current !== state) {
    clearInterval(timer);
    return;
  }
  drawRoomClock();
  if (boss === 'caught' && Date.now() >= caughtUntil) showBoss(null);
}

function drawRoomClock() {
  const clock = $('shared-clock');
  const shown = room?.status === 'open' && room.phase !== 'over';
  clock.hidden = !shown;
  if (!shown) return;
  const left = timeLeft(room!);
  clock.textContent = left === null ? texts.bar.noClock : minutes(Math.ceil(left / 1000));
  clock.classList.toggle('short', left !== null && left < 60_000);
}

function drawRoom() {
  const t = texts.room;
  drawRoomClock();
  const status = () => {
    if (!room) return state.room ? t.lost : '';
    if (room.status !== 'open') return room.status === 'closed' ? t.closed : t.lost;
    if (room.phase === 'over') return t.over;
    return room.host ? '' : t.counterAway;
  };
  $('archive-room').textContent = status();
  /* Whoever has lost the counter is not left in the dark */
  $('darkness').hidden = !(
    state.desk &&
    room?.status === 'open' &&
    room.host &&
    room.event === 'powerCut'
  );
}

/* The counter decides when the time is up, and then the event is over */
function followBoss({ status, host, phase, event, looksBusy }: RoomView) {
  if (status !== 'open' || !host || phase !== 'running') showBoss(null);
  else if (event === 'boss') showBoss(looksBusy ? 'busy' : 'idle');
  else if (boss === 'idle') {
    caughtUntil = Date.now() + CAUGHT_SECONDS * 1000;
    showBoss('caught');
  } else if (boss === 'busy') showBoss(null);
}

function showBoss(now: typeof boss) {
  if (now === boss) return;
  boss = now;
  drawBoss();
}

function drawBoss() {
  const box = $('office-boss');
  box.hidden = !boss;
  if (!boss) return;
  const t = texts.room.boss;
  const { label, hereTitle, lost } = texts.faults.boss;
  const text = t[boss] + (boss === 'caught' && room!.left !== null ? lost : '');
  const button = boss === 'idle' ? `<button class="go" id="look-busy">${t.button}</button>` : '';
  box.innerHTML = `<div>${bossArt(label)}<div><h2>${hereTitle}</h2><p role="status">${text}</p></div></div>${button}`;
}

$('office-boss').onclick = (e) => {
  if ((e.target as Element).closest('#look-busy')) lookBusy();
};

/* The torch follows a mouse or finger, and the keyboard from one button to the next */
function pointTorch(x: number, y: number) {
  $('darkness').style.setProperty('--x', `${x}px`);
  $('darkness').style.setProperty('--y', `${y}px`);
}
$('archive').onpointermove = $('archive').onpointerdown = (e) => pointTorch(e.clientX, e.clientY);
$('archive').addEventListener('focusin', (e) => {
  const target = e.target as Element;
  if (!target.matches(':focus-visible')) return;
  const box = target.getBoundingClientRect();
  pointTorch(box.left + Math.min(box.width / 2, 100), box.top + box.height / 2);
});

/* Only drawn once a desk is chosen */
const PAGES: Record<Tab, () => string> = {
  steps() {
    const t = texts.archive.steps;
    const motto = desks()[state.desk!]!.includes('motto') ? `<p>${t.motto}</p>` : '';
    const steps = `<h2>${t.title}</h2>${motto}${list((t.lists as DeskLists)[players()][state.desk!]!)}`;
    if (state.desk !== 'archive') return steps;
    const hint = players() === 2 ? `<p>${t.speciesText}</p>` : '';
    return `${steps}<h2>${t.speciesTitle}</h2>${hint}${table(
      t.head,
      R.SPECIES.map((k) => [bold(texts.species[k][0]), texts.species[k][1]]),
    )}`;
  },
  /* All of them, because only the counter sees which one it is */
  motto() {
    const t = texts.archive.motto;
    const rows = (Object.keys(R.MOTTOS) as R.MottoId[]).map((k) => [
      bold(texts.mottos[k].title),
      texts.mottos[k].rule,
    ]);
    return `<h2>${t.title}</h2><p>${t.text}</p>${table(t.head, rows)}<p>${t.order}</p>`;
  },
  rules() {
    const t = texts.archive.rules;
    const requests = R.REQUESTS.map(({ id }, request) => {
      const words = texts.requests[id];
      const lines = words.versions[shift.versions[request]!]!;
      const items = linesOf(shift, request).map(
        ([, stamp], i) => `${lines[i]}: ${bold(texts.stamps[stamp]!)}`,
      );
      return `<details name="request"><summary>${words.title}</summary>${list(items)}</details>`;
    });
    return `<p>${t.text}</p><p>${t.order}</p><div class="rules">${requests.join('')}</div>`;
  },
  files() {
    const t = texts.archive.files;
    const files = (list: PersonFile[]) =>
      table(
        t.head,
        list.map((f) => [
          `<span class="name">${f.name}</span>`,
          f.warnings,
          f.banned ? bold(t.yes) : t.no,
        ]),
      );
    /* Always there if there are faults, so that it does not give away whether the intern comes */
    const button = Object.keys(shift.faults).length
      ? `<button data-do="sort">${state.sorted ? t.unsort : t.sort}</button>`
      : '';
    if (!state.sorted) return `<p>${t.text}</p><p>${t.again}</p>${button}${files(shift.files)}`;
    const drawers = R.EYES.map(
      (k) => `<h2>${t.eyes[k]}</h2>${files(shift.files.filter((f) => f.eyes === k))}`,
    );
    return `<p>${t.sortedText}</p><p>${t.again}</p>${drawers.join('')}${button}`;
  },
  fees() {
    const t = texts.archive.fees;
    const rows = R.SPECIES.map((k) => [texts.species[k][0], bold(R.FEES[shift.fees[k]]!)]);
    return `<h2>${t.title}</h2>${table(t.head, rows)}<p>${t.text}</p>${list(t.list)}`;
  },
  papers() {
    const t = texts.archive.papers;
    const rows = R.ITEMS.map((k) => [texts.items[k], bold(texts.papers[shift.papers[k]]!)]);
    return `<h2>${t.title}</h2>${table(t.head, rows)}<p>${t.text}</p>`;
  },
  fax() {
    const t = texts.archive.fax;
    const rows = R.LAMPS.flatMap((lamp) =>
      R.SYMBOLS.map((symbol) => [
        texts.lamps[lamp],
        texts.symbols[symbol],
        shift.fax[`${lamp}-${symbol}`].map((i) => texts.grips[i]).join(t.then),
      ]),
    );
    return (
      /* First, so that the lever is in reach while everyone is counting down */
      `<h2>${t.blockedTube}</h2><p>${t.blockedTubeText}</p><button class="go" data-do="pull">${t.pull}</button>` +
      `<p role="status" class="status">${state.pressure === undefined ? '' : t.pressure(state.pressure)}</p>` +
      `<h2>${t.title}</h2><p>${t.text}</p>${table(t.head, rows)}` +
      `<h2>${t.boss}</h2><p>${t.bossText}</p>` +
      `<h2>${t.powerCut}</h2><p>${t.powerCutText}</p>` +
      `<h2>${t.lunchBreak}</h2><p>${t.lunchBreakText}</p>`
    );
  },
  circulars() {
    const t = texts.archive.circulars;
    const notes = shift.circulars.map((x, i) =>
      state.opened.includes(i)
        ? `<div class="note"><h3>${x.password}</h3><p>${texts.circulars[R.CIRCULARS[x.id]!.id]}</p></div>`
        : '',
    );
    return (
      `<h2>${t.title}</h2><p>${t.text}</p><form id="password-form"><label for="password">${t.password}</label>` +
      `<div class="password"><input type="text" id="password" autocomplete="off" spellcheck="false"><button class="go">${t.open}</button></div></form>` +
      `<p class="error" id="password-error" role="alert"></p>${notes.join('')}${state.opened.length > 1 ? `<p>${t.both}</p>` : ''}`
    );
  },
  quirks() {
    const t = texts.archive.quirks;
    const { stools, curse, digits, missingDigit, honesty, waters, treats } = shift.quirks;
    const stoolRows = R.HATS.map((k) => [
      k === 'none' ? t.bald : texts.hats[k],
      bold(texts.quirks.dwarf.stools[stools[k]]!),
    ]);
    const curseRows = texts.quirks.witch.words.map((word, i) => [
      word,
      bold(texts.stamps[curse.indexOf(i)]!),
    ]);
    const signRows = SIGNS.map((_, sign) => [sign, digits.indexOf(sign)] as const)
      .filter(([, digit]) => digit !== missingDigit)
      .map(([sign, digit]) => [
        `<span class="signs">${signArt(sign, texts.quirks.alien.sign)}</span>`,
        bold(digit),
      ]);
    const waterRows = R.FLOATS.map((k) => [
      t.floats[k],
      bold(texts.quirks.mermaid.waters[waters[k]]!),
    ]);
    const treatRows = R.MOONS.map((k) => [
      t.moons[k],
      bold(texts.quirks.werewolf.treats[treats[k]]!),
    ]);
    const realRows = (Object.keys(R.DISGUISES) as R.Disguise[]).map((k) => [
      bold(texts.species[k][0]),
      texts.species[k][1],
    ]);
    return (
      `<p>${t.text}</p>` +
      `<h2>${t.dwarf}</h2><p>${t.dwarfText}</p>${table(t.dwarfHead, stoolRows)}` +
      `<h2>${t.witch}</h2>${table(t.witchHead, curseRows)}<p>${t.witchText}</p>` +
      `<h2>${t.alien}</h2><p>${t.alienText}</p>${table(t.alienHead, signRows)}` +
      `<h2>${t.mermaid}</h2><p>${t.mermaidText}</p>${table(t.mermaidHead, waterRows)}` +
      `<h2>${t.werewolf}</h2><p>${t.werewolfText}</p>${table(t.werewolfHead, treatRows)}` +
      `<h2>${t.troll}</h2><p>${t.trollText}</p>${list(honesty.map((mark) => texts.quirks.troll.marks[mark]))}` +
      `<h2>${t.shapeshifter}</h2><p>${t.shapeshifterText}</p>${table(t.shapeshifterHead, realRows)}` +
      `<h2>${t.dragon}</h2><p>${t.dragonText}</p>` +
      `<h2>${t.medusa}</h2><p>${t.medusaText}</p>` +
      `<h2>${t.robot}</h2><p>${t.robotText}</p>` +
      `<h2>${t.ghost}</h2><p>${t.ghostText}</p>` +
      `<h2>${t.vampire}</h2><p>${t.vampireText}</p>`
    );
  },
};

function draw() {
  save();
  drawRoom();
  $('archive-code').textContent = state.code;
  $('desk-name').textContent = state.desk ? texts.desks[state.desk].name : '';
  /* After the shift, whoever never chose a desk sees the review too */
  const open = !!state.desk || !!state.ended;
  $('choose-desk').hidden = open;
  $('folder').hidden = !open;
  const tabs: ArchiveState['tab'][] = state.desk ? [...desks()[state.desk]!] : [];
  if (state.ended) tabs.unshift('review');
  $('tabs').innerHTML = tabs
    .map(
      (k) =>
        `<button role="tab" data-tab="${k}" aria-selected="${k === state.tab}">${k === 'review' ? texts.end.tab : texts.archive.tabs[k]}</button>`,
    )
    .join('');
  if (state.tab === 'review') drawReview();
  else if (state.desk) $('folder').innerHTML = PAGES[state.tab]();
  else drawDesks();
}

function drawDesks() {
  const t = texts.archive.choose;
  const buttons = (Object.entries(desks()) as [Desk, Tab[]][]).map(([k, tabs]) => {
    const folders = tabs.filter((x) => x !== 'steps').map((x) => texts.archive.tabs[x]);
    return `<button data-desk="${k}"><strong>${texts.desks[k].name}</strong><span>${folders.join(', ')}</span></button>`;
  });
  $('choose-desk').innerHTML = `<h2>${t.title}</h2><p>${t.text(players())}</p>${buttons.join('')}`;
}

$('choose-desk').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-desk]');
  if (!button) return;
  state.desk = button.dataset.desk as Desk;
  draw();
};

$('tabs').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-tab]');
  if (!button) return;
  state.tab = button.dataset.tab as ArchiveState['tab'];
  draw();
};

$('folder').onclick = (e) => {
  const action = (e.target as Element).closest<HTMLElement>('[data-do]')?.dataset.do;
  if (!action) return;
  if (action === 'home') {
    leave();
    dispatchEvent(new Event('left'));
    return;
  }
  if (action === 'sort') state.sorted = !state.sorted;
  if (action === 'pull') state.pressure = R.pressureAt(Date.now());
  draw();
};

$('folder').onsubmit = (e) => {
  e.preventDefault();
  /* Spaces don't matter, the password is only heard */
  const word = $<HTMLInputElement>('password')
    .value.toUpperCase()
    .replace(/[^A-Z]/g, '');
  const i = shift.circulars.findIndex((x) => x.password === word);
  if (i < 0) {
    $('password-error').textContent = texts.archive.circulars.unknown;
    return;
  }
  if (!state.opened.includes(i)) state.opened.push(i);
  draw();
};
