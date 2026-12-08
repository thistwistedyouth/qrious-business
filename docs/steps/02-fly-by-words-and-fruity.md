WHO DOES THIS HELP?
A band, a maker or a small business who wants to see words fly in time with a song, or a little machine that pays out in lines, working in their own window before they ask Clive for one.

# Brief 02: Fly By Words and Qrious Fruity

Relay 1, leg 2. Written 8 Dec 2026 from `docs/RELAY.md` (leg 2) and `docs/PLAN.md` section 5, C1 and C4.

## What I asked
"Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md, docs/RELAY.md, docs/mock/README.md and docs/steps/01-the-machine-and-the-slot.md ... then run relay 1 from leg 2: GO FAST onto the live site, nothing kept, nothing typed, fly-by-words read only and only for the two songs." (Clive, 8 Dec 2026, the baton.)
"Copy two full songs in" (Clive, 8 Dec 2026, DECISIONS.md).

## What to build
1. C1 Fly By Words in `public/carts/fly-by-words/`: a stage with a moving backdrop and the song's words in neon, in time. The backdrops, the neon words and lvm-lite copied whole from qrious-fruity `public/fx/`. The two songs, "Legend in the Making" and "You the Glitch", and their synced words in `songs/`, copied from flybywords.com's own public files (never from fly-by-words' code). A Play key, a mute key always showing, the two song keys. SUPER EVOLVE and THE CHAOS PAD written new here.
2. C4 Qrious Fruity in `public/carts/fruity/`: three reels of Fruity's symbols, a lever key (and Space or Enter), the reels stopping one by one, a payout line in the Department's voice. The sound copied from qrious-fruity `public/sound.js`, with the remembering taken out. "Step through to the real machine" asks the 18+ question first. It cannot take anything.
3. Both set to `ready: true` in `public/carts.js`.

## Not in this brief
- Any other file of fly-by-words. Only the two songs' sound and their words, and only from flybywords.com's own public answers.
- Credits, coins, money or near-miss words in C4. Nothing remembered (not the mute, not the 18+ answer).
- C2, C3 and C6 (leg 3). The walk, PARTS.md and the diary (leg 4).

## Done when
- Both cartridges play in the window at 390 by 664, 390 by 844 and 1280 by 800 with no page scrolling.
- Sound starts only after a press, and stops when the cartridge is changed or the page is hidden.
- Each cartridge is under 400 KB, not counting songs.
- The checks pass, the work is saved to `main`, STATUS.md is up to date and the report is written.

## How the songs were found (for the next leg)
- fly-by-words' own code has no song files in it: the songs live on flybywords.com. Its open list `https://flybywords.com/invigorate/list` names them and their sound files; each song's open answer `https://flybywords.com/lv/<code>/data` gives its words and times. Read in the built-in browser on Clive's computer (the site turns plain downloads of the list away). The sound files came down as they are.
- "Legend in the Making": code `2baeyb9w6s`, 23 lines, all timed. "You the Glitch": code `9up6c3umec`, 112 lines, the last 17 not yet tapped on Fly By Words (its own open note), so in C1 the words stop at about 2:31 and the song plays on.

## The numbers
- C1: 85 KB without its songs (the songs: 1.4 MB and 2.4 MB). C4: 24 KB.
- Boxes with no cartridge open: 100, the same as before (counted on Clive's computer; card 1 still stands).
- No page scrolling at 390 by 664, 390 by 844 or 1280 by 800, with either cartridge in.
- Checked in the test browser: the song plays only after Play is pressed, its words land in time, and it stops (and lets go of its file) the moment another cartridge is picked. Space pulls the lever when no key has the focus.

## I decided for you
- C1 listens to the song itself (the browser's own sound engine, started by the Play press), so the backdrop moves with the music. The real Fly By Words does the same; this is written new.
- THE CHAOS PAD blends four corner moods over whatever look is showing: CALM (slow, teal), FIRE (fast, red-orange), NIGHT (slow, violet, darker), BLOOM (quick, pink). The middle leaves the look as it is.
- SUPER EVOLVE picks another backdrop, new colours and a new words colour and frame each press; held down, it changes about every 0.6 seconds (about 100 a minute). Under Less motion, one change a press. Each change crossfades over about half a second, so nothing flashes.
- Pressing a song's key starts that song (it is a press, so sound after a press still holds). Before a song plays, and after it ends, the stage shows the Department's own lines.
- The song titles are spelled as the plan has them ("Legend in the Making"); Fly By Words' own list says "Legend In The Making". No artist name is shown.
- When the page is hidden the song pauses and stays paused until Play is pressed again.
- C4's lever is the pull key (the plan's "lever key"); Space or Enter pull too when no other key has the focus. The payout line names what the real machine would pay ("A FIGHT SONG ON THE REAL MACHINE"), then one of the Department's lines. Every twelfth pull the line is "A GOOD MOMENT TO STRETCH. THE MACHINE WILL WAIT."
- C4's chance of each line is the real machine's own (the gold records 1 in 40, a card 70 in 100, the rest a wildcard).
- Fruity's picture was not put at the top of C4: the window is short on a phone, and the cabinet is drawn instead.
