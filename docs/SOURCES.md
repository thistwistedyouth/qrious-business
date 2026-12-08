# Sources

Everything copied from Clive's other projects: the file here, where it came from (repo, path, the save), and what was changed. One line each. Nothing from fly-by-words except the two songs and their synced words.

| File here | From | Save | What was changed |
|---|---|---|---|
| `.github/workflows/publish.yml` | qrious-fruity `.github/workflows/publish.yml` | 55adc6d | Names changed to qrious-business and qriousbusiness.com |
| `.github/scripts/ftp-seed-state.sh` | qrious-fruity `.github/scripts/ftp-seed-state.sh` | 55adc6d | The line saying where it was copied from |
| `tools/check.sh` | qrious-fruity `tools/check.sh` (shape and several checks) | 55adc6d | Server, gate and payment checks taken out; nothing kept, nothing loaded from another site, no typing, cartridge weights added |
| `docs/BRIEF.md`, `docs/REPORT.md` | qrious-fruity `docs/` | 55adc6d | Unchanged |
| `public/fonts/space-grotesk.woff2`, `atkinson-hyperlegible-400.woff2`, `atkinson-hyperlegible-700.woff2`, `ibm-plex-mono-400.woff2` and their three OFL licence files | qrious-coding `assets/fonts/` | 4b65216 | Unchanged. The italic Atkinson was left behind (not used) |
| `public/carts/your-business/fonts/fraunces-latin-wght-normal.woff2`, `OFL-fraunces.txt` | twd-site-kit `assets/fonts/` (public) | 40360e3 | Unchanged. Only C5's Paper look uses it, so it loads only when C5 is picked |
| `public/carts/your-business/cart.js` (the six sample businesses, their ideas and the four looks) | this repo, `docs/mock/Cartridges.dc.html` (the `BIZ` and `LOOKS` lists) | 3c78589 | The words copied as they are; the code written new; "Inter" became Atkinson Hyperlegible |
| `public/carts/fly-by-words/fx/lvm-lite.js`, `backdrop-night.js`, `backdrop-paint.js`, `backdrop-lasers.js`, `backdrop-lissajous.js`, `backdrop-glass.js`, `words-neon.js` | qrious-fruity `public/fx/` (its own open copies) | 55adc6d | Unchanged, copied whole |
| `public/carts/fly-by-words/songs/legend-in-the-making.mp3` | flybywords.com, the open file `/wp-content/uploads/lyric-songs/song-840b7de36484e080.mp3` (named in `https://flybywords.com/invigorate/list`), read 8 Dec 2026 | flybywords.com, 8 Dec 2026 | Renamed only. Clive's own song, his yes: "Copy two full songs in" |
| `public/carts/fly-by-words/songs/you-the-glitch.mp3` | flybywords.com, the open file `/wp-content/uploads/lyric-songs/song-72a0fc45b950f5c8.mp3`, read 8 Dec 2026 | flybywords.com, 8 Dec 2026 | Renamed only. Clive's own song, the same yes |
| `public/carts/fly-by-words/songs/words.js` (the two songs' words and times) | flybywords.com, the open answers `/lv/2baeyb9w6s/data` and `/lv/9up6c3umec/data`, read 8 Dec 2026 | flybywords.com, 8 Dec 2026 | Only the words and the second each line is sung. "You the Glitch": its last 17 lines are not yet tapped on Fly By Words, so they are left out. NO CODE of fly-by-words came into this repo |
| `public/carts/fruity/sound.js` | qrious-fruity `public/sound.js` | 55adc6d | Made a small module the cartridge owns; the remembered mute taken out (nothing is kept); no coin sound (nothing is taken); no buzz |
| `public/carts/fruity/cart.js` (the eight symbol drawings, the fair draw, how a line pays, how a reel turns, the Department's lines) | qrious-fruity `public/index.html` (the symbols), `public/machine.js` (choose, judge, turn), `public/nuggets.js` (the lines) | 55adc6d | No credits, holds or nudges; no song is paid, only a line; lines that play on gambling words left out; the code around them written new |
