# Parts of Qrious Business that can be used again

Purpose: what in this project is worth using somewhere else, and where it is | Read when: before building something new in another of Clive's projects | Written: 8 Dec 2026

COPY A PART INTO THE NEW PROJECT, do not rebuild it from memory and do not load it from this site. Say in the new project where it came from and the save it came from (this repo keeps that in `docs/SOURCES.md`). A copy can be changed freely; nothing here changes when you do.

Only parts made here, or changed here, are listed. What was copied in unchanged is NOT listed as this project's own (`docs/SOURCES.md` says where each came from). For those, copy from the project they came from.

THIS REPO IS PUBLIC, so anyone can read these files. A part made of Clive's own words or songs is his: ask him before it goes on a site that is not his.

## The machine

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The cartridge slot | One window, many small apps: each loads only when picked and the one before is stopped and removed. A new one is a folder and a line | `public/machine.js`, `public/carts.js` | Plain files; each `cart.js` offers `mount` and gives back `stop` | Every sound, timer and animation frame must end in `stop` |
| The neon cabinet | Marquee with breathing bulbs, drifting LED ticker, cartridge row as a real tab list, one screen with no page scrolling | `public/index.html`, `public/machine.css`, `public/machine.js` | The three fonts in `public/fonts/` | Nothing flashes; still under Less motion |
| The plan sheet | A slide-up sheet of offers and prices, a list of what the visitor picked, a booking key that waits until there is a link | `public/index.html`, `public/config.js` | Nothing | The prices are Clive's; the plain page repeats them by hand |

## Show and play

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The site that changes its look | One sample site, six businesses, four looks (Neon, Paper, Gallery, Bold) gliding from one to the next | `public/carts/your-business/` | Fraunces, in that folder, for the Paper look | The businesses are made up: say so on the page |
| The idea generator | Three ideas at a time rise over big drifting outline words | `public/carts/your-business/cart.js` | Its own written list, no AI | Nothing is typed in |
| Super Evolve | One gold key changes backdrop, colours and word style at once; held down, it keeps changing on the beat | `public/carts/fly-by-words/cart.js` | The open backdrops in `fx/` (from Qrious Fruity) | Written new here, not Fly By Words' own |
| The chaos pad | A square with four corners that blends speed, colour and light; touch, mouse and arrow keys | `public/carts/fly-by-words/cart.js` | A canvas picture to blend | Written new here |
| The drawing that replays | Three inks and a mirror by finger, pencil, mouse or arrow keys, played back stroke by stroke | `public/carts/qriousart/` | Nothing | The dabs and timing come from QriousArt: see `docs/SOURCES.md` |
| The stamp | A badge that drops, hits and settles; under Less motion it just fades in | `public/carts/coding-for-humanity/` | A badge picture | |
| The ROM stack | A list of parts as lit and dark chips, picked into a plan | `public/carts/roms/` | A list in `roms.js` | The list is a copy with its date: it does not update itself |

## Plumbing

| Part | What it does | Files | Needs | Watch for |
|---|---|---|---|---|
| The quick round for a keep-nothing site | Fails a save that stores anything on the device, loads from another site, has a text box, or gets too heavy | `tools/check.sh` | bash | It reads comments too |
