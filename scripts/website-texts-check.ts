/* Reminds everyone to read the texts for softcapgames.com when a pull request adds something new to the game.
   It cannot tell whether the texts are right, only that nobody has thought of them.
   .github/workflows/website-texts.yml runs it on the merge commit of every pull request and passes the description
   in PR_BODY. For an earlier merge: node scripts/website-texts-check.ts <commit> */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseChangelog } from '../src/changelog.ts';

/* Has the same number of entries as the German one, npm test checks that */
export const CHANGELOG = 'CHANGELOG.md';
export const TEXTS = 'scripts/website-texts.ts';
export const LINE = 'Website texts: not affected, because <reason>';

const addedIn = (changelog: string) =>
  new Map(
    parseChangelog(changelog).map(({ version, groups }) => [
      version,
      groups.filter(({ kind }) => kind === 'added').flatMap(({ entries }) => entries),
    ]),
  );

/* The entries under "Added" in every version that now has more of them. Only the number counts, so better words for an
   old entry are not new. If a version has both, the reworded entry is listed as well. */
export function newEntries(before: string, after: string) {
  const old = addedIn(before);
  return [...addedIn(after)].flatMap(([version, entries]) => {
    const known = old.get(version) ?? [];
    if (entries.length <= known.length) return [];
    return entries.filter((entry) => !known.includes(entry)).map((entry) => `${version}: ${entry}`);
  });
}

/* Is the line in the description, with a reason of at least two words? That rules out an empty one, "<reason>" and
   "TODO". Comments do not count, because nobody sees them on GitHub. */
export function saysNotAffected(description: string) {
  return description
    .replace(/<!--[\s\S]*?(?:-->|$)/g, '')
    .split(/\r?\n/)
    .some((line) => {
      const [, reason] = line.match(/^\s*Website texts: not affected, because\s(.*)$/i) ?? [];
      return (reason?.match(/\p{L}{2,}/gu) ?? []).length >= 2;
    });
}

interface PullRequest {
  before: string;
  after: string;
  textsChanged: boolean;
  description: string;
}

/* What is missing, or null if all is well */
export function problem({ before, after, textsChanged, description }: PullRequest) {
  const entries = newEntries(before, after);
  if (!entries.length || textsChanged || saysNotAffected(description)) return null;
  return [
    `New under "Added" in ${CHANGELOG}:`,
    ...entries.map((entry) => `- ${entry}`),
    '',
    `The website introduces the game with the texts in ${TEXTS}, and this pull request does not change them.`,
    'Read them first. If they are no longer right or something is missing, change them here, in all languages.',
    'If they still fit, put this line into the description of the pull request, with a real reason:',
    '',
    LINE,
  ].join('\n');
}

function main(commit = 'HEAD') {
  const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' });
  const base = `${commit}^1`;
  const found = problem({
    before: git('show', `${base}:${CHANGELOG}`),
    after: git('show', `${commit}:${CHANGELOG}`),
    textsChanged: git('diff', '--name-only', base, commit, '--', TEXTS) !== '',
    description: process.env.PR_BODY ?? '',
  });
  if (!found) return console.log('OK: nothing to do for the texts of the website');
  process.exitCode = 1;
  /* As an annotation, GitHub shows the message on the page of the run. Escaped, it stays a single command. */
  const escaped = found.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  console.log(process.env.GITHUB_ACTIONS ? `::error title=Website texts::${escaped}` : found);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main(process.argv[2]);
