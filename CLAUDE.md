# Ministry of Everything

A cooperative party game for the browser, in plain JavaScript and built with Vite. `README.md` explains the game, all commands and what is in which file. Keep it up to date when any of that changes.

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
- Texts that players see belong in `src/lang/`, never in the code, and always in every language.

## Structure

- `src/` is the root for Vite. `src/index.html` is the game, `src/how-to-play/index.html` explains it. Their folders become the public addresses `/` and `/how-to-play/`, so do not move them within `src`.
- `public/` is copied into the build unchanged, `dist/` is generated.
- All paths in the build must stay relative, because the game is published in a subfolder.
- All devices compute the same shift from the code. Changing the order of random numbers in `src/shift.js` changes every shift. Then `SHIFT_VERSION` there has to be raised by one, `npm test` says when.

## Before every commit

```bash
npm run format
npm test
npm run test:browser
```
