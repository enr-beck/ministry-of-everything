/* The archive: everything the counter does not know, sorted into tabs. */
import { SIGNS, signArt } from './art.js';
import { texts } from './i18n.js';
import * as R from './rules.js';
import { $, enter, save, shift, state } from './session.js';

export function openArchive(newState) {
  enter(newState);
  $('tabs').innerHTML = texts.archive.tabs
    .map((name, i) => `<button role="tab" data-tab="${i}">${name}</button>`)
    .join('');
  draw();
}

const bold = (text) => `<b>${text}</b>`;
const list = (items, tag = 'ol') =>
  `<${tag}>${items.map((x) => `<li>${x}</li>`).join('')}</${tag}>`;
const table = (head, rows) =>
  `<table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>` +
  rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('') +
  '</tbody></table>';

/* In the order of texts.archive.tabs */
const PAGES = [
  function steps() {
    const t = texts.archive.steps;
    return `<h2>${t.title}</h2>${list(t.list)}<h2>${t.speciesTitle}</h2><p>${t.speciesText}</p>${table(
      t.head,
      R.SPECIES.map((k) => [bold(texts.species[k][0]), texts.species[k][1]]),
    )}`;
  },
  function rules() {
    const t = texts.archive.rules;
    const requests = R.REQUESTS.map(({ id, lines }) => {
      const words = texts.requests[id];
      const items = lines.map(([, stamp], i) => `${words.lines[i]}: ${bold(texts.stamps[stamp])}`);
      return `<details name="request"><summary>${words.title}</summary>${list(items)}</details>`;
    });
    return `<p>${t.text}</p><p>${t.order}</p><div class="rules">${requests.join('')}</div>`;
  },
  function files() {
    const t = texts.archive.files;
    return `<p>${t.text}</p>${table(
      t.head,
      shift.files.map((f) => [
        `<span class="name">${f.name}</span>`,
        f.warnings,
        f.banned ? bold(t.yes) : t.no,
      ]),
    )}`;
  },
  function fees() {
    const t = texts.archive.fees;
    const rows = R.SPECIES.map((k) => [texts.species[k][0], bold(R.FEES[shift.fees[k]])]);
    return `<h2>${t.title}</h2>${table(t.head, rows)}<p>${t.text}</p>${list(t.list)}`;
  },
  function papers() {
    const t = texts.archive.papers;
    const rows = R.ITEMS.map((k) => [texts.items[k], bold(texts.papers[shift.papers[k]])]);
    return `<h2>${t.title}</h2>${table(t.head, rows)}<p>${t.text}</p>`;
  },
  function fax() {
    const t = texts.archive.fax;
    const rows = R.LAMPS.flatMap((lamp) =>
      R.SYMBOLS.map((symbol) => [
        texts.lamps[lamp],
        texts.symbols[symbol],
        shift.fax[`${lamp}-${symbol}`].map((i) => texts.grips[i]).join(t.then),
      ]),
    );
    return `<h2>${t.title}</h2><p>${t.text}</p>${table(t.head, rows)}`;
  },
  function circulars() {
    const t = texts.archive.circulars;
    const notes = shift.circulars.map((x, i) =>
      state.opened.includes(i)
        ? `<div class="note"><h3>${x.password}</h3><p>${texts.circulars[R.CIRCULARS[x.id].id]}</p></div>`
        : '',
    );
    return (
      `<h2>${t.title}</h2><p>${t.text}</p><form id="password-form"><label for="password">${t.password}</label>` +
      `<div class="password"><input type="text" id="password" autocomplete="off" spellcheck="false"><button class="go">${t.open}</button></div></form>` +
      `<p class="error" id="password-error" role="alert"></p>${notes.join('')}${state.opened.length > 1 ? `<p>${t.both}</p>` : ''}`
    );
  },
  function quirks() {
    const t = texts.archive.quirks;
    const { stools, curse, digits, missingDigit } = shift.quirks;
    const stoolRows = R.HATS.map((k) => [
      k === 'none' ? t.bald : texts.hats[k],
      bold(texts.quirks.dwarf.stools[stools[k]]),
    ]);
    const curseRows = texts.quirks.witch.words.map((word, i) => [
      word,
      bold(texts.stamps[curse.indexOf(i)]),
    ]);
    const signRows = SIGNS.map((_, sign) => [sign, digits.indexOf(sign)])
      .filter(([, digit]) => digit !== missingDigit)
      .map(([sign, digit]) => [
        `<span class="signs">${signArt(sign, texts.quirks.alien.sign)}</span>`,
        bold(digit),
      ]);
    return (
      `<p>${t.text}</p>` +
      `<h2>${t.dwarf}</h2><p>${t.dwarfText}</p>${table(t.dwarfHead, stoolRows)}` +
      `<h2>${t.witch}</h2>${table(t.witchHead, curseRows)}<p>${t.witchText}</p>` +
      `<h2>${t.alien}</h2><p>${t.alienText}</p>${table(t.alienHead, signRows)}` +
      `<h2>${t.robot}</h2><p>${t.robotText}</p>` +
      `<h2>${t.ghost}</h2><p>${t.ghostText}</p>` +
      `<h2>${t.vampire}</h2><p>${t.vampireText}</p>`
    );
  },
];

function draw() {
  save();
  $('archive-code').textContent = state.code;
  for (const button of $('tabs').children)
    button.setAttribute('aria-selected', Number(button.dataset.tab) === state.tab);
  $('folder').innerHTML = PAGES[state.tab]();
}

$('tabs').onclick = (e) => {
  const button = e.target.closest('[data-tab]');
  if (!button) return;
  state.tab = Number(button.dataset.tab);
  draw();
};

$('folder').onsubmit = (e) => {
  e.preventDefault();
  /* Spaces don't matter, the password is only heard */
  const word = $('password')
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
