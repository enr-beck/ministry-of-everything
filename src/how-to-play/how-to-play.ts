/* The page that explains the game, with one example case. Everything it shows comes from the rules and
   texts of the game itself. */
import {
  bossArt,
  circularLetters,
  faxMachine,
  mottoPoster,
  sandwich,
  scene,
  sealPicture,
  type SceneOptions,
  signatureArt,
  tubePost,
} from '../art.ts';
import { fillColourMenu } from '../colours.ts';
import { desksFor, PLAYERS, type Tab } from '../desks.ts';
import { bold, list, table } from '../html.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from '../i18n.ts';
import type { Texts } from '../lang/index.ts';
import * as R from '../rules.ts';
import { linesOf, solve } from '../shift.ts';
import { type Example, makeExample } from './example.ts';

/* All of them are in index.html */
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const items = (entries: string[]) => entries.map((x) => `<li>${x}</li>`).join('');
const card = (picture: string, title: string, body: string) =>
  `<article class="card">${picture}<div><h4>${title}</h4>${body}</div></article>`;

function drawDesks() {
  const t = texts.howToPlay.desks;
  $('desks').innerHTML = PLAYERS.map((players) => {
    const rows = desksFor(players).map(([desk, tabs]) => [
      texts.desks[desk].name,
      tabs
        .filter((x) => x !== 'steps')
        .map((x) => texts.archive.tabs[x])
        .join(', '),
    ]);
    const all = [[texts.start.counter, t.counter], ...rows];
    return card(
      '',
      t.players(players),
      `<dl>${all.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`,
    );
  }).join('');
}

function drawCounter(example: Example) {
  const [c] = example.cases;
  const t = texts.counter;
  const helper = texts.desks.archive;
  $('speech').textContent = t.quote(texts.requests[R.REQUESTS[c.request]!.id].stories[c.story]!);
  $('window').innerHTML = scene(c.species, c.hat, c.item, t.scene, { day: texts.days[c.day] });
  const values = {
    request: t.requestAnswer,
    name: c.name,
    number: c.number,
    age: t.years(c.age),
    species: t.speciesAnswer,
    signature: signatureArt(
      c.signature,
      (t.signature as Partial<Record<R.Signature, string>>)[c.signature],
    ),
  };
  $('fields').innerHTML = (Object.entries(values) as [keyof typeof values, string | number][])
    .map(([k, v]) => `<div><dt>${t.fields[k]}</dt><dd>${v}</dd></div>`)
    .join('');
  $('circular').innerHTML =
    `<h4>${t.circulars[0]!(helper)}</h4><p>${t.password}: ${bold(example.circulars[0].password)}</p>`;
  const { title, text } = texts.quirks.witch;
  $('curse').innerHTML = `<h4>${title}</h4><p>${text(helper)}</p>`;
}

/* What the archive looks up in each step of the conversation: the tab and the part of it that matters */
type Excerpts = [tab: Tab, body: string][];
const EXCERPTS: Record<
  keyof Texts['howToPlay']['example']['steps'],
  (example: Example) => Excerpts
> = {
  request({ cases: [c] }) {
    const t = texts.archive.steps;
    const [name, looks] = texts.species[c.species];
    const titles = (['curseRenewal', 'curseFirst'] as const).map((id) => texts.requests[id].title);
    return [
      ['steps', table(t.head, [[bold(name), looks]])],
      ['rules', list(titles, 'ul')],
    ];
  },
  file({ files }) {
    const t = texts.archive.files;
    const rows = files.map((f) => [
      `<span class="name">${f.name}</span>`,
      f.warnings,
      f.banned ? bold(t.yes) : t.no,
    ]);
    return [['files', table(t.head, rows)]];
  },
  stamp(example: Example) {
    const { request } = example.cases[0];
    const words = texts.requests[R.REQUESTS[request]!.id];
    const lines = words.versions[example.versions[request]!]!;
    const rules = linesOf(example, request).map(
      ([, stamp], i) => `${lines[i]}: ${bold(texts.stamps[stamp]!)}`,
    );
    return [['rules', `<h4>${words.title}</h4>${list(rules)}`]];
  },
  feeAndPaper({ cases: [c], fees, papers }) {
    const { fees: fee, papers: paper } = texts.archive;
    const feeRow = [texts.species[c.species][0], bold(R.FEES[fees[c.species]!]!)];
    const paperRow = [texts.items[c.item], bold(texts.papers[papers[c.item]!]!)];
    return [
      ['fees', `${table(fee.head, [feeRow])}<p>${fee.text}</p>${list(fee.list)}`],
      ['papers', `${table(paper.head, [paperRow])}<p>${paper.text}</p>`],
    ];
  },
  circular({ circulars: [x] }) {
    const text = texts.circulars[R.CIRCULARS[x.id]!.id];
    return [['circulars', `<h4>${x.password}</h4><p>${text}</p>`]];
  },
  curse({ quirks: { curse } }) {
    const rows = texts.quirks.witch.words.map((word, i) => [
      word,
      bold(texts.stamps[curse.indexOf(i)]!),
    ]);
    return [['quirks', table(texts.archive.quirks.witchHead, rows)]];
  },
};

function drawTalk(example: Example) {
  const speakers = { counter: texts.start.counter, archive: texts.desks.archive.name };
  const { steps } = texts.howToPlay.example;
  $('talk').innerHTML = (
    Object.entries(EXCERPTS) as [keyof typeof EXCERPTS, (example: Example) => Excerpts][]
  )
    .map(([step, excerpt]) => {
      const { title, lines, note } = steps[step];
      const talk = lines.map(
        ([speaker, line]) =>
          `<p class="line ${speaker}"><b>${speakers[speaker]}</b><span>${line}</span></p>`,
      );
      const tabs = excerpt(example).map(
        ([tab, body]) =>
          `<div class="excerpt"><span class="tab">${speakers.archive}: ${texts.archive.tabs[tab]}</span><div class="paper">${body}</div></div>`,
      );
      return `<li><h4>${title}</h4><div class="lines">${talk.join('')}</div><div class="excerpts">${tabs.join('')}</div><p class="note">${note}</p></li>`;
    })
    .join('');
  const { stamp, fee, paper } = solve(example, 0);
  $('verdict').innerHTML =
    `${texts.stamps[stamp]}<br />${texts.howToPlay.example.feeAndPaper(R.FEES[fee]!, texts.papers[paper]!)}`;
}

function drawTrouble() {
  const t = texts.howToPlay.trouble;
  const lunch = texts.faults.lunchBreak;
  type Look = [hat: R.Hat, item: R.Item, details?: SceneOptions, as?: R.Species];
  const looks: Record<R.Species, Look> = {
    vampire: ['topHat', 'suitcase'],
    ghost: ['none', 'plant'],
    robot: ['hardHat', 'umbrella'],
    witch: ['flowers', 'chicken'],
    dwarf: ['topHat', 'plant', { mode: 'hidden' }],
    alien: ['none', 'suitcase'],
    dragon: ['none', 'plant'],
    troll: ['none', 'umbrella', { marks: ['noseRing', 'eyePatch'] }],
    /* As a witch with the wrong nose */
    shapeshifter: ['flowers', 'chicken', { tell: 'nose' }, 'witch'],
    medusa: ['none', 'suitcase'],
    mermaid: ['flowers', 'umbrella', { float: 'duck' }],
    werewolf: ['none', 'chicken', { moon: 'full' }],
  };
  const beings = R.SPECIES.map((k) => {
    const [name] = texts.species[k];
    const [hat, item, details, as = k] = looks[k];
    return card(scene(as, hat, item, name, details), name, `<p>${t.species[k]}</p>`);
  });
  const onDesk = (picture: string) => `<div class="on-desk">${picture}</div>`;
  const dark = scene('witch', 'topHat', 'plant', texts.faults.powerCut.title, {
    torch: { x: 160, y: 135 },
  });
  const { blockedTube, intern, boss } = texts.faults;
  const coloured = scene('dwarf', 'none', 'suitcase', intern.title, { eyes: 'blue' });
  const regular = scene('alien', 'flowers', 'umbrella', t.regulars.title, { offended: true });
  const { motto, circulars } = texts.archive.tabs;
  $('applicants').innerHTML = beings.join('');
  $('faults').innerHTML = [
    card(
      onDesk(faxMachine('blue', 'pretzel', texts.fax.label)),
      texts.fax.title,
      `<p>${t.fax}</p>`,
    ),
    card(dark, texts.faults.powerCut.title, `<p>${t.powerCut}</p>`),
    card(onDesk(sandwich(lunch.label)), lunch.title, `<p>${t.lunchBreak}</p>`),
    card(onDesk(tubePost(blockedTube.label)), blockedTube.title, `<p>${t.blockedTube}</p>`),
    card(coloured, intern.title, `<p>${t.intern}</p>`),
    card(onDesk(bossArt(boss.label)), boss.title, `<p>${t.boss}</p>`),
  ].join('');
  $('more').innerHTML = [
    card(onDesk(mottoPoster(motto)), motto, `<p>${t.motto}</p>`),
    card(onDesk(circularLetters(circulars)), circulars, `<p>${t.circulars}</p>`),
    card(regular, t.regulars.title, `<p>${t.regulars.text}</p>`),
    card(
      onDesk(sealPicture({ animal: 0, left: false, crown: true }, t.post.label)),
      t.post.title,
      `<p>${t.post.text}</p>`,
    ),
  ].join('');
}

function draw() {
  const t = texts.howToPlay;
  const example = makeExample(texts);
  document.title = `${t.title}: ${texts.title}`;
  $<HTMLSelectElement>('language').value = language;
  fillColourMenu($<HTMLSelectElement>('colours'), texts.colours);
  $('picture').innerHTML = scene('vampire', 'hardHat', 'chicken', texts.counter.scene);
  $('start-steps').innerHTML = items(t.start.steps);
  $('tips').innerHTML = items(t.tips.list);
  drawDesks();
  drawCounter(example);
  drawTalk(example);
  drawTrouble();
}

fillLanguageMenu($<HTMLSelectElement>('language'), draw);
useLanguage(chosenLanguage());
draw();
