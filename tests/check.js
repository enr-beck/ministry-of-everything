/* Checks codes, rules and texts without a browser: npm test */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { SIGNS } from '../src/art.js';
import { COLOURS } from '../src/colours.js';
import { DESKS, helperDesk, PLAYERS } from '../src/desks.js';
import { makeExample, RIGHT_FILE, WRONG_FILE } from '../src/how-to-play/example.js';
import { preferredLanguage } from '../src/i18n.js';
import { LANGUAGES } from '../src/lang/index.js';
import * as R from '../src/rules.js';
import { fallFor, makeShift, matchingFiles, newCode, readCode, solve } from '../src/shift.js';

const SHIFTS = 4000;
const languages = Object.keys(LANGUAGES);

/* ---------- Codes ---------- */
for (const language of languages)
  for (const players of PLAYERS)
    for (let i = 0; i < 100; i++) {
      const code = newCode(language, players);
      assert.deepEqual(readCode(code), { language, players });
      /* One wrong letter never leads to another shift */
      for (let at = 0; at < code.length; at++)
        for (const x of 'ABDEFHKLMNPRSTUW')
          if (x !== code[at])
            assert.equal(readCode(code.slice(0, at) + x + code.slice(at + 1)), undefined);
    }
for (const bad of ['', 'ABC', 'AAAAB', 'ABCDEF', 'XYZ1A', 'abdea', '<b>xx'])
  assert.equal(readCode(bad), undefined, bad);

/* ---------- Desks: together they have every tab exactly once, and texts for all of it ---------- */
for (const players of PLAYERS) {
  const desks = Object.entries(DESKS[players]);
  assert.equal(desks.length, players - 1);
  const tabs = desks.flatMap(([, list]) => list.filter((x) => x !== 'steps'));
  assert.deepEqual([...tabs].sort(), DESKS[2].archive.filter((x) => x !== 'steps').sort());
  const helper = DESKS[players][helperDesk(players)];
  for (const tab of ['fax', 'circulars', 'quirks']) assert.ok(helper.includes(tab));
  for (const k of languages) {
    const { archive, desks: names } = LANGUAGES[k];
    for (const [desk, list] of desks) {
      assert.ok(names[desk] && archive.steps.lists[players][desk].length);
      for (const tab of list) assert.ok(archive.tabs[tab], `${k}: tab ${tab}`);
    }
  }
}

assert.equal(preferredLanguage(['fr-FR', 'de-AT', 'en']), 'de');
assert.equal(preferredLanguage(['fr', 'es']), 'en');

/* Changing the order of the random numbers changes every shift. If that is intended, update this. */
{
  const [de] = makeShift('FFFAA').cases;
  const [en] = makeShift('FFFER').cases;
  assert.deepEqual(
    [de.name, de.species, de.request, de.number],
    ['Kunibert Rabe', 'robot', 10, 773],
  );
  assert.deepEqual([en.name, en.species, en.request, en.number], ['Anne Grey', 'robot', 9, 497]);
}

/* ---------- Texts: every language has the same structure ---------- */
const shape = (x) => {
  if (Array.isArray(x)) return x.map(shape);
  if (x && typeof x === 'object')
    return Object.fromEntries(
      Object.keys(x)
        .sort()
        .map((k) => [k, shape(x[k])]),
    );
  return typeof x === 'function' ? `function(${x.length})` : typeof x;
};
for (const k of languages) {
  const t = LANGUAGES[k];
  assert.deepEqual(shape(t), shape(LANGUAGES.de), `structure of ${k}.js`);

  const allNames = t.names.flat();
  assert.equal(new Set(allNames).size, allNames.length, `${k}: names are unique`);
  assert.ok(t.names.length >= R.CASES && t.names.every((g) => g.length === 3));
  assert.equal(new Set(t.passwords).size, t.passwords.length);
  for (const word of t.passwords) assert.match(word, /^[A-Z]+$/, `${k}: password ${word}`);
  assert.equal(t.grips.length, R.GRIPS);
  assert.equal(t.quirks.dwarf.stools.length, R.STOOLS);
  assert.deepEqual(Object.keys(t.colours), COLOURS);
  assert.deepEqual(Object.keys(t.species), R.SPECIES);
  assert.deepEqual(Object.keys(t.quirks.troll.marks), R.TROLL_MARKS);
  assert.deepEqual(Object.keys(t.hats), R.HATS);
  assert.deepEqual(Object.keys(t.items), R.ITEMS);
  assert.deepEqual(Object.keys(t.days), R.DAYS);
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

  const stories = [];
  for (const { id, lines } of R.REQUESTS) {
    assert.equal(t.requests[id].lines.length, lines.length, `${k}: lines of ${id}`);
    assert.equal(t.requests[id].stories.length, 3, `${k}: stories of ${id}`);
    stories.push(...t.requests[id].stories);
  }
  assert.equal(new Set(stories).size, stories.length, `${k}: stories are unique`);
}
assert.equal(SIGNS.length, 10);

/* ---------- Example on the page "How to play": the conversation matches the rules ---------- */
for (const k of languages) {
  const t = LANGUAGES[k];
  const example = makeExample(t);
  const { file, stamp, feeAndPaper, circular, curse } = t.howToPlay.example.steps;
  const says = (step, ...words) => {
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
  says(file, example.files[RIGHT_FILE].name, t.stamps[mistake.stamp], R.FEES[mistake.fee]);
  says(stamp, t.stamps[before.stamp]);
  says(feeAndPaper, example.cases[0].age, R.FEES[before.fee], t.papers[before.paper]);
  says(circular, example.circulars[0].password, t.stamps[after.stamp]);
  says(curse, ...t.quirks.witch.words, R.FEES[after.fee], t.papers[after.paper]);
  const word = t.quirks.witch.words[example.quirks.curse[after.stamp]];
  assert.ok(curse.lines.at(-1)[1].startsWith(word), `${k}: the example uses the wrong stamp`);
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

/* ---------- Shifts ---------- */
const lineHits = R.REQUESTS.map((r) => r.lines.map(() => 0));
const storyHits = R.REQUESTS.map(() => [0, 0, 0]);
const tellHits = {};
const faultHits = Object.fromEntries(R.FAULTS.map((id) => [id, new Set()]));
const dayHits = new Set();
const results = { stamp: [0, 0, 0], fee: [0, 0, 0, 0], paper: [0, 0, 0] };
for (let n = 0; n < SHIFTS; n++) {
  const players = PLAYERS[n % PLAYERS.length];
  const code = newCode(languages[n % languages.length], players);
  const shift = makeShift(code);
  if (n < 100) assert.deepEqual(makeShift(code), shift, 'both devices get the same shift');
  assert.equal(new Set(shift.files.map((f) => f.name)).size, 15);
  assert.equal(new Set(shift.cases.map((c) => c.species)).size, R.CASES);
  assert.equal(new Set(shift.quirks.digits).size, 10);
  assert.equal(new Set(shift.cases.map((c) => c.day)).size, 1);
  dayHits.add(shift.cases[0].day);
  assert.equal(shift.circulars[0].from, players === 4 ? 0 : 1);
  assert.deepEqual(Object.keys(shift.faults), ['1', '2', '3', '4']);
  const faults = Object.values(shift.faults).map((x) => x.id);
  assert.deepEqual([...faults].sort(), [...R.FAULTS].sort());
  faults.forEach((id, i) => faultHits[id].add(i));
  shift.cases.forEach((c, i) => {
    const file = shift.files.find((f) => f.name === c.name);
    assert.deepEqual([file.warnings, file.banned], [c.warnings, c.banned]);
    lineHits[c.request][R.REQUESTS[c.request].lines.findIndex(([fits]) => fits(c))]++;
    storyHits[c.request][c.story]++;
    const result = solve(shift, i);
    for (const k of Object.keys(results)) results[k][result[k]]++;

    const { burnt, honesty, heads, disguise } = shift.quirks;
    if (c.species === 'dragon') {
      assert.ok(burnt.length >= 3, `${code}: too few holes in ${c.name}`);
      assert.deepEqual(matchingFiles(shift.files, c.name, burnt), [file]);
    }
    if (c.species === 'troll') {
      const [honest, liar] = [...heads].sort(
        (a, b) => honesty.indexOf(a.mark) - honesty.indexOf(b.mark),
      );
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
  assert.ok(lineHits[i].every(Boolean), `${r.id}: a line never applies: ${lineHits[i]}`);
  assert.ok(storyHits[i].every(Boolean), `${r.id}: a story never appears`);
});
for (const [id, places] of Object.entries(faultHits))
  assert.equal(places.size, R.CASES - 1, `${id}: never comes in some cases`);
assert.equal(dayHits.size, R.DAYS.length);
assert.equal(Object.keys(tellHits).length, Object.values(R.DISGUISES).flat().length);
for (const [k, counts] of Object.entries(results))
  assert.ok(
    counts.every((x) => x > SHIFTS * R.CASES * 0.05),
    `${k}: too rare: ${counts}`,
  );

/* ---------- Robot: three questions are enough for every request ---------- */
/* Whatever is not covered by three answers must not change the result */
{
  const base = makeShift(newCode('en'));
  base.circulars = [];
  const pickThree = R.QUESTIONS.flatMap((a, i) =>
    R.QUESTIONS.slice(i + 1).flatMap((b, j) => R.QUESTIONS.slice(i + j + 2).map((c) => [a, b, c])),
  );
  for (let request = 0; request < R.REQUESTS.length; request++)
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
                  const c = {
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
                  const result = JSON.stringify(solve({ ...base, cases: [c] }, 0));
                  if (!seen.has(key)) seen.set(key, result);
                  return seen.get(key) === result;
                });
              });
              assert.ok(
                enough,
                `${R.REQUESTS[request].id}, ${hat}, ${item}, ${day}: needs more questions`,
              );
            }
}

console.log(
  `OK: ${SHIFTS} shifts, ${R.REQUESTS.length} requests, languages: ${languages.join(', ')}`,
);
