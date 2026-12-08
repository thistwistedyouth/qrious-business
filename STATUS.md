# Status

## Now (8 Dec 2026)
RELAY 1, LEG 3 IS DONE AND SAVED, BUT THE LIVE SITE STILL WAITS FOR CARD 1. Every cartridge now plays:
- C1 Fly By Words, C4 Qrious Fruity and C5 Your business (legs 1 and 2).
- C2 QriousArt: cream paper; a finger, a pencil or the mouse draws; Ink, Watercolour and Rust; Mirror; Replay draws it again stroke by stroke from the first line; Clear. Nothing is saved, and it says so.
- C3 Coding for Humanity: "Would you burn a tree for this?", the pledge, and PRESS THE STAMP: the badge drops in, hits and settles (under Less motion it just appears).
- C6 Template ROMs: the parts shelf as 33 chips that scroll (28 lit, the 5 Qrious Bee games dark). Tap a lit one to put it IN YOUR PLAN; the count shows at the top, and the plan sheet behind the coin slot lists them.

Checked on Clive's computer (not on the live site, see card 1) at 390 by 664, 390 by 844 and 1280 by 800: no page scrolling with any of the three in. Boxes with no cartridge open: 100 (the limit is 900), and still 100 after switching cartridges twenty times. First load: 117 KB (the limit is 350). C2: 20 KB, C3: 12 KB, C6: 12 KB (the limit is 400 each).

## Next
Relay 1, leg 4: the walk, PARTS.md and the diary on qriouscoding.com. Then THE ONE STOP, where Clive gets the checklist. Leg 3 starts it.

## How to look at it before the upload is mended
On Clive's computer, in the folder `twd-workspace/qrious-business`, run `python -m http.server 8765 --directory public` and open http://localhost:8765/

## Waiting for Clive
- CARD 1: the upload's login (the exact steps are at the foot of `docs/RELAY.md`). Nothing reaches qriousbusiness.com until this is done.
- The two prices still to give: the planning consultation and Hire Clive (the site says "Ask on the call" until then). They go in `public/config.js`.
- The TidyCal link for "Book a planning call" (the key says "Booking opens soon" until then). It goes in `public/config.js`, `bookingUrl`.
- At the stop: listen to the two songs in C1 and say they are the right ones. "You the Glitch" has 17 lines still to tap on Fly By Words, so in C1 its words stop at about 2:31 while the song plays on; once tapped there, a leg can copy the new times.

## Known issues
- THE UPLOAD IS REFUSED AT THE LOGIN (card 1 in docs/RELAY.md): every run so far has had the same answer (see card 1 for the latest). FTP_USERNAME or FTP_PASSWORD needs entering again.
- No leg has yet seen the machine on the live site or on a real phone. Leg 4's walk must, once card 1 is mended.
