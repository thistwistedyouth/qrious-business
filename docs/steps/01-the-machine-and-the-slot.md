WHO DOES THIS HELP?
A business owner who lands on qriousbusiness.com: they meet one working machine, pick a cartridge, and see their kind of business change its look in the window.

# Brief 01: the machine and the slot

Relay 1, leg 1. Written 8 Dec 2026 from `docs/RELAY.md` (leg 1) and `docs/PLAN.md` sections 2, 3, 4, 5 (C5), 6, 7, 8 and 9.

## What I asked
"Read CLAUDE.md, docs/PLAN.md and docs/RELAY.md in thistwistedyouth/qrious-business, then run relay 1 from leg 1: GO FAST onto the live site, nothing kept, nothing typed, fly-by-words read only and only for the two songs." (Clive, 8 Dec 2026, the baton.)

## What to build
1. The shell in `public/index.html`, `public/machine.css` and `public/machine.js`: the marquee and bulbs, the ticker, the cartridge row as a real tab list, the window with the idle screen, the coin slot. The holding page moves to `retired/`.
2. The slot: `public/carts.js` listing all six cartridges, `mount` and `stop`, loading only on pick, the address naming a cartridge. Cartridges not built yet are `ready: false` and show a Department notice.
3. The plan sheet behind the coin slot, with `public/config.js` (the booking link, the prices, the ticker's lines).
4. The plain page shown with scripts off.
5. The fonts with their licences, and their lines in `docs/SOURCES.md`.
6. C5 Your business in `public/carts/your-business/`: six sample businesses, four looks, Generate ideas.

## Not in this brief
- C1, C2, C3, C4 and C6 (legs 2 and 3). Their folders hold a stub only.
- Any typing, anything kept on the device, anything loaded from another site.
- The walk, PARTS.md and the diary (leg 4).

## Done when
- https://qriousbusiness.com/ shows the machine with its build stamp, or card 1 still stands and says exactly what Clive has to do.
- It fits 390 by 664, 390 by 844 and 1280 by 800 with no page scrolling.
- Picking C5 loads it, the looks and businesses change the sample site, and Generate ideas shows three ideas, then three more.
- Picking a cartridge that is not built shows "This cartridge is still being wired. Try another."
- `/#your-business` opens straight into C5.
- With no cartridge open the page holds under 900 boxes (the number is written below).
- The checks pass, STATUS.md is up to date and the report is written.

## How the slot works (for legs 2 and 3)
- One line in `public/carts.js`: `id`, `code`, `label`, `colour`, `summary`, `link`, `ready`, and `css: true` if the folder has a `cart.css` (the machine loads it before mounting and takes it away after).
- `public/carts/<id>/cart.js` is a module with one export: `mount(windowElement, machine)`, returning `{ stop() }`.
- `machine` gives: `colour`; `lessMotion()` (true or false, asked each time); `setLabel(text)` for screen readers; `plan.add(name)`, `plan.remove(name)`, `plan.has(name)`, `plan.list()`; `base` (the cartridge's own folder, for its pictures and sounds); `h(tag, attributes, ...children)` to make elements; `whenHidden(fn)`, which calls `fn(true)` when the page is hidden and `fn(false)` when it is back, and is taken away for you on `stop()`.
- The window is a size container: a cartridge's styles can say `@container (max-height: 440px)` to tighten up on a short phone.
- `stop()` must end the cartridge's own sounds, timers and animation frames. The machine empties the window itself.

## The numbers
- Boxes with no cartridge open: 100, counted on Clive's computer (card 1 still stands, so not on the live page).
- First load: 117 KB. C5: about 55 KB with its font.
- The window is 430 px tall at 390 by 664, about 600 at 390 by 844, and about 550 at 1280 by 800.

## I decided for you
- On a computer the cabinet stands in the middle of a dark room, 560 px wide at most (the simpler of the plan's two choices).
- The page's own files carry the save's number in their address (`machine.js?v=...`), so a phone never shows an old machine after a save.
- With scripts off, or if the machine fails to start, the plain page shows instead of a blank screen.
- The plan sheet may scroll inside itself, only if a very short screen or a long list of picked parts needs it. On the three test sizes it does not.
- The ticker is hidden from screen readers and the same advisories are given to them once, as plain text.
- An empty address (no `#name`) puts the machine back to the idle screen, so leg 4 can count boxes after switching.
- The "Inter" font in the sketch is Atkinson Hyperlegible here, the house reading font. Fraunces for the Paper look is copied from twd-site-kit (public) and lives only in C5's folder.
