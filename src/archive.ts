/* Everything the counter does not know, sorted into tabs. With more than two players, several desks
   share the tabs (src/desks.ts). */
import {
  bossArt,
  coin,
  furnitureArt,
  keyRing,
  PAPER_COLOURS,
  SIGNS,
  signArt,
  tabIcon,
} from './art.ts';
import { drawCrew } from './crew.ts';
import { type Desk, type DeskLists, desksFor, furnitureOf, type Tab } from './desks.ts';
import { bold, list, minutes, section, table } from './html.ts';
import { texts } from './i18n.ts';
import {
  enterRoom,
  lookBusy,
  newKey,
  type RoomView,
  sendSeal,
  takeDesk,
  timeLeft,
} from './room.ts';
import { isSameForm } from './room-messages.ts';
import * as R from './rules.ts';
import { $, type ArchiveState, enter, leave, save, state as current } from './session.ts';
import { linesOf, type PersonFile, readCode, type Shift } from './shift.ts';
import { drawShiftEnd } from './shift-end.ts';
import { endedShift } from './shift-review.ts';
import { lock, stationBox, tornOff } from './station-box.ts';
import {
  isJam,
  KEY_SECONDS,
  STATION_FAULTS,
  type StationFault,
  stationFault,
  type StationFaults,
  stationFaults,
} from './station-faults.ts';
import { planPost, type PostPlan } from './tube-post.ts';
import { deskPost, sealArt } from './tube-post-box.ts';

/* Set by openArchive, before anything else here is used */
let state: ArchiveState;
let shift: Shift;
let stations: StationFaults;
let postPlan: PostPlan;
/* null as long as there is no room */
let room: RoomView | null = null;
/* What the boss sees at this desk. Whoever was caught reads about it for a moment. */
let boss: 'idle' | 'busy' | 'caught' | null = null;
let caughtUntil = 0;
const CAUGHT_SECONDS = 5;
/* Somebody else was faster at the desk that was chosen here */
let occupied = false;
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
  stations = stationFaults(state.code, shift);
  postPlan = planPost(state.code, shift, stations);
  drawnFault = undefined;
  const names = Object.keys(desks()) as Desk[];
  if (names.length === 1) state.desk = names[0]!;
  state.device ??= newKey();
  room = null;
  occupied = false;
  boss = null;
  drawBoss();
  const onChange = (view: RoomView) => {
    room = view;
    state.room = view.status !== 'closed';
    if (view.status === 'open' && view.phase !== 'waiting') delete state.swapped;
    followBoss(view);
    if (receiveReview(view)) {
      draw();
      scrollTo(0, 0);
      return;
    }
    save();
    drawRoom();
    if (!state.desk && !state.ended) drawDesks();
  };
  const onOccupied = () => {
    if (state.ended) return;
    state.desk = null;
    delete state.swapped;
    occupied = true;
    draw();
  };
  /* The counter may have opened one. If not, this gives up after a while */
  enterRoom({
    code: state.code,
    known: !!state.room,
    device: state.device,
    desk: state.desk ?? undefined,
    onChange,
    onOccupied,
  });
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
    `<p>${state.room ? t.swapSoon : t.swap}</p><div class="row"><button data-do="home">${t.home}</button></div>`,
  );
}

function tick() {
  if (current !== state) {
    clearInterval(timer);
    return;
  }
  drawRoomClock();
  if (boss === 'caught' && Date.now() >= caughtUntil) showBoss(null);
  /* The lock can be tried again */
  if (state.stuckUntil && Date.now() >= state.stuckUntil) {
    delete state.stuckUntil;
    draw();
  }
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
  drawWaiting();
  /* Whoever has lost the counter is not left in the dark */
  $('darkness').hidden = !(
    state.desk &&
    room?.status === 'open' &&
    room.host &&
    room.event === 'powerCut'
  );
  drawStation();
  drawPost();
}

/* Who is there, until the counter calls in the first applicant. Whoever has no desk yet sees it on the
   buttons. After swapping roles it says so even before the new counter has opened the room. */
function drawWaiting() {
  const { desk, swapped, ended } = state;
  $('crew-box').hidden = !desk || !!ended;
  if (!desk || ended) return;
  drawCrew($('archive-crew'), room, players(), desk);
  $('crew-box').hidden = $('archive-crew').hidden && !swapped;
  const t = texts.room.crew;
  const title = swapped ? t.deskSwapped(texts.desks[desk]) : t.title;
  if ($('crew-title').textContent !== title) $('crew-title').textContent = title;
}

/* ---------- Forms from the counter that need a seal ---------- */

/* The one that is at this desk right now */
const formHere = () => {
  const form = room?.status === 'open' ? room.form : undefined;
  return form && postPlan.forms[form.place]?.desk === state.desk ? form : undefined;
};
const sealingOf = (form: ReturnType<typeof formHere>) =>
  form && isSameForm(form, state.sealing) ? state.sealing : undefined;

function drawPost() {
  const form = formHere();
  const sealing = sealingOf(form);
  /* Again after a broken connection or a reload */
  if (form && sealing?.sent && room!.seal === undefined) sendSeal(form, sealing.seal);
  const box = $('desk-post');
  /* The room reports again and again. Only redrawn for something new, so that the choice keeps its focus. */
  const shown = form ? [state.code, form.place, form.round, !!sealing?.sent].join() : '';
  if (box.dataset.shown === shown) return;
  const arrived = form && !sealing?.sent;
  box.dataset.shown = shown;
  box.hidden = !form;
  box.innerHTML = form ? deskPost(form, postPlan, sealing) : '';
  /* The form lies at the top, wherever somebody is reading */
  if (arrived) scrollTo(0, 0);
}

$('desk-post').onchange = (e) => {
  const form = formHere();
  if (!form) return;
  const seal = Number((e.target as HTMLInputElement).value);
  state.sealing = { ...form, seal, sent: false };
  save();
  $('desk-post').querySelector('.seal-place')!.innerHTML = sealArt(seal);
  $('desk-post').querySelector('button')!.disabled = false;
};
$('desk-post').onsubmit = (e) => {
  e.preventDefault();
  const sealing = sealingOf(formHere());
  if (!sealing) return;
  sealing.sent = true;
  save();
  drawPost();
};

/* ---------- Faults of a single desk ---------- */

/* The fault that the folder was last drawn with */
let drawnFault: StationFault | undefined;
const currentFault = () => stationFault(room, players());

function drawStation() {
  const fault = currentFault();
  stationBox($('desk-station'), state.desk, fault, stations, players());
  if (fault === drawnFault) return;
  const tabs: (ArchiveState['tab'] | undefined)[] = [fault, drawnFault].map(
    (x) => x && STATION_FAULTS[x].tab,
  );
  drawnFault = fault;
  /* Any other page stays as it is, with whatever is open or typed there */
  if (state.desk && tabs.includes(state.tab)) drawFolder();
}

function tryKey(key: number) {
  const fault = currentFault();
  if (!isJam(fault)) return;
  if (key === stations.keys[stations.plates[fault]])
    state.unlocked = [...(state.unlocked ?? []), fault];
  else {
    state.stuckUntil = Date.now() + KEY_SECONDS * 1000;
    state.stuckKey = key;
  }
}

/* A jammed lock instead of the page, as long as it is closed */
function drawFolder() {
  const { dataset } = $('folder');
  if (state.tab === 'review') {
    delete dataset.furniture;
    drawReview();
    return;
  }
  const fault = currentFault();
  const locked =
    isJam(fault) && STATION_FAULTS[fault].tab === state.tab && !state.unlocked?.includes(fault);
  const furniture = furnitureOf(state.tab, state.desk!);
  dataset.furniture = furniture;
  $('folder').innerHTML =
    (furniture === 'caretaker' ? `<div class="vents">${keyRing}</div>` : '') +
    (locked
      ? lock(fault, stations, state.stuckUntil ? (state.stuckKey ?? 0) : undefined)
      : PAGES[state.tab]());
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
    const steps = section(t.title, motto + list((t.lists as DeskLists)[players()][state.desk!]!));
    if (state.desk !== 'archive') return steps;
    const hint = players() === 2 ? `<p>${t.speciesText}</p>` : '';
    const rows = R.SPECIES.map((k) => [bold(texts.species[k][0]), texts.species[k][1]]);
    return steps + section(t.speciesTitle, hint + table(t.head, rows));
  },
  /* All of them, because only the counter sees which one it is */
  motto() {
    const t = texts.archive.motto;
    const rows = (Object.keys(R.MOTTOS) as R.MottoId[]).map((k) => [
      bold(texts.mottos[k].title),
      texts.mottos[k].rule,
    ]);
    return section(t.title, `<p>${t.text}</p>${table(t.head, rows)}<p>${t.order}</p>`);
  },
  rules() {
    const t = texts.archive.rules;
    const requests = R.REQUESTS.map(({ id }, request) => {
      const words = texts.requests[id];
      const lines = words.versions[shift.versions[request]!]!;
      const items = linesOf(shift, request).map(
        ([, stamp], i) => `${lines[i]}: ${bold(texts.stamps[stamp]!)}`,
      );
      const open = request === state.request ? ' open' : '';
      return `<details name="request" data-request="${request}"${open}><summary><span>${words.title}</span></summary>${list(items)}</details>`;
    });
    const how = `<details class="how"><summary>${t.how}</summary><p>${t.text}</p><p>${t.order}</p></details>`;
    return `${section('', how)}<div class="rules">${requests.join('')}</div>`;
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
    const title = texts.archive.tabs.files;
    if (!state.sorted)
      return section(title, `<p>${t.text}</p><p>${t.again}</p>${button}${files(shift.files)}`);
    const drawers = R.EYES.map((k) =>
      section(t.eyes[k], files(shift.files.filter((f) => f.eyes === k))),
    );
    return section(title, `<p>${t.sortedText}</p><p>${t.again}</p>${button}`) + drawers.join('');
  },
  fees() {
    const t = texts.archive.fees;
    const torn = currentFault() === 'tornFees' ? stations.torn : [];
    const rows = R.SPECIES.map((k) => {
      const mark = torn.indexOf(k);
      const fee = coin(R.FEES[shift.fees[k]]!);
      return [texts.species[k][0], mark < 0 ? fee : tornOff(mark)];
    });
    return section(t.title, table(t.head, rows)) + section('', `<p>${t.text}</p>${list(t.list)}`);
  },
  papers() {
    const t = texts.archive.papers;
    const rows = R.ITEMS.map((k) => {
      const paper = shift.papers[k];
      const colour = `<i class="swatch" style="background:${PAPER_COLOURS[paper]![0]}"></i>`;
      return [texts.items[k], colour + bold(texts.papers[paper]!)];
    });
    return section(t.title, table(t.head, rows)) + section('', `<p>${t.text}</p>`);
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
      section(
        t.blockedTube,
        `<p>${t.blockedTubeText}</p><button class="go" data-do="pull">${t.pull}</button>` +
          `<p role="status" class="status">${state.pressure === undefined ? '' : t.pressure(state.pressure)}</p>`,
      ) +
      section(t.title, `<p>${t.text}</p>${table(t.head, rows)}`) +
      section(t.boss, `<p>${t.bossText}</p>`) +
      section(t.powerCut, `<p>${t.powerCutText}</p>`) +
      section(t.lunchBreak, `<p>${t.lunchBreakText}</p>`)
    );
  },
  circulars() {
    const t = texts.archive.circulars;
    const notes = shift.circulars.map((x, i) =>
      state.opened.includes(i)
        ? section(x.password, `<p>${texts.circulars[R.CIRCULARS[x.id]!.id]}</p>`)
        : '',
    );
    const form =
      `<p>${t.text}</p><form id="password-form"><label for="password">${t.password}</label>` +
      `<div class="password"><input type="text" id="password" autocomplete="off" spellcheck="false"><button class="go">${t.open}</button></div></form>` +
      `<p class="error" id="password-error" role="alert"></p>${state.opened.length > 1 ? `<p>${t.both}</p>` : ''}`;
    return `<div class="in-order">${section(t.title, form)}${notes.join('')}</div>`;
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
      section(texts.archive.tabs.quirks, `<p>${t.text}</p>`) +
      section(t.dwarf, `<p>${t.dwarfText}</p>${table(t.dwarfHead, stoolRows)}`) +
      section(t.witch, `${table(t.witchHead, curseRows)}<p>${t.witchText}</p>`) +
      section(t.alien, `<p>${t.alienText}</p>${table(t.alienHead, signRows)}`) +
      section(t.mermaid, `<p>${t.mermaidText}</p>${table(t.mermaidHead, waterRows)}`) +
      section(t.werewolf, `<p>${t.werewolfText}</p>${table(t.werewolfHead, treatRows)}`) +
      section(
        t.troll,
        `<p>${t.trollText}</p>${list(honesty.map((mark) => texts.quirks.troll.marks[mark]))}`,
      ) +
      section(
        t.shapeshifter,
        `<p>${t.shapeshifterText}</p>${table(t.shapeshifterHead, realRows)}`,
      ) +
      section(t.dragon, `<p>${t.dragonText}</p>`) +
      section(t.medusa, `<p>${t.medusaText}</p>`) +
      section(t.robot, `<p>${t.robotText}</p>`) +
      section(t.ghost, `<p>${t.ghostText}</p>`) +
      section(t.vampire, `<p>${t.vampireText}</p>`)
    );
  },
};

function draw() {
  save();
  drawRoom();
  $('archive-code').textContent = state.code;
  $('desk-name').innerHTML = state.desk
    ? furnitureArt(state.desk) + texts.desks[state.desk].name
    : '';
  /* After the shift, whoever never chose a desk sees the review too */
  const open = !!state.desk || !!state.ended;
  $('choose-desk').hidden = open;
  $('folder').hidden = !open;
  const tabs: ArchiveState['tab'][] = state.desk ? [...desks()[state.desk]!] : [];
  if (state.ended) tabs.unshift('review');
  drawTabs(tabs);
  if (state.desk || state.tab === 'review') drawFolder();
  else drawDesks();
}

/* In the bar on a phone, what every case needs comes first. A desk with few tabs has room for all of them. */
const BAR_SIZE = 5;
const FIRST: ArchiveState['tab'][] = ['review', 'rules', 'files', 'fees', 'papers'];

function drawTabs(tabs: ArchiveState['tab'][]) {
  const inBar =
    tabs.length <= BAR_SIZE ? tabs : FIRST.filter((k) => tabs.includes(k)).slice(0, BAR_SIZE - 1);
  const isRest = (k: ArchiveState['tab']) => !inBar.includes(k);
  const first = tabs.find((k) => !isRest(k));
  const place = (k: ArchiveState['tab']) => (isRest(k) ? 'rest' : k === first ? 'first' : '');
  $('tabs').innerHTML = tabs
    .map((k) => {
      const name = k === 'review' ? texts.end.tab : texts.archive.tabs[k];
      const furniture = k === 'review' ? '' : `data-furniture="${furnitureOf(k, state.desk!)}"`;
      return `<button role="tab" data-tab="${k}" ${furniture} aria-selected="${k === state.tab}" class="${place(k)}">${tabIcon(k)}<span>${name}</span></button>`;
    })
    .join('');
  const more = tabs.some(isRest);
  $('tab-bar').hidden = !tabs.length;
  $('tab-bar').style.setProperty('--tabs', String(inBar.length + Number(more)));
  $('more').hidden = !more;
  $('more').innerHTML = `${tabIcon('more')}<span>${texts.archive.more}</span>`;
  $('more').classList.toggle('current', isRest(state.tab));
  showRest(false);
}

function showRest(shown: boolean) {
  $('more').setAttribute('aria-expanded', String(shown));
}
$('more').onclick = () => showRest($('more').getAttribute('aria-expanded') !== 'true');
addEventListener('click', (e) => {
  if (!(e.target as Element).closest('#tab-bar')) showRest(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') showRest(false);
});

let drawnDesks = '';
function drawDesks() {
  const t = texts.archive.choose;
  const taken = room?.status === 'open' ? room.desks : [];
  const buttons = (Object.entries(desks()) as [Desk, Tab[]][]).map(([k, tabs]) => {
    const folders = tabs.filter((x) => x !== 'steps').map((x) => texts.archive.tabs[x]);
    return `<button data-desk="${k}" ${taken.includes(k) ? 'disabled' : ''}>${furnitureArt(k)}<strong>${texts.desks[k].name}</strong><span>${taken.includes(k) ? t.taken : folders.join(', ')}</span></button>`;
  });
  const all = desksFor(players()).length;
  const note = taken.length >= all ? t.full : occupied ? t.occupied : '';
  const html = `<h2>${t.title}</h2><p>${t.text(players())}</p><p class="error" role="status">${note}</p>${buttons.join('')}`;
  /* The room reports again and again, which must not take the focus away */
  if (html === drawnDesks && $('choose-desk').childElementCount) return;
  drawnDesks = html;
  $('choose-desk').innerHTML = html;
}

$('choose-desk').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-desk]');
  if (!button) return;
  state.desk = button.dataset.desk as Desk;
  occupied = false;
  takeDesk(state.desk);
  draw();
};

$('tabs').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-tab]');
  if (!button) return;
  state.tab = button.dataset.tab as ArchiveState['tab'];
  draw();
  /* The bar can be reached from anywhere on the page */
  scrollTo(0, 0);
};

$('folder').onclick = (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-do], [data-key]');
  if (!button) return;
  const { do: action, key } = button.dataset;
  if (key) tryKey(Number(key));
  if (action === 'home') {
    leave();
    dispatchEvent(new Event('left'));
    return;
  }
  if (action === 'sort') state.sorted = !state.sorted;
  if (action === 'pull') state.pressure = R.pressureAt(Date.now());
  draw();
};

/* Remembers the unfolded request for when the rules are drawn again. The event does not bubble. */
$('folder').addEventListener(
  'toggle',
  (e) => {
    const { open, dataset } = e.target as HTMLDetailsElement;
    if (!dataset.request) return;
    const request = Number(dataset.request);
    /* Opening one closes another, and either event can come first */
    if (open) state.request = request;
    else if (state.request === request) delete state.request;
    save();
  },
  true,
);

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
