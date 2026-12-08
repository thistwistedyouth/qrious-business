# The plan

Purpose: what qriousbusiness.com is and every part of it | Read when: every leg | Written: 8 Dec 2026, in the planning chat, from the sketch Clive approved ("looks good I like it")

## 1. What it is, and who it helps

One machine, not a website. A visitor arrives at a neon cabinet with a display window and a row of cartridges. Each cartridge is a small, working demo of something Clive has already made. Picking one loads it into the window, where it can be played with. The point is to show what can be made to appear in a window, "from games to displays to visuals" (Clive), so a business owner leaves with a picture of what Clive could build for them, and a way to book a planning call.

Clive's words, 8 Dec 2026: "the whole lets keep it simple but cool and helpful with the ability to add more features it should act more like an app and a multi tool than a website. It should show off just what can be made to appear in the window from games to displays to visuals."

It is the shop at the front of Clive's Workshop (qriouscoding.com). The workshop is for makers; this is for people who want something made. Therapy clients go to Therapy Web Designs, which is "next door" and only advertised here, never sold here.

The look is night-time boutique: classy, dark, soft neon, nothing flashing. "Fun but classy and professional."

## 2. The machine (the shell)

The approved layout is `docs/mock/Cartridges.dc.html`. From the top:

1. THE MARQUEE: "THE DEPARTMENT OF QRIOUS THREADS PRESENTS", then QRIOUS BUSINESS in pink neon, then a row of bulbs that breathe in turn. A rounded arch top.
2. THE TICKER: an amber LED line drifting right to left with the Department's advisories (section 7) and the billboard for Therapy Web Designs next door. Under Less motion it shows one line at a time, changing every 6 seconds with a fade.
3. THE CARTRIDGE ROW: a tab list of cartridges, each a chip with a coloured top edge, its code (C1 to C6) and its name. On a phone the row scrolls sideways inside itself (one scrolling box only). The chosen cartridge is lit.
4. THE WINDOW: the display window, bordered in the chosen cartridge's colour with a soft glow. It takes all the height left over, so the machine fits 390 by 664 and 390 by 844 with no page scrolling.
5. THE COIN SLOT: "Plan my project", with "Builds from £400 · hosting £100 a year" under it and "INSERT A CHAT" at its end. It opens the plan sheet (section 6).

On a computer (1280 by 800) the cabinet stands in the middle of a dark room at no more than about 560 px wide, or the leg may lay it out wider with the cartridge row as a rack down the left side of a larger window. One screen, no page scrolling, either way. The leg that builds it decides and writes the choice in DECISIONS.md under "Made without Clive".

Before any cartridge is picked, the window shows THE IDLE SCREEN: "INSERT A CARTRIDGE" in neon, a slow line under it naming what each cartridge does in turn, and the cartridge row's chips breathing once each. Nothing heavy is loaded until a visitor picks. The address can name a cartridge (`/#fly-by-words`, `/#fruity` and so on) so a link opens straight into it.

## 3. How a cartridge works (the slot)

- `public/carts.js` lists the cartridges in order: `id`, `code` (C1...), `label`, `colour`, a one-line `summary` (used by the idle screen and the scripts-off page) and `link` (the real project's address, if it has one).
- Each cartridge is a folder `public/carts/<id>/` holding `cart.js` and anything only it needs (its own styles, sounds, pictures, songs). `cart.js` offers one thing to the machine: `mount(windowElement, machine)`, which builds the cartridge inside the window and returns `{ stop() }`.
- Picking a cartridge: the machine calls `stop()` on the one in the window, removes everything it put there, then loads the new cartridge's files (only now) and mounts it. A phone never holds two. Every cartridge stops its own sounds, timers and animation frames in `stop()`, and pauses them when the page is hidden.
- `machine` gives a cartridge: its colour, whether Less motion is asked for, a way to set the window's label for screen readers, and `machine.plan.add(name)` (used by the ROMs, section 5 C6).
- Adding a cartridge later is one new folder and one new line in `carts.js`. Nothing else changes. This is how Clive adds features.
- Each cartridge has a "Step through to ..." link to the real project, where there is one.

## 4. Light on a phone

The qriouscoding.com home page once went white on Clive's iPhone from weight (9,673 boxes; mended to 512). So:
- The first load stays under 350 KB (the quick round checks it; cartridges are not counted because they load only when picked).
- Each cartridge stays under 400 KB, not counting its songs.
- With no cartridge open the page holds under 900 boxes. A leg that changes the machine counts them in the test browser (`document.querySelectorAll('*').length`) and writes the number in its brief.
- Only one box scrolls on its own on the machine itself: the cartridge row. Inside a cartridge, at most one more (the ROM stack).
- Canvas pictures are drawn at no more than twice the screen's pixels and stop drawing when not seen.

## 5. The six cartridges

Each is a lite copy, made for this window. The real thing is one tap away.

### C1 Fly By Words (colour violet, #a78bfa)
- A stage with a moving backdrop and the words of the song in time over it. The backdrops are the OPEN copies in qrious-fruity `public/fx/` (lvm-lite.js, the night sky, paint swirl, laser threads, Lissajous, stained glass, the neon words), copied whole and named in `docs/SOURCES.md`. Nothing is copied from the private fly-by-words code.
- TWO SONGS, with sound and their words in time: "Legend in the Making" and "You the Glitch" (Clive's own; his yes to copying the two full songs into this public repo, 8 Dec 2026). The leg finds the sound files and the synced words read-only in `thistwistedyouth/fly-by-words`, or, if they live only on flybywords.com, from that site's own public files. They go in `public/carts/fly-by-words/songs/`. If neither can be reached, a card is parked and the cartridge plays with the Department's own lines and no sound until Clive drops the files in.
- Sound starts only after a press (a Play key on the stage), never by itself. A mute key always shows.
- SUPER EVOLVE: a big gold key that changes the backdrop, the colours and the words style all at once, to something different each time. Holding it keeps changing on the beat while the finger is down. Written new here (Fly By Words' own Super Evolve is private code).
- THE CHAOS PAD: a square pad with four corners (CALM, FIRE, NIGHT, BLOOM). Dragging the puck blends the four looks; it stays where it is let go, and a double tap sends it back to the middle. Arrow keys move it. Written new here.
- The song picker: two keys with the song titles. "Step through to Fly By Words".

### C2 QriousArt (colour orange, #fb923c)
- A sheet of paper to draw on with a finger, pencil or mouse; three inks (ink, watercolour, rust); Mirror; Replay, which draws the picture again stroke by stroke from the first line; Clear.
- The stroke replay is copied from `thistwistedyouth/qrious-art` (public), named in SOURCES. Nothing is saved or sent: the drawing is gone when the cartridge is changed, and the cartridge says so in one quiet line.
- "Step through to QriousArt".

### C3 Coding for Humanity (colour amber, #f0b44c)
- "Would you burn a tree for this?" large, then Clive's pledge words: "I pledge to use AI to make others' lives better. I will not use more energy than the problem should take to solve."
- PRESS THE STAMP: the pledge badge (copied from qrious-coding `assets/pledge-badge.svg`) lands on the window with a thump and a small settle. Pressing again re-stamps.
- "The aim is one million signatures, and no bots." and "Read it and sign at codingforhumanity.com".

### C4 Qrious Fruity (colour pink, #f472b6)
- A small version of the machine: three reels of Fruity's symbols, a lever key (and Space or Enter), the reels stopping one by one, and a payout line in the Department's voice. Sound made in the browser, copied from qrious-fruity `public/sound.js` (with the mute key; the mute is not remembered, because nothing is kept).
- IT CANNOT TAKE ANYTHING: no credits, no money, no near-miss words. Every pull pays out a line.
- "Step through to the real machine" asks "The real machine is for 18 and over. Are you?" Yes shows the link to qriousfruity.com; No says the Wish Machine is open to everyone and links to theqriouswishmachine.com.
- Fruity's picture (`qrious-coding` `content/exhibits/now-qrious-fruity.webp`) may sit at the top of the cartridge.

### C5 Your business (colour teal, #5eead4)
- The site that changes its look, from the sketch: six business keys (A1 Café, A2 Maker, A3 Band, B1 Coach, B2 Trade, B3 Group), each with a sample name, tagline, line, button and three tiles; and the LOOK dial (Neon, Paper, Gallery, Bold), which restyles the same site: colours, fonts, corners, capitals, alignment.
- GENERATE IDEAS: the window switches to three ideas of how Clive could help that business, rising in over big drifting outline words; pressing again shows three more. "Show the site" goes back.
- The sample businesses and every idea line are in `docs/mock/Cartridges.dc.html` (the `BIZ` list); copy them, correcting nothing but typos. They are invented examples and the cartridge says so in one quiet line ("Sample businesses, made up to show the idea").

### C6 Template ROMs (colour green, #4ade80)
- The parts shelf from qriouscoding.com shown as a stack of ROM chips that scrolls. NAMES AND KINDS ONLY: what each part is called, its kind (graphic effect, text effect, game, video and songs, microbooks, safety, plumbing) and the project it lives in. Never the how-to, never a link into code: the shelf itself is behind qriouscoding.com's members' door.
- LIT means Clive can build it into a customer's project: every part on the shelf is lit (Clive, 8 Dec 2026: "Everything I can build in"). DARK means not pickable yet: the Qrious Bee games the shelf says are still to be written up (Rock Run, Space Flap, Star Flap, Bee World and the word games).
- Tapping a lit ROM puts it "IN YOUR PLAN" (tap again to take it out); a count shows at the top. The plan sheet (section 6) lists what is picked, so it can be mentioned on the planning call. Nothing is kept or sent: the list is gone when the page closes.
- The list is copied from qrious-coding `content/door/parts.md` with its date, into `public/carts/roms/roms.js`.

## 6. The plan sheet (behind the coin slot)

A sheet that slides up over the machine, closed by a key, Escape or a tap outside it:
- What Clive offers, with prices:
  - Planning consultation: an online interview, then the pictures; keep the plan, or hand it over for a build. PRICE: Clive's to give (card).
  - Website, built in a day or two: from £400. Client-editable and yours to own.
  - Hosting: £100 a year.
  - Hire Clive as your project developer: PRICE: Clive's to give (card).
  - Mentoring: £60 an hour.
  Until a price is given the line shows "Ask on the call", never a made-up figure.
- "Your plan": the ROMs picked in C6, if any.
- BOOK A PLANNING CALL: the TidyCal link, held in one place (`public/config.js`, `bookingUrl`). Until Clive gives it, the key reads "Booking opens soon" and the sheet points to qriouscoding.com (card).
- The billboard: "Therapists: Therapy Web Designs is next door" with a link to https://therapywebdesigns.co.uk/
- The privacy note, in plain words: nothing is kept, no cookies, no analytics, nothing you do here is sent anywhere; the links out go to other sites with their own terms.
- "See how it is all made at qriouscoding.com".

## 7. The words

- The ticker's advisories, in the Department's voice (Clive approves at the stop; a leg may add more in the same voice):
  - NOTICE: A GOOD IDEA LEFT IN A DRAWER EARNS NO INTEREST
  - ADVISORY: INSERT ONE CARTRIDGE AT A TIME FOR BEST RESULTS
  - MEMO: SMALL BUSINESSES DESERVE BIG WINDOWS
  - ADVISORY: YOUR CUSTOMERS ARE ALREADY LOOKING. GIVE THEM SOMEWHERE TO LAND
  - NOTICE: THIS MACHINE CANNOT TAKE ANYTHING. IT CAN ONLY SHOW YOU THINGS
  - BILLBOARD: THERAPISTS, THERAPY WEB DESIGNS IS NEXT DOOR
- Every wait, error and empty state is a short line in the Department's voice, never a technical message.
- Clive types fast: correct any typo of his on the site.

## 8. With scripts off

A plain page: the marquee words, one paragraph saying what Qrious Business is, the prices (section 6), the booking line, and a plain list of the projects behind the cartridges as links (Fly By Words, QriousArt, Coding for Humanity, Qrious Fruity, Qrious Coding), and the Therapy Web Designs line.

## 9. Fonts and pictures

- Fonts copied into `public/fonts/` (never Google's servers): Space Grotesk, Atkinson Hyperlegible and IBM Plex Mono from qrious-coding `assets/fonts/` (OFL, with their licence files); a serif for the Paper look (Fraunces, OFL) only inside C5's folder.
- Pictures: the project screens in qrious-coding `content/exhibits/now-*.webp`, copied where a cartridge needs one.

## 10. Not in relay 1 (parked in IDEAS.md)

Typing anything (Ask the machine, your own words in the window, the poster maker), attract mode and kiosk, the live workshop ticker, more cartridges (Wish Machine, LineSwiper, games, generators), installing as an app. Each needs its own brief, and typing needs the safety gate first.
