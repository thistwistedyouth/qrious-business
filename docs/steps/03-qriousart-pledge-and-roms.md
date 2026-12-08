WHO DOES THIS HELP?
A visitor who wants to see three more things Clive has made, draw on one, press a pledge stamp, and pick the parts they would like in their own project.

# Brief 03: QriousArt, Coding for Humanity and the Template ROMs

## What I asked
"Copy the stroke replay ... the drawing one, ethical coding (coding for humanity)" and "the garage items can be shown as template ROMs in a stack that scrolls with the non pickable ones not lit up" (8 Dec 2026). ROMs lit: "Everything I can build in" (8 Dec 2026). The baton for relay 1, leg 3 (8 Dec 2026): "Pasting this is my standing yes."

## What to build
1. C2 QriousArt in `public/carts/qriousart/`: a sheet of paper; finger, pencil and mouse all draw; three inks (Ink, Watercolour, Rust); Mirror; Replay, stroke by stroke from the first line; Clear. The stroke replay copied from qrious-art `public/js/engine.js` (the Stroker dabs and the Player's timing). Nothing saved, and one quiet line says so.
2. C3 Coding for Humanity in `public/carts/coding-for-humanity/`: "Would you burn a tree for this?", the pledge words, PRESS THE STAMP with the badge copied from qrious-coding `assets/pledge-badge.svg`. The stamp lands with a thump and a small settle; under Less motion it simply appears.
3. C6 Template ROMs in `public/carts/roms/`: `roms.js` from qrious-coding `content/door/parts.md` (names, kinds, projects, its date only); every part lit except the Qrious Bee games still to be written up; tap to put IN YOUR PLAN (and out again) through `machine.plan`; the count; the plan sheet lists them.
4. All three `ready: true` in `public/carts.js`, with `css: true`.

## Not in this brief
- The machine itself, C1, C4, C5. The walk, PARTS.md and the diary (leg 4).
- Any link into code from the ROMs, or any how-to.

## Done when
- C2, C3 and C6 work in the window at 390 by 664, 390 by 844 and 1280 by 800 with no page scrolling.
- Drawing works by finger, pencil and mouse; nothing is kept.
- The stamp lands with a settle, and stands still under Less motion.
- ROMs picked show on the plan sheet.
- Each cartridge under 400 KB. The quick round passes. Saved to `main`.
- The checks pass, STATUS.md is up to date and the report is written.

## I decided for you
- C2's paper is cream (#f6f1e7, as in the sketch) and its picture is drawn at no more than twice the screen's pixels. The three inks are the sketch's: Ink #1f1b16 as an ink pen, Watercolour #6f9cf2 as qrious-art's watercolour dab, Rust #c2410c as qrious-art's pencil grain. In public/carts/qriousart/cart.js (INKS).
- C2's Replay plays at twice real speed, with the pauses between strokes cut to a quarter second at most, so a long drawing does not keep a visitor waiting. Under Less motion it plays at the same pace (drawing is not drift). In cart.js (SPEED, GAP).
- C2 has no sound (qrious-art's replay pencil sound was left behind) and no rubber or undo: the plan names three inks, Mirror, Replay and Clear only.
- C3's thump is seen, not heard: the badge drops in large, hits, and the window gives one small shake. No sound, so no mute key is needed. In public/carts/coding-for-humanity/cart.css (cfh-land).
- C6 lists 33 chips: the 28 parts on the shelf under their six kinds, plus the five Qrious Bee games as dark chips (NOT YET). "The shelf" (Wish Machine) and "Clive's own songs" are included as lit, because the shelf lists them.
