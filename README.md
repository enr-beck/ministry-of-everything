# Ministry of Everything

[![CI](https://github.com/enr-beck/ministry-of-everything/actions/workflows/ci.yml/badge.svg)](https://github.com/enr-beck/ministry-of-everything/actions/workflows/ci.yml)

A cooperative party game for two people on two devices. Together you are a hopelessly overworked public office. One of you sits at the **counter** and sees who is standing there. The other sits in the **archive** and knows the rules. Neither can stamp anything correctly alone, so you have to talk. A voice chat is enough, you never need to see each other.

This is an early prototype. It is available in English and German and starts in the preferred language of your browser, or in English if there is no translation. The German title is *Amt für Alles*.

![Left: the counter with a witch, a chicken and an incomplete form. Right: the archive with the rules for each request](docs/images/two-screens.webp)

## Playing

**<https://enr-beck.github.io/ministry-of-everything/>**

Open the link on both devices, no account needed.

1. One person takes the counter and reads the four-letter shift code to the other.
2. The other enters the code in the archive.
3. For each applicant, find the right stamp, fee and paper colour. Five cases in ten minutes, and three complaints end the shift.

For a first round, turn off the clock and the quirks on the start screen.

## What is in it

- Twelve requests in six pairs that are easy to mix up, with 36 stories. Applicants never name their request, you have to work it out
- Six kinds of applicant, each with a quirk: the vampire crumbles at sunrise, the ghost's form fades, the robot only answers yes or no, the witch curses the stamps, the dwarf needs a stool, the alien writes in its own digits
- Files with names that sound alike, such as Steven Smith, Stephen Smith and Steven Smyth
- Circulars that change the rules in the middle of the shift
- A fax machine that catches fire
- New fees, files, paper colours and codes in every shift

More ideas for cards and roles, and an example round, are on the [ideas page](https://enr-beck.github.io/ministry-of-everything/ideas/) (in German).

## How it works

The two devices are not connected. Both compute the same shift from the code. That means both need the same version of the page.

The last letter of the code is a check letter. It also says in which language the shift is played, because names and passwords differ. The archive switches to that language when the code is entered.

## Development

You need Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Builds the game and the ideas page into `dist` |
| `npm test` | Checks codes, rules and texts, for example that every rule can apply and all languages are complete |
| `npm run test:browser` | Builds the game and plays it in a browser, on desktop and phone size (once before: `npx playwright install chromium`) |
| `npm run format` | Formats the code |

Every push is checked. On `main`, the checked build is then published.

| File | Content |
|---|---|
| `src/rules.js` | Requests, circulars and all other rules, without any text |
| `src/shift.js` | Computes a shift and the right answers from a code |
| `src/lang/` | All texts, one file per language |
| `src/counter.js`, `src/archive.js` | The two roles |
| `src/art.js` | All drawings |

**Adding a language:** copy `src/lang/en.js`, translate it, add it in `src/lang/index.js` and give it a number in `CODE_LANGUAGES` in `src/shift.js`. `npm test` reports anything missing. Names should sound alike within each group of three, so they are better adapted than translated.
