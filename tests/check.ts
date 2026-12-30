/* Checks codes, rules and texts without a browser: npm test */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { scene, type SceneOptions, SIGNS } from '../src/art.ts';
import { keyArt, stainArt } from '../src/fault-art.ts';
import { type Mood, MOODS } from '../src/moods.ts';
import { GRADES, gradeOf, REMARKS, remarkOf, TITLES, titleOf } from '../src/certificate.ts';
import {
  entryHtml,
  HEADING,
  HIGHLIGHT,
  highlights,
  KINDS,
  newer,
  parseChangelog,
} from '../src/changelog.ts';
import { COLOURS } from '../src/colours.ts';
import { type DeskLists, DESKS, desksFor, helperDesk, PLAYERS } from '../src/desks.ts';
import { makeExample, RIGHT_FILE, WRONG_FILE } from '../src/how-to-play/example.ts';
import { preferredLanguage } from '../src/i18n.ts';
import { type LanguageId, LANGUAGES } from '../src/lang/index.ts';
import * as R from '../src/rules.ts';
import type { Mistake } from '../src/session.ts';
import {
  type Applicant,
  compareVersion,
  fallFor,
  internWasHere,
  linesOf,
  makeShift,
  matchingFiles,
  newCode,
  readCode,
  SHIFT_VERSION,
  solve,
  stainedName,
  type TrollHead,
} from '../src/shift.ts';
import {
  isJam,
  KEYS,
  PLATES,
  STATION_FAULTS,
  type StationFault,
  stationFault,
  stationFaults,
  TORN_ROWS,
  whoIsHit,
} from '../src/station-faults.ts';
import {
  OFFICES,
  planPost,
  SEALED_FORMS,
  sealParts,
  SEALS,
  SEALS_AT_DESK,
} from '../src/tube-post.ts';
import type { RoomView } from '../src/room.ts';
import { storyFor } from '../src/stories.ts';
import {
  CHANGELOG,
  LINE,
  newEntries,
  problem,
  saysNotAffected,
  TEXTS,
} from '../scripts/website-texts-check.ts';

const SHIFTS = 4000;
const languages = Object.keys(LANGUAGES) as LanguageId[];
const levels = Object.keys(R.LEVELS) as R.LevelId[];
const LETTERS = 'ABDEFHKLMNPRSTUW';

/* ---------- Codes ---------- */
for (const language of languages)
  for (const players of PLAYERS)
    for (const level of levels)
      for (let i = 0; i < 100; i++) {
        const code = newCode(language, players, level);
        assert.equal(code.length, 6);
        assert.deepEqual(readCode(code), { language, players, level });
        /* One wrong letter never leads to another shift, nor is it taken for another version */
        for (let at = 0; at < code.length; at++)
          for (const x of LETTERS)
            if (x !== code[at])
              assert.equal(compareVersion(code.slice(0, at) + x + code.slice(at + 1)), undefined);
      }
for (const bad of ['', 'ABC', 'AAAAB', 'ABCDEF', 'ABDEFHK', 'XYZ1AB', 'abdeah', '<b>xxx'])
  assert.equal(readCode(bad), undefined, bad);

/* Every version recognises the codes of the others and knows which one is older */
for (let ahead = -7; ahead <= 8; ahead++) {
  const start = LETTERS[(SHIFT_VERSION + ahead) & 15] + newCode('de').slice(1, 5);
  const code = [...LETTERS].map((x) => start + x).filter((x) => compareVersion(x) !== undefined);
  assert.equal(code.length, 1);
  assert.equal(compareVersion(code[0]!), Math.sign(ahead));
  assert.equal(readCode(code[0]!) === undefined, ahead !== 0);
}
/* A code from before there were versions */
assert.equal(compareVersion('FFFAA'), -1);
assert.equal(readCode('FFFAA'), undefined);

/* ---------- Desks: together they have every tab exactly once, and texts for all of it ---------- */
for (const players of PLAYERS) {
  const desks = desksFor(players);
  assert.equal(desks.length, players - 1);
  const tabs = desks.flatMap(([, list]) => list.filter((x) => x !== 'steps'));
  assert.deepEqual([...tabs].sort(), DESKS[2].archive!.filter((x) => x !== 'steps').sort());
  const helper = DESKS[players][helperDesk(players)]!;
  for (const tab of ['fax', 'circulars', 'quirks'] as const) assert.ok(helper.includes(tab));
  for (const k of languages) {
    const { archive, desks: names } = LANGUAGES[k];
    for (const [desk, list] of desks) {
      assert.ok(names[desk] && (archive.steps.lists as DeskLists)[players][desk]!.length);
      for (const tab of list) assert.ok(archive.tabs[tab], `${k}: tab ${tab}`);
    }
  }
}

assert.equal(preferredLanguage(['fr-FR', 'de-AT', 'en']), 'de');
assert.equal(preferredLanguage(['fr', 'es']), 'en');

/* ---------- Version: devices with the same one must agree on every shift ---------- */
/* Everything that both sides have to agree on. Wording is not part of it, except where the devices share a
   word or refer to a place in a list. */
{
  let n = 0;
  const shifts = languages.flatMap((language) =>
    PLAYERS.flatMap((players) =>
      levels.flatMap((level) =>
        Array.from({ length: 20 }, () => {
          const shift = makeShift(newCode(language, players, level, () => (n++ * 0.618034) % 1));
          return { ...shift, results: shift.cases.map((_, i) => solve(shift, i)) };
        }),
      ),
    ),
  );
  const words = languages.map((k) => {
    const { stamps, papers, grips, quirks } = LANGUAGES[k];
    return {
      stamps,
      papers,
      grips,
      curses: quirks.witch.words,
      stools: quirks.dwarf.stools,
      waters: quirks.mermaid.waters,
      treats: quirks.werewolf.treats,
    };
  });
  const stamps = R.REQUESTS.map((r) => r.versions.map((lines) => lines.map(([, stamp]) => stamp)));
  const { FEES, CIRCULARS, TUBE_NUMBERS } = R;
  const shared = JSON.stringify({ shifts, words, stamps, DESKS, FEES, CIRCULARS, TUBE_NUMBERS });
  const fingerprint = createHash('sha256').update(shared).digest('hex').slice(0, 12);
  assert.equal(
    fingerprint,
    '54605ff31961',
    'The same code now leads to a different shift. If that is intended, raise SHIFT_VERSION in src/shift.ts by one and put the new fingerprint here in tests/check.ts.',
  );
}

/* ---------- Texts: every language has the same structure ---------- */
const shape = (x: unknown): unknown => {
  if (Array.isArray(x)) return x.map(shape);
  if (x && typeof x === 'object')
    return Object.fromEntries(
      Object.entries(x)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([k, value]) => [k, shape(value)]),
    );
  return typeof x === 'function' ? `function(${x.length})` : typeof x;
};
for (const k of languages) {
  const t = LANGUAGES[k];
  assert.deepEqual(shape(t), shape(LANGUAGES.de), `structure of ${k}.ts`);

  const allNames = t.names.flat();
  assert.equal(new Set(allNames).size, allNames.length, `${k}: names are unique`);
  assert.ok(
    t.names.length >= Math.max(...Object.values(R.LEVELS).map((x) => x.cases)) &&
      t.names.every((g) => g.length === 3),
  );
  /* Whatever the coffee leaves of a name still leads to its three files, so the eyes decide between them */
  for (const alike of t.names) {
    const [first, ...others] = alike.map((name) =>
      stainedName([name, ...alike.filter((x) => x !== name)]),
    );
    for (const other of others) assert.deepEqual(other, first, `${k}: ${alike}`);
    const pattern = first!.map(([start, end]) => (end === undefined ? start : `${start}.*${end}`));
    const fits = allNames.filter((name) => new RegExp(`^${pattern.join(' ')}$`).test(name));
    assert.deepEqual(fits, alike, `${k}: too much coffee on ${pattern.join(' ')}`);
  }
  assert.deepEqual(Object.keys(t.archive.files.eyes), R.EYES);
  assert.equal(new Set(t.passwords).size, t.passwords.length);
  for (const word of t.passwords) assert.match(word, /^[A-Z]+$/, `${k}: password ${word}`);
  assert.equal(t.grips.length, R.GRIPS);
  assert.equal(t.counter.grumbles.length, R.GRUMBLES);
  assert.equal(t.quirks.dwarf.stools.length, R.STOOLS);
  assert.equal(t.quirks.mermaid.waters.length, R.WATERS);
  assert.equal(t.quirks.werewolf.treats.length, R.TREATS);
  assert.deepEqual(Object.keys(t.archive.quirks.floats), R.FLOATS);
  assert.deepEqual(Object.keys(t.archive.quirks.moons), R.MOONS);
  assert.deepEqual(Object.keys(t.colours), COLOURS);
  assert.deepEqual(Object.keys(t.start.levels), levels);
  assert.deepEqual(Object.keys(t.start.times), Object.keys(R.TIMES));
  assert.deepEqual(Object.keys(t.species), R.SPECIES);
  assert.deepEqual(Object.keys(t.quirks.troll.marks), R.TROLL_MARKS);
  assert.deepEqual(Object.keys(t.hats), R.HATS);
  assert.deepEqual(Object.keys(t.items), R.ITEMS);
  assert.deepEqual(Object.keys(t.days), R.DAYS);
  assert.deepEqual(Object.keys(t.mottos), Object.keys(R.MOTTOS));
  assert.deepEqual(
    Object.keys(t.circulars),
    R.CIRCULARS.map((x) => x.id),
  );
  assert.deepEqual(
    Object.keys(t.quirks.robot.questions),
    R.QUESTIONS.map((x) => x.id),
  );
  assert.deepEqual(
    Object.keys(t.requests),
    R.REQUESTS.map((x) => x.id),
  );

  const stories: string[] = [];
  /* In a power cut the counter has to find out who is there */
  const expectNoSpecies = (story: string) => {
    for (const [name] of Object.values(t.species))
      assert.doesNotMatch(story, new RegExp('\\b' + name, 'i'), `${k}: names the species`);
  };
  for (const name of allNames) expectNoSpecies(name);
  for (const { id, only, versions } of R.REQUESTS) {
    assert.deepEqual(
      t.requests[id].versions.map((lines) => lines.length),
      versions.map((lines) => lines.length),
      `${k}: lines of ${id}`,
    );
    assert.equal(t.requests[id].stories.length, 3, `${k}: stories of ${id}`);
    stories.push(...t.requests[id].stories);
    if (only) [t.requests[id].title, ...t.requests[id].stories].forEach(expectNoSpecies);
  }
  for (const [species, own] of Object.entries(t.ownStories) as [
    R.Species,
    Record<R.RequestId, string>,
  ][]) {
    assert.ok(R.SPECIES.includes(species), `${k}: stories of ${species}`);
    assert.deepEqual(
      Object.keys(own),
      R.REQUESTS.filter((x) => !x.only).map((x) => x.id),
      `${k}: stories of ${species}`,
    );
    Object.values(own).forEach(expectNoSpecies);
    stories.push(...Object.values(own));
  }
  assert.equal(new Set(stories).size, stories.length, `${k}: stories are unique`);
}
assert.equal(SIGNS.length, 10);
/* Every key and every stain that has a name also has a drawing of its own */
for (const { stations } of Object.values(LANGUAGES)) {
  const drawings = [
    ...stations.keys.map((_, i) => keyArt(i)),
    ...stations.marks.map((_, i) => stainArt(i)),
  ];
  assert.equal(new Set(drawings).size, stations.keys.length + stations.marks.length);
  for (const drawing of drawings) assert.ok(!drawing.includes('undefined'));
}

/* ---------- Requests that only one species makes ---------- */
{
  const own = R.REQUESTS.flatMap((r) => r.only ?? []);
  for (const species of new Set(own)) {
    /* Two that are easy to mix up, so knowing who is there is not enough */
    assert.equal(own.filter((x) => x === species).length, 2, `${species}: needs a pair`);
    /* Otherwise the request would tell the real one from the shapeshifter in disguise */
    assert.ok(species !== 'shapeshifter' && !(species in R.DISGUISES), `${species}: gives it away`);
  }
}

/* ---------- Example on the page "How to play": the conversation matches the rules ---------- */
for (const k of languages) {
  const t = LANGUAGES[k];
  const example = makeExample(t);
  const { file, stamp, feeAndPaper, circular, curse } = t.howToPlay.example.steps;
  const says = (
    step: { lines: [string, string][]; note: string },
    ...words: (string | number | undefined)[]
  ) => {
    const said = step.lines.map(([, line]) => line).join(' ') + ' ' + step.note;
    for (const word of words)
      assert.ok(
        said.toLowerCase().includes(String(word).toLowerCase()),
        `${k}: the example does not mention ${word}`,
      );
  };
  const before = solve({ ...example, circulars: [] }, 0);
  const after = solve(example, 0);
  const wrongFile = { ...example.cases[0], ...example.files[WRONG_FILE] };
  const mistake = solve({ ...example, cases: [wrongFile] }, 0);
  assert.deepEqual(before, { stamp: R.APPROVED, fee: 1, paper: R.YELLOW });
  assert.deepEqual(after, { stamp: R.REJECTED, fee: 1, paper: R.YELLOW });
  says(file, example.files[RIGHT_FILE]!.name, t.stamps[mistake.stamp], R.FEES[mistake.fee]);
  says(stamp, t.stamps[before.stamp]);
  says(feeAndPaper, example.cases[0].age, R.FEES[before.fee], t.papers[before.paper]);
  says(circular, example.circulars[0].password, t.stamps[after.stamp]);
  says(curse, ...t.quirks.witch.words, R.FEES[after.fee], t.papers[after.paper]);
  const word = t.quirks.witch.words[example.quirks.curse[after.stamp]!];
  assert.ok(curse.lines.at(-1)![1].startsWith(word!), `${k}: the example uses the wrong stamp`);
}

/* ---------- Installed app: one manifest per language, the same except for the texts ---------- */
const manifests = languages.map((k) => {
  const file = new URL(`../public/manifest.${k}.webmanifest`, import.meta.url);
  const { name, short_name, description, lang, ...rest } = JSON.parse(readFileSync(file, 'utf8'));
  assert.deepEqual([name, lang], [LANGUAGES[k].title, k]);
  assert.ok(short_name && description);
  return rest;
});
for (const m of manifests) assert.deepEqual(m, manifests[0]);
for (const { src } of manifests[0].icons)
  assert.ok(existsSync(new URL('../public/' + src, import.meta.url)), src);

/* ---------- Changelog: "What's new?" shows both files, so they have to match ---------- */
{
  const FILES = {
    'CHANGELOG.md': ['Added', 'Changed', 'Fixed'],
    'CHANGELOG.de.md': ['Neu', 'Geändert', 'Behoben'],
  };
  const outlines = Object.entries(FILES).map(([file, names]) => {
    const text = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
    const lines = text.split('\n');
    /* Whatever the game would silently leave out is an error */
    const first = lines.findIndex((x) => x.startsWith('## '));
    for (const [i, line] of lines.slice(first).entries())
      /* Only in the English file, directly below a heading */
      if (line === HIGHLIGHT && names.includes('Added') && lines[first + i - 2]!.startsWith('## '))
        continue;
      else if (line.startsWith('## '))
        assert.match(
          line,
          HEADING,
          `${file}: has to be "## [0.1.2] - 2026-12-28 14:05 UTC - Title"`,
        );
      else if (line.startsWith('### '))
        assert.ok(names.includes(line.slice(4)), `${file}: unknown group "${line}"`);
      else assert.match(line, /^(- \S.*)?$/, `${file}: neither a heading nor an entry`);

    const versions = parseChangelog(text);
    assert.equal(versions.at(-1)!.version, '0.1.0', `${file}: the first version`);
    /* A little later than now is fine, because clocks differ */
    let before = Date.now() + 10 * 60 * 1000;
    versions.forEach(({ version, time, groups }, i) => {
      const at = Date.parse(time);
      assert.equal(new Date(at).toISOString().slice(0, 16) + 'Z', time, `${file}: no such time`);
      assert.ok(
        at <= before,
        `${file}: ${version} is later than the version above it, or than now`,
      );
      before = at;
      if (i) {
        const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
        const next = [`${major}.${minor}.${patch + 1}`, `${major}.${minor + 1}.0`];
        const above = versions[i - 1]!.version;
        assert.ok(next.includes(above), `${file}: ${above} does not follow ${version}`);
      }
      const order = groups.map((g) => names.indexOf(g.name));
      assert.ok(order.length, `${file}: ${version} is empty`);
      assert.deepEqual(order, [...new Set(order)].sort(), `${file}: order of groups in ${version}`);
      for (const { name, entries } of groups)
        assert.ok(entries.length, `${file}: ${name} in ${version} is empty`);
    });
    return versions.map(
      ({ version, time, groups }) =>
        `${version} ${time} ${groups.map((g) => `${g.kind}: ${g.entries.length}`).join(', ')}`,
    );
  });
  assert.deepEqual(outlines[1], outlines[0], 'CHANGELOG.de.md does not match CHANGELOG.md');
  assert.deepEqual(Object.keys(KINDS), Object.values(FILES).flat());

  /* What softcapgames.com shows: the marked versions, in both languages */
  const [en, de] = Object.keys(FILES).map((file) =>
    readFileSync(new URL('../' + file, import.meta.url), 'utf8'),
  ) as [string, string];
  const times = (text: string) => highlights(en, text).map(({ time }) => time);
  assert.ok(times(en).length > 0 && times(en).length <= 3);
  assert.deepEqual(times(de), times(en));
  const release = (n: number, mark = '') =>
    `## [0.1.${n}] - 2026-12-24 09:3${n} UTC - V${n}\n${mark}\n### Added\n\n- **A** [b](c) ${n}\n\n`;
  const sample = `# Title\n\n${release(3)}${release(2, `\n${HIGHLIGHT}\n`)}${release(1)}`;
  assert.deepEqual(highlights(sample, sample), [
    { time: '2026-12-24T09:32Z', title: 'V2', text: 'A b 2' },
  ]);

  const [example] = parseChangelog(
    '# Title\n- Not an entry\n## [0.1.2] - 2026-12-25 18:00 UTC - A & B\n\n### Added\n\n' +
      '- **New** <img src=x onerror="x()"> & `code`. ([#1](https://example.org/1), [#2](https://example.org/2))\n',
  );
  assert.deepEqual(example, {
    version: '0.1.2',
    time: '2026-12-25T18:00Z',
    title: 'A & B',
    groups: [
      {
        kind: 'added',
        name: 'Added',
        entries: ['**New** <img src=x onerror="x()"> & `code`.'],
      },
    ],
  });
  assert.equal(
    entryHtml(example!.groups[0]!.entries[0]!),
    '<b>New</b> &lt;img src=x onerror=&quot;x()&quot;&gt; &amp; code.',
  );
  assert.equal(entryHtml('See [this](javascript:x) <b>'), 'See this &lt;b&gt;');

  assert.ok(newer('0.1.10', '0.1.9') && newer('0.2.0', '0.1.99'));
  assert.ok(!newer('0.1.9', '0.1.10') && !newer('0.1.9', '0.1.9'));
}

/* ---------- Reminder of the texts for the website ---------- */
{
  for (const file of [CHANGELOG, TEXTS])
    assert.ok(existsSync(new URL('../' + file, import.meta.url)), `${file} has moved`);

  const version = (n: number, added: string[], fixed: string[] = []) =>
    `## [0.1.${n}] - 2026-12-24 09:3${n} UTC - V${n}\n\n` +
    (added.length ? `### Added\n\n${added.map((x) => `- ${x}\n`).join('')}\n` : '') +
    (fixed.length ? `### Fixed\n\n${fixed.map((x) => `- ${x}\n`).join('')}\n` : '');
  const before = version(1, ['A dragon', 'A troll']);
  const added = version(2, ['A mermaid']) + before;
  const check = (after: string, description = '', textsChanged = false) =>
    problem({ before, after, textsChanged, description });

  /* Nothing new: no change, only a fix, better words for an old entry, or one entry less */
  assert.equal(check(before), null);
  assert.equal(check(version(2, [], ['A bug']) + before), null);
  assert.equal(check(version(1, ['A dragon that burns forms', 'A troll'])), null);
  assert.equal(check(version(1, ['A dragon'])), null);

  /* Something new, in a new version or in an old one */
  assert.deepEqual(newEntries(before, added), ['0.1.2: A mermaid']);
  assert.deepEqual(newEntries(before, version(1, ['A dragon', 'A troll', 'A witch'])), [
    '0.1.1: A witch',
  ]);
  /* Counted for each version, so one entry less elsewhere does not make up for it */
  assert.deepEqual(newEntries(before, version(2, ['A mermaid']) + version(1, ['A dragon'])), [
    '0.1.2: A mermaid',
  ]);

  /* Fine if the texts have changed, too, or if the description says why not */
  const line = (reason: string) => LINE.replace('<reason>', reason);
  assert.equal(check(added, '', true), null);
  assert.equal(
    check(added, `Adds a mermaid.\r\n\r\n${line('the number comes from the code')}\r\n`),
    null,
  );

  /* Otherwise the message says what is new, where the texts are and which line to copy */
  const message = check(added, 'Adds a mermaid.');
  assert.ok(message);
  for (const part of ['0.1.2: A mermaid', TEXTS]) assert.ok(message.includes(part), part);
  assert.ok(message.split('\n').includes(LINE));

  /* Not a real reason, not a line of its own, or not visible */
  for (const description of [
    '',
    LINE,
    line('<Grund>'),
    line(''),
    line('...'),
    line('TODO'),
    `${line('')}\nthe number comes from the code`,
    `I wrote "${line('the number comes from the code')}"`,
    `<!-- ${line('the number comes from the code')} -->`,
    `<!--\n${line('the number comes from the code')}\n-->`,
  ]) {
    assert.ok(!saysNotAffected(description), description);
    assert.ok(check(added, description), description);
  }
}

/* ---------- Shifts ---------- */
const lineHits = R.REQUESTS.map((r) => r.versions.map((lines) => lines.map(() => 0)));
/* For each request, how often two of its versions lead to different stamps */
const differences = R.REQUESTS.map((r) => r.versions.map(() => r.versions.map(() => 0)));
/* For each request the stories told, by whoever tells them */
const storyHits = R.REQUESTS.map(() => ({ own: new Set<string>(), general: new Set<string>() }));
/* What those with requests of their own ask for */
const ownRequests = { own: 0, general: 0 };
const tellHits: Record<string, number> = {};
const faultHits = Object.fromEntries(
  levels.map((k) => [
    k,
    Object.fromEntries(R.LEVELS[k].faults.map((id) => [id, new Set<number>()])),
  ]),
) as Record<R.LevelId, Partial<Record<R.FaultId, Set<number>>>>;
const dayHits = new Set();
/* For each motto the shifts with it, and the cases in which it changes the result */
const mottoHits: Partial<Record<R.MottoId, { shifts: number; changed: number }>> = {};
const moonHits = new Set();
const floatHits = new Set();
let returns = 0;
/* For each circular the shifts it comes in, and the cases whose result it changes */
const circularHits = R.CIRCULARS.map(() => ({ shifts: 0, cases: 0 }));
const results = { stamp: [0, 0, 0], fee: [0, 0, 0, 0], paper: [0, 0, 0] };
for (let n = 0; n < SHIFTS; n++) {
  const players = PLAYERS[n % PLAYERS.length]!;
  /* Changes more slowly than the other two, so that every combination comes up */
  const level = levels[Math.floor(n / 6) % levels.length]!;
  const { cases: count, faults: expected, motto: withMotto } = R.LEVELS[level];
  const code = newCode(languages[n % languages.length]!, players, level);
  const shift = makeShift(code);
  if (n < 100) assert.deepEqual(makeShift(code), shift, 'both devices get the same shift');
  assert.equal(new Set(shift.files.map((f) => f.name)).size, count * 3);
  const regulars = shift.cases.filter((c) => c.firstVisit !== undefined);
  assert.ok(regulars.length <= 1);
  returns += regulars.length;
  assert.equal(new Set(shift.cases.map((c) => c.species)).size, count - regulars.length);
  assert.equal(shift.cases.length, count);
  assert.equal(new Set(shift.quirks.digits).size, 10);
  assert.equal(new Set(shift.cases.map((c) => c.day)).size, 1);
  dayHits.add(shift.cases[0]!.day);
  assert.equal(String(shift.motto) in R.MOTTOS, withMotto);
  if (shift.motto) {
    const hits = (mottoHits[shift.motto] ??= { shifts: 0, changed: 0 });
    const without = { ...shift, motto: undefined };
    hits.shifts++;
    for (let i = 0; i < count; i++)
      if (JSON.stringify(solve(shift, i)) !== JSON.stringify(solve(without, i))) hits.changed++;
  }
  moonHits.add(shift.moon);
  if (withMotto) assert.equal(shift.moon === 'full', shift.motto === 'fullMoon', code);
  floatHits.add(shift.quirks.float);
  /* Every kind of water belongs to one float, and each treat is right in at least one phase of the moon */
  assert.equal(new Set(R.FLOATS.map((k) => shift.quirks.waters[k])).size, R.WATERS);
  assert.equal(new Set(R.MOONS.map((k) => shift.quirks.treats[k])).size, R.TREATS);
  assert.equal(shift.circulars[0]!.from, players === 4 ? 0 : 1);
  const [first, second] = shift.circulars.map((x) => R.CIRCULARS[x.id]!.changes);
  assert.notEqual(first, 'previous', `${code}: there is no circular to cancel`);
  assert.notEqual(first, second, `${code}: both circulars change the same`);
  shift.circulars.forEach(({ id }, at) => {
    const without = { ...shift, circulars: shift.circulars.filter((_, i) => i !== at) };
    circularHits[id]!.shifts++;
    shift.cases.forEach((_, i) => {
      if (JSON.stringify(solve(without, i)) !== JSON.stringify(solve(shift, i)))
        circularHits[id]!.cases++;
    });
  });
  assert.deepEqual(
    Object.keys(shift.faults).map(Number),
    expected.length ? shift.cases.map((_, i) => i).slice(1) : [],
  );
  const faults = Object.values(shift.faults).map((x) => x!.id);
  for (const id of new Set(faults)) {
    const often = (list: readonly R.FaultId[]) => list.filter((x) => x === id).length;
    assert.ok(often(faults) <= often(expected), `${code}: too often ${id}`);
  }
  const intern = faults.indexOf('intern');
  shift.cases.forEach((_, i) =>
    assert.equal(internWasHere(shift, i), intern >= 0 && i > intern, `${code}: intern`),
  );
  faults.forEach((id, i) => faultHits[level][id]!.add(i));
  shift.cases.forEach((c, i) => {
    const file = shift.files.find((f) => f.name === c.name)!;
    const { id, only } = R.REQUESTS[c.request]!;
    assert.ok(!only || only === c.species, `${code}: ${c.species} makes the request ${id}`);
    if (R.REQUESTS.some((r) => r.only === c.species)) ownRequests[only ? 'own' : 'general']++;
    const texts = LANGUAGES[languages[n % languages.length]!];
    const comesBack = c.firstVisit !== undefined;
    assert.deepEqual([file.warnings + Number(comesBack), file.banned], [c.warnings, c.banned]);
    assert.equal(c.eyes, file.eyes);
    const alike = texts.names.find((names) => names.includes(c.name))!;
    const eyes = shift.files.filter((f) => alike.includes(f.name)).map((f) => f.eyes);
    assert.deepEqual(eyes.sort(), [...R.EYES].sort(), `${code}: eyes`);
    if (c.firstVisit !== undefined) {
      const before = shift.cases[c.firstVisit]!;
      assert.ok(i - c.firstVisit >= R.RETURN_AFTER);
      assert.equal(solve(shift, c.firstVisit).stamp, R.REJECTED, `${code}: was not rejected`);
      for (const k of ['name', 'species', 'request', 'age', 'hat', 'signature', 'banned'] as const)
        assert.equal(c[k], before[k], `${code}: ${k} has changed`);
      assert.notEqual(
        storyFor(texts, id, c, c.species),
        storyFor(texts, id, before, c.species),
        `${code}: the same story again`,
      );
      const cases = shift.cases.map((x) => (x === c ? { ...c, warnings: file.warnings } : x));
      assert.notDeepEqual(
        solve({ ...shift, cases }, i),
        solve(shift, i),
        `${code}: the new warning is harmless`,
      );
    }
    const version = shift.versions[c.request]!;
    lineHits[c.request]![version]![linesOf(shift, c.request).findIndex(([fits]) => fits(c))]!++;
    const stamps = R.REQUESTS[c.request]!.versions.map(
      (lines) => lines.find(([fits]) => fits(c))![1],
    );
    stamps.forEach((a, x) =>
      stamps.forEach((b, y) => (differences[c.request]![x]![y]! += a === b ? 0 : 1)),
    );
    const story = storyFor(texts, id, c, c.species);
    const own = (texts.ownStories[c.species] as Partial<Record<R.RequestId, string>>)[id];
    if (story === own) storyHits[c.request]!.own.add(story);
    else {
      assert.ok(texts.requests[id].stories.includes(story), `${id}: no story`);
      storyHits[c.request]!.general.add(story);
    }
    const result = solve(shift, i);
    for (const k of Object.keys(results) as (keyof R.Result)[]) results[k][result[k]]!++;

    const { burnt, honesty, heads, disguise } = shift.quirks;
    if (c.species === 'dragon') {
      assert.ok(burnt.length >= 3, `${code}: too few holes in ${c.name}`);
      assert.deepEqual(matchingFiles(shift.files, c.name, burnt), [file]);
    }
    if (c.species === 'troll') {
      const [honest, liar] = [...heads].sort(
        (a, b) => honesty.indexOf(a.mark) - honesty.indexOf(b.mark),
      ) as [TrollHead, TrollHead];
      assert.deepEqual([honest.age, honest.signature], [c.age, c.signature]);
      assert.notEqual(liar.mark, honest.mark);
      assert.notEqual(liar.age >= 100, c.age >= 100);
      assert.notEqual(liar.signature, c.signature);
    }
    if (c.species === 'shapeshifter') {
      assert.notEqual(
        solve(fallFor(shift), i).fee,
        result.fee,
        `${code}: the disguise is harmless`,
      );
      const tell = `${disguise.as} ${disguise.tell}`;
      tellHits[tell] = (tellHits[tell] ?? 0) + 1;
    }
  });
}
R.REQUESTS.forEach((r, i) => {
  assert.ok(r.versions.length >= 2, `${r.id}: needs several versions`);
  r.versions.forEach((lines, x) => {
    const hits = lineHits[i]![x]!;
    assert.ok(hits.every(Boolean), `${r.id}, version ${x}: a line never applies: ${hits}`);
    /* Otherwise the last condition would make no difference */
    assert.notEqual(lines.at(-2)![1], lines.at(-1)![1], `${r.id}, version ${x}: a needless line`);
    /* Whoever remembers the rules from another shift has to be wrong often enough */
    const cases = lineHits[i]!.flat().reduce((a, b) => a + b);
    for (let y = 0; y < x; y++)
      assert.ok(
        differences[i]![x]![y]! > cases * 0.3,
        `${r.id}: versions ${y} and ${x} are too similar: ${differences[i]![x]![y]} of ${cases}`,
      );
  });
  const { own, general } = storyHits[i]!;
  const expected = r.only
    ? 0
    : languages.flatMap((k) => Object.values(LANGUAGES[k].ownStories)).length;
  assert.equal(own.size, expected, `${r.id}: a story of a species never appears`);
  assert.equal(general.size, 3 * languages.length, `${r.id}: a story never appears`);
});
for (const [level, faults] of Object.entries(faultHits) as [
  R.LevelId,
  Record<string, Set<number>>,
][])
  for (const [id, places] of Object.entries(faults))
    assert.equal(
      places.size,
      R.LEVELS[level].cases - 1,
      `${level}, ${id}: never comes in some cases`,
    );
R.CIRCULARS.forEach(({ id }, i) => {
  assert.ok(circularHits[i]!.shifts, `circular ${id} never comes`);
  assert.ok(circularHits[i]!.cases, `circular ${id} never changes anything`);
});
const ownShare = ownRequests.own / (ownRequests.own + ownRequests.general);
assert.ok(ownShare > 0.4 && ownShare < 0.6, `requests of their own: ${ownShare}`);
assert.equal(dayHits.size, R.DAYS.length);
assert.deepEqual(Object.keys(mottoHits).sort(), Object.keys(R.MOTTOS).sort());
for (const [id, { shifts, changed }] of Object.entries(mottoHits))
  assert.ok(changed > shifts / 2, `${id}: hardly ever matters, ${changed} times in ${shifts}`);
assert.equal(moonHits.size, R.MOONS.length);
assert.equal(floatHits.size, R.FLOATS.length);
/* A little more than half of them do, except on an open day, when hardly anybody is rejected */
assert.ok(
  returns > SHIFTS * 0.45,
  `only ${returns} of ${SHIFTS} shifts have somebody who comes back`,
);
assert.equal(Object.keys(tellHits).length, Object.values(R.DISGUISES).flat().length);
/* Green and rosy skin look much the same to people who cannot tell red from green, so every wrong detail
   of the witch has to change more than colours */
const withoutColours = (tell: R.Tell | '') =>
  scene('witch', 'none', 'plant', '', { tell }).replace(/#[0-9a-f]{3,6}/g, '');
for (const tell of R.DISGUISES.witch)
  assert.notEqual(withoutColours(tell), withoutColours(''), `${tell}: only differs in colour`);
for (const [k, counts] of Object.entries(results))
  assert.ok(
    counts.every((x) => x > SHIFTS * 5 * 0.05),
    `${k}: too rare: ${counts}`,
  );

/* Everybody's eyes can be seen in every colour, also what is left of the vampire */
for (const species of R.SPECIES)
  for (const mode of ['', 'ashes'] as const) {
    const drawn = R.EYES.map((eyes) => scene(species, 'none', 'plant', '', { eyes, mode }));
    assert.equal(new Set(drawn).size, R.EYES.length, `${species}: eyes`);
    assert.doesNotMatch(scene(species, 'none', 'plant', '', { mode }), /class="eye"/);
  }

/* Everybody looks different in each mood, but nothing that the rules or the archive need changes with it */
{
  const withMood = (species: R.Species, mood: Mood, details: SceneOptions = {}) =>
    scene(species, 'topHat', 'plant', '', { ...details, mood });
  const colouredEyes = /<circle class="eye"[^>]*>/g;
  for (const species of R.SPECIES) {
    assert.equal(new Set(MOODS.map((mood) => withMood(species, mood))).size, MOODS.length, species);
    const eyes = MOODS.map((mood) =>
      withMood(species, mood, { eyes: 'red' }).match(colouredEyes)?.join(),
    );
    assert.equal(new Set(eyes).size, 1, `${species}: coloured eyes`);
    /* Blinking would hide their colour */
    assert.doesNotMatch(withMood(species, 'calm', { eyes: 'red' }), /eyes-closed/);
  }
  for (const [as, tells] of Object.entries(R.DISGUISES) as [R.Disguise, readonly R.Tell[]][])
    for (const mood of MOODS)
      for (const tell of tells)
        assert.notEqual(
          withMood(as, mood, { tell }),
          withMood(as, mood),
          `${as}: ${tell}, ${mood}`,
        );
}

/* The levers of the tube post may be pulled two seconds apart, also when the numbers start again */
{
  const together = (a: number, b: number) =>
    R.pulledTogether(R.pressureAt(a * 1000), R.pressureAt(b * 1000));
  for (const start of [1_800_000_000, 1_799_999_999, 1_800_000_050])
    for (const [apart, expected] of [
      [0, true],
      [2, true],
      [3, false],
      [50, false],
      [98, true],
    ] as const) {
      assert.equal(together(start, start + apart), expected, `${apart} seconds apart`);
      assert.equal(together(start + apart, start), expected, `${apart} seconds apart`);
    }
}

/* A species without stories of its own tells one of the general ones */
{
  const { requests } = LANGUAGES.en;
  const texts = { requests, ownStories: {} };
  for (const story of [0, 1, 2])
    assert.equal(
      storyFor(texts, 'shadowLoss', { story, number: 100 }, 'robot'),
      requests.shadowLoss.stories[story],
    );
}

/* ---------- Circulars: what exactly the trickier ones do ---------- */
{
  const base = makeShift(newCode('en', 2, 'internship'));
  const applicant: Applicant = {
    ...base.cases[0]!,
    species: 'dwarf',
    request: R.REQUESTS.findIndex((r) => r.id === 'treasureDig'),
    hat: 'hardHat',
    item: 'chicken',
    age: 34,
    signature: 'blue',
    warnings: 2,
  };
  /* The expected stamps belong to the first version of the rules */
  const versions = R.REQUESTS.map(() => 0);
  const fees = { ...base.fees, dwarf: 1, alien: 1 };
  const papers = { ...base.papers, chicken: R.BLUE };
  const answer = (ids: R.CircularId[], changes: Partial<Applicant> = {}) => {
    const circulars = ids.map((id) => ({
      id: R.CIRCULARS.findIndex((x) => x.id === id),
      from: 0,
    }));
    const cases = [{ ...applicant, ...changes }];
    return Object.values(solve({ ...base, cases, versions, fees, papers, circulars }, 0));
  };
  const alien = { species: 'alien', warnings: 0 } as const;
  assert.deepEqual(answer([]), [R.APPROVED, 2, R.BLUE]);
  assert.deepEqual(answer(['joke']), answer([]));
  assert.deepEqual(answer(['stampsSwapped', 'joke']), answer([]));
  assert.deepEqual(answer(['hatsOff', 'joke'], alien), answer([], alien));
  assert.deepEqual(answer(['warningsExpired']), [R.APPROVED, 1, R.BLUE]);
  assert.deepEqual(answer([], alien), [R.APPROVED, 1, R.BLUE]);
  assert.deepEqual(answer(['hatsOff'], alien), [R.ROOM_404, 1, R.BLUE]);
  /* From top to bottom: a later circular sees what the earlier one has changed */
  assert.deepEqual(answer(['stampsSwapped', 'rejectionFee']), [R.REJECTED, 3, R.BLUE]);
  assert.deepEqual(answer(['rejectionFee', 'stampsSwapped']), [R.REJECTED, 2, R.BLUE]);
  assert.deepEqual(answer(['secondSignature', 'approvedYellow']), [R.ROOM_404, 2, R.BLUE]);
  assert.deepEqual(answer(['approvedYellow', 'secondSignature']), [R.ROOM_404, 2, R.YELLOW]);
}

/* ---------- Robot: three questions are enough for every version of every request ---------- */
/* Whatever is not covered by three answers must not change the result */
{
  const base = makeShift(newCode('en'));
  base.circulars = [];
  /* Circulars do not ask for more, so the check below works without them */
  const { age, signature, number, ...known } = base.cases[0]!;
  const secret = Object.fromEntries(
    Object.keys({ age, signature, number }).map((k) => [
      k,
      {
        get() {
          assert.fail(`a circular depends on ${k}`);
        },
      },
    ]),
  );
  for (const circular of R.CIRCULARS)
    if (circular.changes !== 'case' && circular.changes !== 'previous')
      for (const stamp of [R.APPROVED, R.REJECTED, R.ROOM_404])
        circular.apply(
          { stamp, fee: 0, paper: R.PINK },
          Object.defineProperties({ ...known } as Applicant, secret),
        );
  const pickThree = R.QUESTIONS.flatMap((a, i) =>
    R.QUESTIONS.slice(i + 1).flatMap((b, j) => R.QUESTIONS.slice(i + j + 2).map((c) => [a, b, c])),
  );
  const all = R.REQUESTS.flatMap((r, request) =>
    r.versions.map((_, version) => [request, version] as const),
  );
  for (const motto of [undefined, ...(Object.keys(R.MOTTOS) as R.MottoId[])])
    for (const [request, version] of all) {
      const versions = base.versions.with(request, version);
      for (const hat of R.HATS)
        for (const item of R.ITEMS)
          for (const warnings of [0, 1, 2])
            for (const banned of [false, true])
              for (const day of R.DAYS) {
                const forms = [34, 212].flatMap((age) =>
                  R.SIGNATURES.flatMap((signature) =>
                    [100, 101, 102, 105].map((number) => ({ age, signature, number })),
                  ),
                );
                const enough = pickThree.some((questions) => {
                  const seen = new Map();
                  return forms.every((form) => {
                    const c: R.Facts = {
                      species: 'robot',
                      request,
                      hat,
                      item,
                      warnings,
                      banned,
                      day,
                      ...form,
                    };
                    const key = questions.map((q) => q.answer(c)).join();
                    const result = JSON.stringify(
                      solve({ ...base, versions, motto, cases: [c] }, 0),
                    );
                    if (!seen.has(key)) seen.set(key, result);
                    return seen.get(key) === result;
                  });
                });
                assert.ok(
                  enough,
                  `${motto}, ${R.REQUESTS[request]!.id}, version ${version}, ${hat}, ${item}, ${day}: needs more questions`,
                );
              }
    }
}

/* ---------- Certificate ---------- */
{
  const MISTAKES: Record<Mistake['kind'], Mistake> = {
    answer: { kind: 'answer', answer: { fee: 1 } },
    grips: { kind: 'grips' },
    ashes: { kind: 'ashes' },
    tube: { kind: 'tube' },
    boss: { kind: 'boss' },
    seal: { kind: 'seal', seal: 1 },
    recall: { kind: 'recall' },
    late: { kind: 'late', desks: 2 },
    stool: { kind: 'stool', stool: '1' },
    water: { kind: 'water', water: '1' },
    treat: { kind: 'treat', treat: '1' },
  };
  const ended = (
    how: 'done' | 'time' | 'complaints',
    place: number,
    kinds: Mistake['kind'][] = [],
    complaints = 0,
  ) => ({
    code: 'ABDEFH',
    case: place,
    complaints,
    records: [null, { startedAt: 0, mistakes: kinds.map((kind) => MISTAKES[kind]) }],
    end: { how, seconds: 1 },
  });

  /* Every mistake costs a grade, but whoever finishes always passes */
  const grades = [0, 1, 2, 3, 4, 9].map((n) =>
    gradeOf(ended('done', 4, Array<'grips'>(n).fill('grips')), 5),
  );
  assert.deepEqual(grades, [0, 1, 2, 3, 3, 3]);
  /* Otherwise it depends on whether at least half of the cases are done */
  assert.deepEqual(
    [0, 2, 3, 4].map((place) => gradeOf(ended('time', place), 5)),
    [5, 5, 4, 4],
  );
  assert.equal(gradeOf(ended('complaints', 3), 6), 4);
  /* Without records only the complaints are known */
  assert.equal(gradeOf(ended('done', 4, [], 2), 5), 2);
  assert.equal(remarkOf(ended('done', 4, [], 2)), 'answer');

  /* The remark is about the worst mistake, whatever the order they were made in */
  assert.equal(remarkOf(ended('done', 4)), 'none');
  assert.equal(remarkOf(ended('done', 4, ['answer', 'stool', 'ashes', 'grips'])), 'ashes');
  for (const kind of Object.keys(MISTAKES) as Mistake['kind'][])
    assert.equal(remarkOf(ended('done', 4, [kind])), kind);

  /* The same code always gives the same title, and all titles come up */
  const code = newCode('de');
  assert.equal(titleOf(code), titleOf(code));
  const titles = new Set(Array.from({ length: 500 }, () => titleOf(newCode('de'))));
  assert.equal(titles.size, TITLES);
  for (const k of languages) {
    const t = LANGUAGES[k].certificate;
    assert.equal(t.grades.length, GRADES);
    for (const grade of t.grades) assert.equal(grade.titles.length, TITLES);
    assert.deepEqual(Object.keys(t.remarks).sort(), [...REMARKS].sort());
  }
}

/* ---------- Faults of a single desk, while the devices are connected ---------- */
{
  let n = 0;
  const samples: unknown[] = [];
  for (const players of PLAYERS) {
    const desks = desksFor(players);
    const seen = new Set<StationFault>();
    for (const level of levels)
      for (let i = 0; i < 300; i++) {
        const code = newCode('de', players, level, () => (n++ * 0.618034) % 1);
        const shift = makeShift(code);
        const stations = stationFaults(code, shift);
        if (i < 20) samples.push(stations);
        const places = Object.entries(stations.at) as [string, StationFault][];
        if (level === 'internship') assert.equal(places.length, 0);
        else assert.ok(places.length >= 2, `${code}: too few faults of single desks`);
        assert.equal(new Set(places.map(([, id]) => id)).size, places.length);
        for (const [place, id] of places) {
          seen.add(id);
          const other = shift.faults[Number(place)]!.id;
          assert.ok(other !== 'powerCut' && other !== 'boss', `${code}: ${id} during ${other}`);
          if (id === 'jammedDrawer') assert.notEqual(other, 'intern');
          const c = shift.cases[Number(place)]!;
          if (id === 'tornFees') {
            assert.ok(stations.torn.includes(c.species));
            if (c.species === 'shapeshifter')
              assert.ok(stations.torn.includes(shift.quirks.disguise.as));
          }
        }
        assert.equal(new Set(stations.torn).size, TORN_ROWS);
        assert.deepEqual(
          stations.scrap,
          stations.torn.map((k) => shift.fees[k]),
        );
        /* Every key opens something, and two locks never say the same */
        assert.equal(new Set(PLATES.map((x) => stations.keys[x])).size, KEYS);
        assert.notEqual(stations.plates.jammedDrawer, stations.plates.jammedLocker);
      }
    assert.deepEqual(
      [...seen].sort(),
      (Object.keys(STATION_FAULTS) as StationFault[])
        .filter((id) => id !== 'jammedLocker' || players === 4)
        .sort(),
    );
    for (const id of seen) {
      const { hit, helper } = whoIsHit(id, players);
      assert.notEqual(hit, helper);
      assert.ok(DESKS[players][hit]!.includes(STATION_FAULTS[id].tab));
    }

    /* Nobody is left alone with it: only while everyone is connected */
    const room: RoomView = {
      status: 'open',
      phase: 'running',
      left: null,
      leftAt: 0,
      event: 'tornFees',
      others: desks.length,
      busy: 0,
      looksBusy: false,
      host: true,
      desks: desks.map(([desk]) => desk),
    };
    assert.equal(stationFault(room, players), 'tornFees');
    const without: Partial<RoomView>[] = [
      { others: desks.length - 1 },
      { host: false },
      { status: 'lost' },
      { phase: 'over' },
      { event: 'powerCut' },
      { event: 'boss' },
      { event: null },
    ];
    for (const change of without)
      assert.equal(stationFault({ ...room, ...change }, players), undefined);
    assert.equal(stationFault(null, players), undefined);
  }
  for (const k of languages) {
    const t = LANGUAGES[k].stations;
    assert.equal(t.keys.length, KEYS);
    assert.equal(t.marks.length, TORN_ROWS);
    for (const id of Object.keys(STATION_FAULTS) as StationFault[])
      if (isJam(id)) assert.ok(t[id].lock);
  }
  const fingerprint = createHash('sha256').update(JSON.stringify(samples)).digest('hex');
  assert.equal(
    fingerprint.slice(0, 12),
    'ef28493c304c',
    'The faults of single desks are now different for the same code. If that is intended, raise SHIFT_VERSION in src/shift.ts by one and put the new fingerprints in tests/check.ts.',
  );
}

/* ---------- Forms that need a seal from another desk, while the devices are connected ---------- */
{
  let n = 0;
  let both = 0;
  let all = 0;
  const samples: unknown[] = [];
  for (const players of PLAYERS)
    for (const level of levels) {
      const desks = new Set<string>();
      for (let i = 0; i < 300; i++) {
        const code = newCode('de', players, level, () => (n++ * 0.618034) % 1);
        const shift = makeShift(code);
        const stations = stationFaults(code, shift);
        const { forms, offices, seals } = planPost(code, shift, stations);
        if (i < 20) samples.push({ forms, offices, seals });
        all++;
        if (forms.length === SEALED_FORMS) both++;
        assert.ok(forms.length >= 1 && forms.length <= SEALED_FORMS, `${code}: no form`);
        assert.equal(new Set(forms.map((form) => form.case)).size, forms.length);
        for (const form of forms) {
          desks.add(form.desk);
          const fault = shift.faults[form.case]?.id;
          assert.ok(fault !== 'blockedTube' && fault !== 'boss', `${code}: form during ${fault}`);
          if (level === 'internship') assert.notEqual(form.case, 0);
          /* The desk always has the seal that is needed */
          assert.ok(seals.includes(offices[form.office]!));
        }
        /* With more than two players, nobody gets both */
        if (players > 2 && forms.length === 2) assert.notEqual(forms[0]!.desk, forms[1]!.desk);
        assert.equal(new Set(offices).size, OFFICES);
        assert.equal(new Set(seals).size, SEALS_AT_DESK);
      }
      assert.equal(desks.size, desksFor(players).length);
    }
  assert.ok(both / all > 0.95, `only ${both} of ${all} shifts have ${SEALED_FORMS} forms`);
  /* Every seal is described differently */
  for (const k of languages) {
    const t = LANGUAGES[k].post;
    assert.equal(new Set(t.offices).size, OFFICES);
    const names = Array.from({ length: SEALS }, (_, seal) => {
      const { animal, left, crown } = sealParts(seal);
      return t.seal(t.animals[animal]!, left, crown);
    });
    assert.equal(new Set(names).size, SEALS);
  }
  const fingerprint = createHash('sha256').update(JSON.stringify(samples)).digest('hex');
  assert.equal(
    fingerprint.slice(0, 12),
    '0f14553e8136',
    'The forms of the tube post are now different for the same code. If that is intended, raise SHIFT_VERSION in src/shift.ts by one and put the new fingerprints in tests/check.ts.',
  );
}

console.log(
  `OK: ${SHIFTS} shifts, ${R.REQUESTS.length} requests, languages: ${languages.join(', ')}`,
);
