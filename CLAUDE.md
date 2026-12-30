# Ministry of Everything

A cooperative party game for the browser, in TypeScript without a framework and built with Vite. `README.md` explains the game, all commands and what is in which file. Keep it up to date when any of that changes.

## Branches

Always a prefix and a descriptive English name in kebab-case: `<prefix>/<what-it-does>`

- `feature/` for something new, e.g. `feature/french-translation`
- `fix/` for a bug, e.g. `fix/stamp-text-cut-off`
- `refactor/` for restructuring without a visible change
- `docs/` for documentation only
- `chore/` for dependencies, build and CI

Never commit directly to `main`: every push there is published once the checks pass.

## Language

- Names of files, classes, functions and variables are English. So are comments, commit messages and documentation.
- Texts that players see belong in `src/lang/`, never in the code, and always in every language. The only exception are the entries of the changelog.
- `CHANGELOG.de.md` is the only Markdown file in German, because the game shows it to players.

## Structure

- `src/` is the root for Vite. `src/index.html` is the game, `src/how-to-play/index.html` explains it. Their folders become the public addresses `/` and `/how-to-play/`, so do not move them within `src`.
- `public/` is copied into the build unchanged, `dist/` is generated.
- All paths in the build must stay relative, because the old address on GitHub Pages is in a subfolder.
- No scripts within a page, the server blocks them (`deploy/setup.sh`).
- All devices compute the same shift from the code. Changing the order of random numbers in `src/shift.ts` changes every shift. Then `SHIFT_VERSION` there has to be raised by one, `npm test` says when.

## Version and changelog

The game shows `CHANGELOG.md` and `CHANGELOG.de.md` under "What's new?".

- Every pull request with visible changes to the interface or the mechanics adds the next patch version at the top of both files (`0.1.14` → `0.1.15`). All others get no entry and no version, for example refactoring, tests, CI, dependencies and documentation.
- There is a new minor version only if Enrico asks for it.
- With several open pull requests, the one merged first keeps its number. The others renumber: fetch `main`, leave its entries unchanged and put the own one above them with the next number and a new time.
- The heading is `## [0.1.15] - 2026-12-28 14:05 UTC - Short title`, with the time of writing (`date -u '+%F %H:%M'`). Below it, only as needed and in this order: `### Added`, `### Changed`, `### Fixed`, in German `### Neu`, `### Geändert`, `### Behoben`. Whatever was removed belongs to "Changed".
- Both files have the same versions, times and groups, and the same number of entries in each group. `npm test` checks this.
- Write briefly and for players, with the words of the game and without names of files or functions. Do not give away what players should find out themselves. In the English file, each entry ends with the link to the pull request, which the game leaves out.
- Big new things get `<!-- highlight -->` directly below the heading, only in `CHANGELOG.md`: new content or ways to play, but no fixes, balancing, small conveniences or anything about the intro. softcapgames.com shows the newest three with their title and first entry, so that entry has to make sense on its own.
- The version is only in the changelogs. It has nothing to do with `SHIFT_VERSION` or the version on the start screen.

## Page on softcapgames.com

The website shows a page about the game. Everything on it comes from here: `scripts/website-texts.ts` has the texts, `scripts/website.ts` takes the pictures. CI publishes both with the game, and the website fetches them every night.

If a change makes these texts wrong or adds something players should know before they start, change them in the same pull request, in both languages. Take numbers from the code instead of writing them down.

A check on every pull request reminds of this (`scripts/website-texts-check.ts`). It fails if there is a new entry under `### Added` but `scripts/website-texts.ts` is unchanged. Then read the texts in that file first, in both languages. If they are no longer right or something is missing, change them. Only if they still fit, put this on a line of its own in the description of the pull request, with the real reason in at least two words:

```
Website texts: not affected, because <reason>
```

## TypeScript

- Imports end in `.ts`, because Node runs the tests directly from the source. Therefore only syntax that can be stripped: no `enum`, no `namespace`.
- No `any` and no `@ts-ignore`. `as` and `!` only where the type is certain.
- Whatever is read from storage is `unknown` until it has been checked.
- `public/softcap-splash.js` stays JavaScript, it is a copy. So does `public/settings.js`, because it has to run before anything is drawn.

## Before every commit

```bash
npm run format
npm run typecheck
npm test
npm run test:browser
```
