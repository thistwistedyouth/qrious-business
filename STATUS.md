# Status

## Now (8 Dec 2026)
RELAY 1, LEG 1 IS DONE AND SAVED, BUT NOT YET ON THE LIVE SITE. The machine is built: the marquee, the ticker, the cartridge row, the window with its idle screen, the coin slot and the plan sheet, the plain page for scripts off, and the first real cartridge, C5 Your business (six sample businesses, four looks, Generate ideas). The other five cartridges are listed and show "This cartridge is still being wired. Try another." until legs 2 and 3 build them.

qriousbusiness.com still shows the host's own "This site is brand new" page, because the server refuses the upload's login (card 1). Everything saved to `main` goes up by itself the moment the login is mended.

Checked on Clive's computer (not on the live site, see card 1) at 390 by 664, 390 by 844 and 1280 by 800: no page scrolling at any of them. Boxes with no cartridge open: 100 (the limit is 900). First load: 117 KB (the limit is 350).

## Next
Relay 1, leg 2: C1 Fly By Words with the two songs, and C4 Qrious Fruity. Leg 1 starts it.

## How to look at it before the upload is mended
On Clive's computer, in the folder `twd-workspace/qrious-business`, run `python -m http.server 8765 --directory public` and open http://localhost:8765/

## Waiting for Clive
- CARD 1: the upload's login (the exact steps are at the foot of `docs/RELAY.md`). Nothing reaches qriousbusiness.com until this is done.
- The two prices still to give: the planning consultation and Hire Clive (the site says "Ask on the call" until then). They go in `public/config.js`.
- The TidyCal link for "Book a planning call" (the key says "Booking opens soon" until then). It goes in `public/config.js`, `bookingUrl`.

## Known issues
- THE UPLOAD IS REFUSED AT THE LOGIN (card 1 in docs/RELAY.md): three runs so far, the same answer each time. FTP_USERNAME or FTP_PASSWORD needs entering again.
- No leg has yet seen the machine on the live site or on a real phone. Leg 4's walk must, once card 1 is mended.
