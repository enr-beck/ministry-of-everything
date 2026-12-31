# Ministry of Everything

[![CI](https://github.com/enr-beck/ministry-of-everything/actions/workflows/ci.yml/badge.svg)](https://github.com/enr-beck/ministry-of-everything/actions/workflows/ci.yml)

A cooperative party game for two to four people, each on their own device. Together you are a hopelessly overworked public office. One of you sits at the **counter** and sees who is standing there. The others know the rules. Nobody can stamp anything correctly alone, so you have to talk. A voice chat is enough, you never need to see each other.

This is an early prototype. It is available in English and German and starts in the preferred language of your browser, or in English if there is no translation. The German title is *Amt für Alles*. The start screen also offers nine colour schemes, from grey-green to a dark night shift.

![Left: the counter with a witch, a chicken and an incomplete form. Right: the archive with the rules for each request](docs/images/two-screens.webp)

## Playing

**<https://ministry-of-everything.softcapgames.com/>**

Open the link on every device, no account needed.

1. One person takes the counter, sets the number of players, the difficulty and the time and reads out the six-letter shift code.
2. The others enter the code. With three or four players, everyone then chooses a desk.
3. For each applicant, find the right stamp, fee and paper colour. Three complaints end the shift.

The page [How to play](https://ministry-of-everything.softcapgames.com/how-to-play/) explains all of this with a complete example case.

| Difficulty | Cases | Time | Theme | Faults |
|---|---|---|---|---|
| Internship | 5 | 10 minutes | none | none |
| Clerk | 5 | 10 minutes | yes | from the second case on |
| Head of office | 6 | 8 minutes | yes | from the second case on, up to two power cuts |

The time in the table is the normal one. The counter can also choose a tight one (7 minutes, or 6 for the head of office), plenty of it (15 or 12 minutes) or no clock at all.

**Connected devices (trial):** The counter can tick "Connect the devices" on the start screen. Whoever then enters the code is in the same room. Before the shift, a waiting room shows who is there, and each desk is given out only once. During the shift every desk sees the clock, a power cut leaves all of them with only a torch, the boss turns up at all of them at once, and after the shift everyone gets the service certificate and the review, not only the counter. While the boss is there, every other desk has five seconds to press a button and look busy, or the team loses ten seconds for each one that was too late. Some faults hit a single desk: a jammed drawer in the archive, a torn table of fees at the cashier, a jammed locker at the caretaker. Another desk then has the list of keys or the missing piece. In up to two cases the form needs a seal: the counter sends it to another desk by tube post, that desk reads out which office it is for, the counter describes the seal of that office, and the desk finds it among similar ones, stamps the form and sends it back. The counter can turn off each of these four on the start screen: the tube post, the faults of single desks, and the boss and the power cut at the other desks. After the shift, the counter can start the next one for everyone with the roles swapped: each player moves up one desk towards the counter, and nobody has to enter a new code. This needs the internet. If the connection breaks, the shift goes on and the devices find each other again.

For a first round, choose the internship and turn off the clock and the quirks on the start screen.

The game can be installed as an app and then also runs without a network, except for your voice chat:

- **Android and computer (Chrome, Edge):** "Install app" or "Add to Home screen" in the browser menu
- **iPhone and iPad:** in Safari "Share", then "Add to Home Screen"

Everyone needs the same version. It is shown at the bottom of the start screen. If the cases of two devices would not match, the game says so when the code is entered, and which of the two has to reload. When a new version is published, a yellow notice appears on every open device within a few minutes. During a shift it only asks you to finish first, on the start screen and after a shift it has a button to reload.

| Desk | Two players | Three players | Four players |
|---|---|---|---|
| Counter | Applicant, form, stamps | same | same |
| Archive | Everything else | Theme, rules, files | Theme, rules, files |
| Cashier | | Fees, paper, faults, circulars, quirks | Fees, paper |
| Caretaker | | | Faults, circulars, quirks |

## What is in it

- Eighteen requests in nine pairs that are easy to mix up, with 54 stories that fit anyone and one more for each kind of applicant, so a robot explains itself differently from a witch. Applicants never name their request, you have to work it out
- Twelve more requests that only one kind of applicant makes, two each for the robot, the alien, the troll, Medusa, the mermaid and the werewolf. They make one of them about half of the time
- Three versions of the rules for every request. The shift code decides which one applies, so nobody can learn them by heart
- A calendar at the counter, because some rules only apply on a Monday or a Friday
- Twelve kinds of applicant, each with a quirk: the vampire crumbles at sunrise, the ghost's form fades, the robot only answers yes or no, the witch curses the stamps, the dwarf needs a stool, the alien writes in its own digits, the dragon burns holes into the form, the two heads of the troll contradict each other, the shapeshifter pretends to be a vampire or a witch, Medusa's form is in mirror writing, the mermaid's bathtub leaks, the werewolf eats the form unless they get what the moon demands
- 68 applicants per language, each with three files whose names sound alike, such as Steven Smith, Stephen Smith and Steven Smyth. 20 of them sound like the office or a fairy tale, and any name can belong to any kind of applicant, so it gives nothing away
- Five themes for a shift, each with one special rule for all of its cases: full moon, open day, inspection, savings week and 100 years of the Ministry. The counter sees the theme, the archive knows the rule
- Regulars: whoever was rejected may come back later in the same shift, offended and with one more warning than in the file
- Fifteen circulars that change the rules in the middle of the shift, two of them in every shift
- Three levels of difficulty, from an internship to head of office
- Six kinds of fault, others in every shift: the fax machine catches fire, a power cut leaves the counter with only a torch, in the lunch break the counter has their mouth full and can only say "mhm" and "mm-mm", the tube post is blocked until two players pull a lever at the same time, the intern sorts all files by eye colour and spills coffee on the names, and while the boss walks by the counter has to keep typing
- New rules, fees, files, paper colours and codes in every shift
- Applicants with moods: they come in through the door, blink, get impatient after 45 seconds and are delighted or offended by the stamp
- Every desk looks different: the archive is a filing cabinet with a drawer for each request, the cashier has a cash book and the caretaker a locker full of notes. With fewer players, whoever has several desks finds all of it
- A desk at the counter with stamps, coins and coloured paper. What is chosen lands on the form, and the stamp comes down on it. Under the witch's curse all stamps have the same colour, so that it gives nothing away
- Sounds at the counter: the bang of the stamp, a gong for every new queue number and a creaking, crackling fax machine. The loudspeaker at the top turns them off
- A service certificate at the counter after the shift, with a grade, a silly title and a remark on what went wrong. It can be shared or saved as a picture
- A review at the counter after the shift: how long each case took, what went wrong and what would have been correct

What has changed so far is in the [changelog](CHANGELOG.md), which the game also shows under "What's new?" on the start screen, with the number of versions you have not read yet. Possible changes that are not in the game yet are collected in the [backlog](planning/backlog.md).

## How it works

The devices do not need to be connected. All of them compute the same shift from the code. That means all need the same version of the page.

A code consists of a letter for the version, four letters that stand for a number, and a check letter. The number contains the language, the number of players and the difficulty, the rest of it is random. The time is not in it, because the clock only runs at the counter. The tube post is the only thing that compares the clocks of two devices: each lever shows a number that depends on the time, and the counter enters the other one. If a clock is wrong, the form comes loose after three tries. The language is part of it because names and passwords differ. The other devices switch to that language when the code is entered.

The version in the code is `SHIFT_VERSION` in `src/shift.ts`. It is raised by one whenever the same code leads to a different shift or different rules, and `npm test` fails if that was forgotten. Changes that do not affect the shift, such as colours, leave it alone, so devices with and without them can still play together. The version on the start screen, in contrast, changes with every build, and the one in the changelog with every change that players notice.

### Rooms

Rooms are an addition, the game never waits for them. The room has the same code as the shift. The counter opens it and tells the room server (`server/`) over a WebSocket what the clock says and which fault hits the other desks, and the server passes that on. The other desks say which desk they have, that they look busy for the boss, and which seal they have put on a form. The server gives out each desk only once. A random key for each device tells it who comes back after a reload. It also counts who looks busy, and the counter decides who was too late. After the shift the counter also sends how it went (`src/shift-review.ts`): how it ended, how long each case took and what went wrong. All rules stay on the devices, and the server never learns a solution: every device computes what would have been correct from the code. It keeps rooms only in memory and writes no log. After a restart or a broken connection the counter opens the room again by itself. A room without its counter is deleted after an hour.

To swap roles, the counter makes a new code and sends it to the server with the time, the quirks, what is turned off and who sits where (`swapSeats` in `src/desks.ts`). Every device then leaves for the room of the new code, where the new counter is the one that opens it. The old room stays for up to an hour and only sends latecomers there, such as a phone that was locked.

The option only appears where a room server answers. Another event for all desks is a new entry in `EVENTS` in `src/room-messages.ts`, sent by `src/counter.ts` and shown by `src/archive.ts`.

Which cases have a fault of a single desk, and which key or fee is missing, is in `src/station-faults.ts`. It comes from the code as well, but from random numbers of its own, so a shift without a room is not affected. These faults only show while every desk is connected. As soon as one is missing, everything is back in its place, because nobody could help.

Which forms need a seal, from which desk and which seal is right, is in `src/tube-post.ts`, again with random numbers of its own. This tube post has nothing to do with the fault of the same name, which works without a room. The counter tells the room that a form is on its way, and the desk which seal somebody has put on it. The server does not know whether it is right, the counter checks that. If a desk is missing for ten seconds, the form comes back without a seal, and the counter can also fetch it back at the cost of 30 seconds.

## Development

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run rooms` | Starts the room server, for connected devices during development. Run it next to `npm run dev` |
| `npm run build` | Builds the game and the page "How to play" into `dist`, the way there from the old address into `dist-move`, and the room server into `dist-server` |
| `npm run test:deploy` | Checks publishing on the server, also with Caddy if `CADDY` is the path to it |
| `npm run typecheck` | Checks the types, also of the tests and of the service worker |
| `npm test` | Checks codes, rules and texts, for example that every rule can apply, that all languages are complete and both changelogs match. Also checks the room server |
| `npm run test:browser` | Builds the game and plays it in a browser, on desktop and phone size (once before: `npx playwright install chromium`) |
| `npm run website` | Puts texts and pictures for the page on [softcapgames.com](https://www.softcapgames.com/) into `dist/website`, after `npm run build`. CI publishes them with the game, and the website fetches them every night. With the secret `WEBSITE_TOKEN`, CI also starts that right after publishing, see [there](https://github.com/enr-beck/softcapgames-website#pages-of-the-games). The texts are in `scripts/website-texts.ts` |
| `npm run format` | Formats the code |

Every push is checked. On `main`, the checked build is then published, see [Publishing](#publishing). The page of the run on GitHub shows the results of the browser tests, with the errors of failed ones, and what was published.

Every pull request is also checked for the texts of the website: if it adds something new to the changelog, it has to change these texts as well or say in its description why they still fit. The exact line is in [CLAUDE.md](CLAUDE.md#page-on-softcapgamescom).

The conventions for branches, names and the changelog are in [CLAUDE.md](CLAUDE.md).

| File | Content |
|---|---|
| `src/index.html` | The game |
| `src/how-to-play/` | The page "How to play". Its texts are in `src/lang/`, the example case is in `example.ts` |
| `src/rules.ts` | Requests, themes (`MOTTOS`), circulars, faults, levels of difficulty and all other rules, without any text |
| `src/shift.ts` | Computes a shift and the right answers from a code |
| `src/stories.ts` | Which story an applicant tells at the counter |
| `src/lang/` | All texts, one file per language |
| `src/desks.ts` | Which desk has which tabs |
| `src/counter.ts`, `src/archive.ts` | The counter, and all other desks |
| `src/room.ts`, `src/room-messages.ts` | The connection to the room, and what is said over it |
| `src/crew.ts` | The waiting room of connected devices: who is at which desk before the shift begins |
| `src/room-features.ts` | What the counter can turn off for connected devices, and the choice this device remembers |
| `src/station-faults.ts`, `src/station-box.ts` | Faults that hit a single desk of a room, and what each desk gets to see of them |
| `src/tube-post.ts`, `src/tube-post-box.ts` | Forms that need a seal from another desk of a room, and what the counter and that desk see of them |
| `server/` | The room server |
| `src/shift-end.ts`, `src/shift-review.ts` | What everyone sees after the shift, and what the counter tells the connected desks for it |
| `src/certificate.ts`, `src/certificate-image.ts` | Works out the grade, title and remark of the service certificate, and draws and shares it as a picture |
| `src/art.ts` | All drawings, except for most of the faults |
| `src/fault-art.ts`, `src/faults.css` | Drawings of the faults: drawer, locker, keys, stains and the small pictures next to the text |
| `src/waiting-room.ts` | The picture on the start screen: who waits there and with which number. On a phone, only the three in the middle are shown |
| `src/moods.ts`, `src/moods.css` | The faces of the applicants in each mood and what happens around them, and how they move. What the rules or the archive need never changes with the mood |
| `src/start.css` | The start screen below the waiting room: the notices on the board and the two forms on the counter |
| `src/furniture.css` | The cabinet, the cash book and the locker. Which tab belongs to which of them is in `src/desks.ts` |
| `src/style.css`, `src/counter.css`, `src/archive.css` | The look of the game, of the counter during a shift (the wall and the desk with form, stamps, coins and paper), and of the tabs at all other desks, which are a bar at the bottom of a phone |
| `src/sounds.ts` | The sounds at the counter, all of them computed, and the button that turns them off |
| `src/colours.ts` | The choice of colours, their values are in `src/style.css` |
| `src/changelog.ts`, `src/whats-new.ts` | Reads the changelog, and shows it under "What's new?" |
| `CHANGELOG.md`, `CHANGELOG.de.md` | What players notice in each version, in English and German. Both are built into the game |
| `src/html.ts` | Small pieces of HTML that several pages need |
| `src/pwa.ts`, `src/service-worker.ts` | Installable app and offline copy |
| `src/address.ts`, `src/move/` | New address, and what the old one shows |
| `public/settings.js` | Sets the colours before anything is drawn and takes over the settings from the old address |
| `deploy/` | Setup of the server, and publishing there |
| `public/softcap-splash.js` | The intro of Soft Cap Games before the start screen. An unchanged copy, the original is in [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand) |
| `public/logo/logo-sticker.svg` | The logo of Soft Cap Games on the start screen, an unchanged copy from the same repository |
| `public/ideas/index.html` | Forwards old links from the former ideas page to "How to play" |
| `planning/backlog.md` | Backlog: possible changes that are not in the game yet |
| `scripts/website-texts.ts`, `scripts/website.ts` | The texts about the game for softcapgames.com, and what takes the pictures for them |
| `scripts/website-texts-check.ts` | Reminds of these texts in a pull request with something new. For an earlier merge: `node scripts/website-texts-check.ts <commit>` |
| `scripts/icons.ts` | Draws the app icons again: `node scripts/icons.ts` |

The code is TypeScript. Vite and Node only strip the types, Node 22.18 and newer runs the tests and scripts without any other tool. `tsconfig.json` covers everything except the service worker, which has its own `tsconfig.worker.json`. The structure of the texts comes from `src/lang/de.ts`, so a missing or needless text in another language is already an error in the type check.

**Adding a language:** copy `src/lang/en.ts`, translate it, add a manifest in `public`, and add the language in `src/lang/index.ts` and at the end of `CODE_LANGUAGES` in `src/shift.ts`. `npm test` reports anything missing. "What's new?" then shows the English changelog. Names should sound alike within each group of three, so they are better adapted than translated.

## Publishing

The game runs at <https://ministry-of-everything.softcapgames.com/>, behind the Caddy of [quadrant-reign](https://github.com/enr-beck/quadrant-reign) on the same server. The old address <https://enr-beck.github.io/ministry-of-everything/> forwards browsers there and takes their settings along. The installed app shows how to install the new one instead, see `src/move`.

Setting it up, once:

1. **DNS:** `ministry-of-everything.softcapgames.com` has an A record with the address of the server.
2. **Server:** The script sets up the website and the room server, and installs Node if there is none. The key belongs only to GitHub Actions and may only publish this game.

   ```bash
   ssh-keygen -t ed25519 -N "" -C ministry-of-everything-deploy -f deploy_key
   scp deploy/setup.sh root@<server>:/root/ministry-setup.sh
   scp deploy_key.pub root@<server>:/root/ministry_deploy_key.pub
   ssh root@<server> bash /root/ministry-setup.sh /root/ministry_deploy_key.pub
   ```

3. **GitHub**, under Settings → Secrets and variables → Actions:

   | Name               | Kind     | Content                                                                                                 |
   | ------------------ | -------- | ------------------------------------------------------------------------------------------------------- |
   | `GAME_HOST`        | variable | address of the server                                                                                   |
   | `GAME_SSH_KEY`     | secret   | content of `deploy_key`, delete the file afterwards                                                     |
   | `GAME_KNOWN_HOSTS` | secret   | output of `ssh-keyscan -t ed25519 <server>`; compare the fingerprint with the known one first           |
   | `MOVED`            | variable | `true` as soon as the game works at the new address. Until then, the game also stays at the old address |

4. Actions → CI → Run workflow, after each change to these settings.

After a change to `deploy/setup.sh`, copy it to the server and run it there again (step 2, with the same public key).

The room server is the service `ministry-rooms`, listens on port 18431 of the server only and is reached through Caddy at `/room`. If the port is taken, choose another one with `ROOM_PORT=<port>` in front of `bash`. A deployment brings its new version along, and the service then restarts by itself within seconds. `systemctl status ministry-rooms` says how it is doing.
