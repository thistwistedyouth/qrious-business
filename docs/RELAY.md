# The relay

How a leg runs here, the legs, and the baton. Written 8 Dec 2026 in the planning chat. Clive asked for "a fast relay to get it up".

## How a leg runs here
1. Read `CLAUDE.md`, `STATUS.md`, `DECISIONS.md`, `docs/PLAN.md`, `docs/mock/README.md` and the briefs before it in `docs/steps/`.
2. Write its own brief in `docs/steps/` from the summary below (copy `docs/BRIEF.md`), with the next free number.
3. Build.
4. Run `bash tools/check.sh` once.
5. Save once to `main` (that is the upload).
6. Open the live page once and look, at 390 by 664, 390 by 844 and 1280 by 800. Take pictures and LOOK at them. Count the boxes with no cartridge open (PLAN section 4) if the leg changed the machine.
7. Mark itself DONE in the table below, bring `STATUS.md` up to date, and start the next leg with the same baton. The new session's first message begins with its name line: "QRIOUS BUSINESS, relay 1, leg N: <what it is for>".

PARK, DO NOT STOP: what cannot be settled becomes a numbered card at the foot of this file and in `STATUS.md`, and the run goes on. A leg stops the run only for: anything that would keep or send a visitor's details; anything that would put private code from fly-by-words into this public repo; a change beyond this project's own files (the qriouscoding.com diary in leg 4 is the one allowed exception, done by that repo's own rules); a check that fails twice.

REPOS A LEG MAY NEED: this one (`thistwistedyouth/qrious-business`, push); `thistwistedyouth/qrious-fruity` (public, read: `public/fx/`, `public/sound.js`, the reels and symbols, the payout lines); `thistwistedyouth/qrious-art` (public, read: the stroke replay); `thistwistedyouth/qrious-coding` (public, read: the fonts, the pledge badge, the exhibits, the parts shelf; push in leg 4 only, for the diary); `thistwistedyouth/fly-by-words` (PRIVATE, read only, never changed, and only for the two songs and their synced words). If one cannot be attached, park a card and carry on with what can be done.

## Relay 1: the machine and six cartridges (four legs, one stop after leg 4)

If time or a check runs short, a working machine with fewer cartridges is what reaches the stop: the slot makes the rest easy to add.

| Leg | What | Model | State |
|---|---|---|---|
| 1 | The machine, the slot, the plan sheet, and C5 Your business | Opus, high | DONE 8 Dec 2026 (brief 01) |
| 2 | C1 Fly By Words with the two songs, and C4 Qrious Fruity | Opus, high | DONE 8 Dec 2026 (brief 02) |
| 3 | C2 QriousArt, C3 Coding for Humanity, and C6 Template ROMs | Opus, high | DONE 8 Dec 2026 (brief 03) |
| 4 | The walk, PARTS.md, the diary on qriouscoding.com. THEN THE ONE STOP | Sonnet, high | DONE 8 Dec 2026 (brief 04) |
| 5 | After Clive's reply: his changes and the last walk | Sonnet, high | DONE 8 Dec 2026 (brief 05). RELAY 1 CLOSED |

### Leg 1: the machine, the slot, the plan sheet, and C5 Your business
- Check the upload works: the holding page goes up on the first save and the live page shows its build stamp. If the upload fails, read the run's words (the seed script names the usual mistakes) and park a card for Clive with the exact fix.
- The shell (PLAN section 2) in `public/index.html`, `public/machine.css`, `public/machine.js`: the marquee and bulbs, the ticker, the cartridge row as a real tab list, the window with the idle screen, the coin slot. Fits 390 by 664, 390 by 844 and 1280 by 800 with no page scrolling. Under 900 boxes with no cartridge open. The holding page moves to `retired/`. Keep `<meta name="build" content="BUILD_ID">`.
- The slot (PLAN section 3): `public/carts.js` with all six cartridges listed; `mount` and `stop`; loading only on pick; the address naming a cartridge. Cartridges not built yet show a Department notice in the window ("This cartridge is still being wired. Try another.") and are marked in `carts.js` as `ready: false`.
- The plan sheet (PLAN section 6) with `public/config.js`; the scripts-off page (PLAN section 8).
- The fonts (PLAN section 9) with their licences; `docs/SOURCES.md` lines.
- C5 Your business (PLAN section 5), the first real cartridge, proving the slot: copy the businesses, looks and ideas from the mock.

### Leg 2: C1 Fly By Words and C4 Qrious Fruity
- C1 (PLAN section 5): copy lvm-lite and the open backdrops and neon words from qrious-fruity `public/fx/` whole; write Super Evolve and the chaos pad new; find the two songs and their synced words (read only from fly-by-words, or flybywords.com's public files) and copy them into `public/carts/fly-by-words/songs/`, with a line in SOURCES saying exactly which files came from where and nothing else of fly-by-words' code. Play only after a press; a mute key; everything stops in `stop()` and when the page is hidden.
- C4 (PLAN section 5): the small machine, copying from qrious-fruity what it can (symbols, the reel stop, `sound.js`, payout lines from `nuggets.js` that do not play on gambling words), the 18+ question before the link.
- Both under 400 KB, not counting songs. Check sound starts only after a press and stops when the cartridge is changed.

### Leg 3: C2 QriousArt, C3 Coding for Humanity, and C6 Template ROMs
- C2 (PLAN section 5): copy the stroke replay from qrious-art; three inks, Mirror, Replay, Clear; a finger, a pencil and a mouse all draw; nothing saved.
- C3 (PLAN section 5): the question, the pledge words, the stamp with the badge copied from qrious-coding.
- C6 (PLAN section 5): `public/carts/roms/roms.js` from qrious-coding `content/door/parts.md` (names, kinds, projects, its date); every part lit except the Qrious Bee games not yet written up; Pick and IN YOUR PLAN, the count, and the plan sheet listing what is picked.
- Now every cartridge in `carts.js` is `ready: true`.

### Leg 4: the walk, PARTS.md, the diary. THEN THE ONE STOP
- Walk every cartridge at 390 by 664, 390 by 844 and 1280 by 800; with Less motion on; by keyboard alone; with scripts off. Switch cartridges twenty times in a row and check nothing keeps playing, nothing piles up, and the box count with no cartridge open is the same as at the start. Mend what is found. Take pictures.
- `PARTS.md`: what this project offers other builds (the cartridge slot, the flexing site and its looks, the idea generator, Super Evolve and the chaos pad written here), one line each, in the shape of qrious-fruity's.
- The diary on qriouscoding.com, by that repo's own rules (its `CLAUDE.md`): one journal entry with pictures from this walk and `project: qrious-business`; a bench card `content/bench/qrious-business.md` with its `link:` and a picture in `content/exhibits/`; a scores file `content/scores/qrious-business.md`; its board line; Clive's jobs. Run that repo's quick round before saving there.
- Bring this repo's `docs/diary/` up to date with one entry for the relay.
- THE ONE STOP: give Clive the stop checklist, in plain words, and wait:
  1. The two prices still to give: the planning consultation and Hire Clive.
  2. The TidyCal link for "Book a planning call".
  3. Play every cartridge on your phone for five minutes and say what is not fun or not clear.
  4. Read the ticker's advisories and the payout lines: strike, change or add.
  5. Listen to the two songs in C1 and say they are the right ones.
  6. The sample businesses and ideas in C5: keep, change or add.
  7. Any card below that needs you.

### Leg 5: after Clive's reply
- Make his changes. The last walk at the three sizes. The final report.
- The closing journal entry on qriouscoding.com, the bench and board lines made true.

### The baton for relay 1

```
QRIOUS BUSINESS, relay 1, leg 1: the machine and the slot

Read CLAUDE.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-business, then run relay 1 from leg 1: GO FAST onto the live site, nothing kept, nothing typed, fly-by-words read only and only for the two songs. Each leg starts the next, with the name line first. Stop only at the one stop after leg 4, give me the stop checklist, and wait for my reply. Pasting this is my standing yes.
```

## Cards (parked, for the one list at the stop)
1. THE FIRST UPLOAD WAS REFUSED AT THE LOGIN (planning chat, 8 Dec 2026, 16:40). Run 48108836616: "FTP login refused ... check the username and password secrets" (curl 67). The server address answered, so FTP_SERVER is probably right; FTP_USERNAME or FTP_PASSWORD is not. For Clive: in 20i, open the qriousbusiness.com package, FTP, and copy the username and password; then in GitHub, qrious-business, Settings, Secrets and variables, Actions, edit FTP_USERNAME and FTP_PASSWORD and paste them in again; then Actions, the failed run, Re-run jobs. Leg 1 builds either way and checks the upload again after its own save.
   LEG 1, 8 Dec 2026, 16:53: STILL REFUSED. Run 48111493768 (leg 1's save, 6fd4938) gave the same answer: "FTP login refused ... check the username and password secrets". The quick round passed and the page was stamped; only the login stops it. The live site shows the host's own "This site is brand new" page. The fix is the same as above, and it is Clive's alone to do (the login lives only in GitHub's locked settings). A tip: in 20i the FTP username is often the whole name with the domain in it (something like `name@qriousbusiness.com` or `qriousbusiness.com`), not just the short name; copy it with the copy button, and check there is no space at either end. After mending it, any run can be re-run, or the next leg's save will carry everything up.
   LEG 2, 8 Dec 2026, 17:05: STILL REFUSED. Run 48113988076 (leg 2's save, 0f6a691): the same "FTP login refused". The quick round passed. Leg 2 was looked at on Clive's computer instead. The fix is still Clive's alone, as above.
   LEG 3, 8 Dec 2026, 17:13: STILL REFUSED. Run 48115457595 (leg 3's save, 25512c8): the same "FTP login refused". The quick round passed. Leg 3 was looked at on Clive's computer instead. The fix is still Clive's alone, as above.
   LEG 4, 8 Dec 2026, 17:19: STILL REFUSED. Run 48116896185 (leg 4's save, 115168b): the same "FTP login refused". The walk was done on Clive's computer instead.
   AFTER CLIVE RE-ENTERED BOTH, 8 Dec 2026, 17:50: STILL REFUSED. FTP_USERNAME and FTP_PASSWORD show as updated at 17:49 and 17:50, and the re-run of 48117174476 gave the same "FTP login refused". Next: set a new FTP password in 20i and paste that; check FTP_SERVER is the FTP address shown on the same screen; check whether 20i has FTP locked for this package.
   MENDED, 8 Dec 2026, 17:55: the upload went through (run 48123168768). The host's own holding page (index.php) was then showing in front of ours; `public/.htaccess` now names index.html first (save b4362fe). The live site was walked and is clean. CARD 1 IS CLOSED.
