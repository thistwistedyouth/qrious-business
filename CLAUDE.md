WHO DOES THIS HELP?
A small business, a maker, a band or a community group who has an idea but no picture of it. They play with a machine, see what could appear in their own window, and leave knowing what Clive could build for them.

# Qrious Business: the rules every session reads first

## What this is
qriousbusiness.com: one machine, not a website. A neon cabinet from the Department of Qrious Threads with a display window and a row of cartridges. Each cartridge is a small working demo of something Clive has made (Fly By Words, QriousArt, Coding for Humanity, Qrious Fruity, a site that changes its look, the parts shelf as template ROMs). Picking one loads it into the window. It acts like an app and a multi-tool, and new cartridges can be added at any time. The plan is `docs/PLAN.md`. The relay is `docs/RELAY.md`. The approved look is `docs/mock/Cartridges.dc.html` (its README first).

It is the shop at the front of Clive's Workshop (qriouscoding.com), for people who want something made. Therapy clients are not served here: Therapy Web Designs is "next door" and only advertised.

## Who I am
Clive. I am not a coder. Explain every step in plain words, explain any jargon the first time, and give me exact things to paste or click. I type fast: correct my typos and spelling in anything that goes on the site, and never carry them over.

## The mode
GO FAST: a save to `main` goes straight onto the live site. There is no safety-gate work in relay 1, because nobody can type anything that another person will read.

## Rules, no exceptions
- No passwords, keys or tokens in any file, any saved change or the chat. The server's login is in GitHub's locked settings and nowhere else. The server's address and login name are not written in any file either.
- THIS PROJECT IS PUBLIC: anyone can read every file and every note. Nothing private goes in it: no client names, no email addresses, no details of a real person's life.
- FLY BY WORDS' CODE IS PRIVATE AND STAYS PRIVATE. `thistwistedyouth/fly-by-words` is read only and never changed. From it a leg may copy only Clive's two songs and their synced words (his yes, 8 Dec 2026). No other file of its code comes into this public repo. The Fly By Words cartridge is built from the OPEN copies already in `qrious-fruity` (`public/fx/`), plus Super Evolve and the chaos pad written new here.
- No em dashes anywhere. Commas, full stops, hyphens.
- Plain files only: no WordPress, no database, no server code.
- NOTHING IS KEPT. No cookies, no storage on the device, no analytics, no accounts, no form that sends anything. In relay 1 a visitor cannot type anywhere. Typing needs a plan and the safety gate first (`IDEAS.md`).
- Nothing is loaded from another site: fonts, scripts, sounds and pictures are copied into `public/`. Links out are fine.
- No AI is called by the site, ever. "Would you burn a tree for this?"
- LIGHT ON A PHONE (the qriouscoding.com home page once went white on Clive's iPhone from weight): the first load stays under 350 KB; each cartridge loads ONLY when picked, and the one before it is stopped and removed, so a phone never holds two; with no cartridge open the page holds under 900 boxes (elements), counted in the test browser by each leg that changes the machine.
- Nothing flashes. Neon breathes: smooth changes over 300 ms or more. Under Less motion it stands nearly still and nothing drifts.
- It works for everyone: one screen with no page scrolling, on a phone held upright at 390 by 664 and at 390 by 844, and on a computer at 1280 by 800; by keyboard alone; with a screen reader (the cartridge row is a tab list, each cartridge's controls are real buttons with names). With scripts off it shows a plain page: what Qrious Business is, the prices, and a plain list of the projects with links.
- Qrious Fruity's cartridge keeps that machine's rule: it cannot take anything. It pays out in songs and cards, never money, and the real machine is behind its 18+ question.
- Copied code is named: anything taken from another of Clive's repos gets a line in `docs/SOURCES.md` (where from, the save, what was changed).
- Original look: no real brand's machine or arcade character is copied.
- Retire, do not delete: what is replaced moves to `retired/` with a line saying why.
- Nothing is built that is not in `docs/PLAN.md` or a brief in `docs/steps/`. A new idea costs one line in `IDEAS.md` first.

## How a change reaches the live site
A save to `main` is live within a few minutes: GitHub runs `bash tools/check.sh`, then uploads the folder `public/` to the server (`.github/workflows/publish.yml`). Run the quick round yourself first. After the save, open https://qriousbusiness.com/ and look: the page's `<meta name="build">` carries the save's number. A green tick on GitHub is not proof.

## Every session
- Starts by reading `STATUS.md` and `DECISIONS.md`, and reads `DECISIONS.md` before asking me anything.
- When I decide something, adds one line to `DECISIONS.md`: the date and my words in quotes. Choices made without me go under their own heading there, each easy to undo.
- Writes each piece of work as a brief in `docs/steps/` first, copied from `docs/BRIEF.md`.
- Ends by bringing `STATUS.md` up to date and giving the report in the shape of `docs/REPORT.md`.

## Where things are
| File | What it is |
|---|---|
| `CLAUDE.md` | These rules |
| `STATUS.md` | Now, next, what waits for me, known issues |
| `DECISIONS.md` | One line per decision, in my words |
| `IDEAS.md` | Parked ideas |
| `docs/PLAN.md` | The plan |
| `docs/RELAY.md` | How a leg runs, the legs, the baton, the parked cards |
| `docs/mock/` | The approved sketch (`Cartridges.dc.html`) and the two before it |
| `docs/SOURCES.md` | What was copied from my other projects |
| `docs/steps/` | One brief for each leg |
| `docs/diary/` | The project's own diary |
| `docs/BRIEF.md`, `docs/REPORT.md` | The blank brief, and the shape of every report |
| `PARTS.md` | What this project offers other builds (from leg 4); the parts shelf on qriouscoding.com reads it |
| `public/` | The live site |
| `public/carts.js`, `public/carts/<id>/` | The cartridge list, and one folder per cartridge (from leg 1) |
| `retired/` | What was replaced |
| `tools/check.sh` | The quick round |
| `.github/workflows/publish.yml` | What GitHub does on every save to `main` |
