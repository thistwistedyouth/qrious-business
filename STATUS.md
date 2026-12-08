# Status

## Now (8 Dec 2026)
RELAY 1, LEG 2 IS DONE AND SAVED, BUT THE LIVE SITE STILL WAITS FOR CARD 1. Three cartridges now play: C1 Fly By Words (the two songs with their words in neon, in time; Super Evolve; the chaos pad), C4 Qrious Fruity (three reels, the lever, a payout line, the 18+ question before the link), and C5 Your business. C2, C3 and C6 still show "This cartridge is still being wired. Try another." until leg 3.

Checked on Clive's computer (not on the live site, see card 1) at 390 by 664, 390 by 844 and 1280 by 800: no page scrolling with either new cartridge in. Boxes with no cartridge open: 100 (the limit is 900). First load: 117 KB (the limit is 350). C1: 85 KB without its songs; C4: 24 KB (the limit is 400 each). A song plays only after Play is pressed and stops the moment another cartridge is picked.

## Next
Relay 1, leg 3: C2 QriousArt, C3 Coding for Humanity and C6 Template ROMs. Leg 2 starts it.

## How to look at it before the upload is mended
On Clive's computer, in the folder `twd-workspace/qrious-business`, run `python -m http.server 8765 --directory public` and open http://localhost:8765/

## Waiting for Clive
- CARD 1: the upload's login (the exact steps are at the foot of `docs/RELAY.md`). Nothing reaches qriousbusiness.com until this is done.
- The two prices still to give: the planning consultation and Hire Clive (the site says "Ask on the call" until then). They go in `public/config.js`.
- The TidyCal link for "Book a planning call" (the key says "Booking opens soon" until then). It goes in `public/config.js`, `bookingUrl`.
- At the stop: listen to the two songs in C1 and say they are the right ones. "You the Glitch" has 17 lines still to tap on Fly By Words, so in C1 its words stop at about 2:31 while the song plays on; once tapped there, a leg can copy the new times.

## Known issues
- THE UPLOAD IS REFUSED AT THE LOGIN (card 1 in docs/RELAY.md): four runs so far (the last, leg 2's, run 48113988076), the same answer each time. FTP_USERNAME or FTP_PASSWORD needs entering again.
- No leg has yet seen the machine on the live site or on a real phone. Leg 4's walk must, once card 1 is mended.
