# Decisions

One line per decision Clive has made, the date and his words in quotes. Read before asking him anything.

- 8 Dec 2026: Qrious Business is not a website but "an immersive experience", the shop front for qriouscoding.com, "fun but classy and professional".
- 8 Dec 2026: Therapy work stays separate: "therapy is separate but maybe we have a Fly By Words advertising billboards that can advertise it" (Therapy Web Designs is advertised as next door, never sold here).
- 8 Dec 2026: The look is "night-time boutique".
- 8 Dec 2026: The fruit machine is "an image of a fruit machine that expands to the real fruity in a great animation" (first sketch); then the whole site became one machine like Fruity's: "more like fruity jukebox to give an immersive experience".
- 8 Dec 2026: The machine is the whole site: "the whole, let's keep it simple but cool and helpful with the ability to add more features it should act more like an app and a multi tool than a website. It should show off just what can be made to appear in the window from games to displays to visuals."
- 8 Dec 2026: The idea generator does not feed the planning interview: "no for the moment, but they might put info in to get an answer back" (typing is parked in IDEAS.md until it has a plan and the safety gate).
- 8 Dec 2026: The cartridges: "Fly By Words with songs and super evolve and chaos pad, the drawing one, ethical coding (coding for humanity) and Qrious Fruity", and "the garage items can be shown as template ROMs in a stack that scrolls with the non pickable ones not lit up".
- 8 Dec 2026: The approved sketch: "looks good I like it". Relay: "Can we plan a fast relay to get it up?"
- 8 Dec 2026: Songs in C1: "Copy two full songs in" (into this public repo, with their synced words; anyone could download them).
- 8 Dec 2026: ROMs lit: "Everything I can build in" (every part on the shelf is lit for customers; only parts not yet written up are dark).
- 8 Dec 2026: The four upload settings: "Yes, all four are in".
- 8 Dec 2026: The answer to the stop checklist: "Nothing to change".

## Made without Clive (each easy to undo)
- 8 Dec 2026, planning chat: the two songs are "Legend in the Making" and "You the Glitch" (the welcome demo song and the demo song on Fly By Words). Change them in docs/PLAN.md section 5 C1.
- 8 Dec 2026, planning chat: the C5 sample businesses (The Corner Cup, Thread & Grain, Low Tide Radio, Steady Steps Coaching, Hartley & Son Joinery, Hill Street Kitchen) and their ideas are invented examples, labelled as such on the site.
- 8 Dec 2026, planning chat: nothing is kept on the device, not even the mute key or the picked ROMs, so the site needs no privacy choices at all.
- 8 Dec 2026, leg 1: on a computer the cabinet stands in the middle of a dark room, 560 px wide at most (the plan's simpler choice). To change it: `.cabinet` in public/machine.css.
- 8 Dec 2026, leg 1: with scripts off, or if the machine cannot start, the plain page shows instead of a blank screen.
- 8 Dec 2026, leg 1: the page's own files carry the save's number in their address, so a phone never shows an old machine after a save.
- 8 Dec 2026, leg 1: the plan sheet may scroll inside itself, only when a very short screen or a long list of picked parts needs it. At the three test sizes it does not.
- 8 Dec 2026, leg 1: the ticker is hidden from screen readers, which get the same advisories once as plain text.
- 8 Dec 2026, leg 1: an address with no cartridge name puts the machine back to the idle screen.
- 8 Dec 2026, leg 1: the sketch's "Inter" font is Atkinson Hyperlegible here (the house reading font); Fraunces for C5's Paper look is copied from twd-site-kit and lives only in C5's folder.
- 8 Dec 2026, leg 1: in C5 the "Generate ideas" key reads "Three more ideas" once ideas are showing, and one quiet line says "Sample businesses, made up to show the idea. Nothing here is kept or sent."
- 8 Dec 2026, leg 1: the project was put on Clive's computer at twd-workspace/qrious-business, beside the others.
- 8 Dec 2026, leg 2: the two songs and their words were taken from flybywords.com's own open files (fly-by-words' code holds no song files). To change a song: swap the file in public/carts/fly-by-words/songs/ and its lines in words.js.
- 8 Dec 2026, leg 2: C1's backdrop moves with the song's own sound; the chaos pad's corners are CALM, FIRE, NIGHT, BLOOM laid over the look; Super Evolve changes about every 0.6 s while held (one change a press under Less motion). In public/carts/fly-by-words/cart.js (CORNERS, BEAT).
- 8 Dec 2026, leg 2: no artist name is shown in C1, only the song titles as the plan spells them.
- 8 Dec 2026, leg 2: C4 pays out a line naming what the real machine would pay, then a Department line picked from nuggets.js without the gambling words. The list is PAYOUT in public/carts/fruity/cart.js.
- 8 Dec 2026, leg 4: on a computer all six chips share the row, long names on two lines.
- 8 Dec 2026, leg 4: in C2 the arrow keys draw (Shift moves the pen without drawing), so a keyboard can use it.
- 8 Dec 2026, leg 4: the bay on qriouscoding.com has no `link:` until the site is live, because its door would say live.
