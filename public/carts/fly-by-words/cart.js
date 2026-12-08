// C1 Fly By Words: a stage with a moving backdrop and the song's words in neon, in time.
// The backdrops, the neon words and lvm-lite (in fx/) are the OPEN copies from qrious-fruity public/fx/, copied whole (docs/SOURCES.md).
// The two songs and their words (in songs/) are Clive's own, copied from flybywords.com's own open files with his yes.
// Super Evolve and the chaos pad are written new here. Nothing of Fly By Words' own code is in this folder.
// Sound only after a press. The mute key always shows. Nothing is kept or sent.

const VER = new URL(import.meta.url).search;
const FX = ['lvm-lite', 'backdrop-night', 'backdrop-paint', 'backdrop-lasers', 'backdrop-lissajous', 'backdrop-glass', 'words-neon'];
const BACKS = ['night', 'paint', 'lasers', 'lissajous', 'glass'];
const BEAT = 600;   // holding Super Evolve changes the look on this beat (about 100 a minute)

// The Department's own lines, shown before a song is playing and after it ends.
const HOUSE = ['FLY BY WORDS', 'PICK A SONG. PRESS PLAY.', 'THE WORDS FLY IN TIME', 'HOLD SUPER EVOLVE', 'DRAG THE CHAOS PAD'];

// The chaos pad's four corners: how fast the picture moves, the colour laid over it, how lit it is.
const CORNERS = {
  calm: { rate: 0.4, tint: [94, 234, 212], light: 0.95 },
  fire: { rate: 1.8, tint: [255, 90, 54], light: 1 },
  night: { rate: 0.55, tint: [70, 50, 170], light: 0.55 },
  bloom: { rate: 1.3, tint: [255, 122, 217], light: 1 }
};

// The scripts in fx/ are plain scripts that register on window.LVM: load them once, in order, and take their tags away.
let fxReady = null;
function loadFx(base) {
  if (window.LVM && window.LVM.pieces && window.LVM.pieces.words && window.LVM.pieces.words.neon) return Promise.resolve();
  if (fxReady) return fxReady;
  fxReady = Promise.all(FX.map((name) => new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = base + 'fx/' + name + '.js' + VER;
    s.async = false;
    s.onload = () => { s.remove(); done(); };
    s.onerror = () => { s.remove(); fail(new Error(name)); };
    document.head.append(s);
  }))).catch((err) => { fxReady = null; throw err; });
  return fxReady;
}

const rnd = () => Math.random();
const pick = (list) => list[Math.floor(rnd() * list.length)];
function hex(hue, sat, lig) {
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n) => { const k = (n + hue / 30) % 12; const c = lig - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
  return '#' + f(0) + f(8) + f(4);
}

// SUPER EVOLVE: a new look, different each time: another backdrop, new colours, a new words style.
function newLook(before) {
  const id = pick(BACKS.filter((b) => !before || b !== before.id));
  const hue = Math.floor(rnd() * 360), turn = pick([30, 60, 120, 180, 150]);
  const colours = [hex(hue, 0.95, 0.58), hex((hue + turn) % 360, 0.9, 0.6), hex((hue + 2 * turn) % 360, 0.85, 0.62), hex((hue + 200) % 360, 0.7, 0.18)].join(' ');
  const o = { colours };
  if (id === 'night') o.tint = pick(['Blue', 'Violet', 'Teal']);
  if (id === 'paint') { o.style = pick(['Ink', 'Marble']); o.mirror = pick(['Off', 'Off', '2', '4']); }
  if (id === 'lasers') { o.threads = 4 + Math.floor(rnd() * 6); o.mirror = pick(['Off', '2', '4']); }
  if (id === 'lissajous') { o.pattern = pick(['1:2', '2:3', '3:4', '3:5', '4:5']); o.figures = pick(['1', '2', '3']); }
  if (id === 'glass') o.pattern = pick(['Shards', 'Diamonds', 'Rose']);
  const words = hex((hue + pick([0, 40, 180])) % 360, 1, 0.68);
  return { id, o, words, frame: rnd() < 0.7 ? 'Rounded' : 'None', seed: 1 + Math.floor(rnd() * 9999) };
}
const FIRST = { id: 'night', o: { tint: 'Violet', stars: 160 }, words: '#c4b5fd', frame: 'Rounded', seed: 7 };

function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

export function mount(win, machine) {
  const h = machine.h;
  let stopped = false, raf = 0, hidden = document.hidden, holdTimer = 0, lastEvolve = 0;

  // ------------------------------------------------------------ the stage
  const bg = h('canvas', { class: 'fw-bg', 'aria-hidden': 'true' });
  const fg = h('canvas', { class: 'fw-fg', 'aria-hidden': 'true' });
  const time = h('span', { class: 'fw-time', 'aria-hidden': 'true', text: '' });
  const bar = h('span', { class: 'fw-bar-fill' });
  const said = h('p', { class: 'sr', text: '' });
  const stage = h('div', { class: 'fw-stage' }, bg, fg, time,
    h('a', { class: 'fw-step', href: 'https://flybywords.com/', target: '_blank', rel: 'noopener', text: 'Step through to Fly By Words' }),
    h('span', { class: 'fw-bar', 'aria-hidden': 'true' }, bar), said);

  // ------------------------------------------------------------ the keys
  let SONGS = [], song = null;
  const songKeys = h('div', { class: 'fw-songs', role: 'group', 'aria-label': 'The song' });
  const playKey = h('button', { class: 'fw-play', type: 'button', 'aria-label': 'Play the song', onclick: () => toggle() },
    h('span', { class: 'fw-icon', 'aria-hidden': 'true', text: '▶' }), h('span', { class: 'fw-play-word', text: 'Play' }));
  const muteKey = h('button', { class: 'fw-mute', type: 'button', 'aria-pressed': 'false', 'aria-label': 'Mute the sound', onclick: () => setMute(!muted) },
    h('span', { 'aria-hidden': 'true', class: 'fw-mute-word', text: 'MUTE' }));
  const evolveKey = h('button', { class: 'fw-evolve', type: 'button', text: 'SUPER EVOLVE' });
  const puck = h('span', { class: 'fw-puck', 'aria-hidden': 'true' });
  const pad = h('div', { class: 'fw-pad', tabindex: '0', role: 'slider', 'aria-label': 'Chaos pad. Arrow keys move it, Home puts it back in the middle.',
    'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '50' },
    h('span', { class: 'fw-c fw-c-calm', 'aria-hidden': 'true', text: 'CALM' }), h('span', { class: 'fw-c fw-c-fire', 'aria-hidden': 'true', text: 'FIRE' }),
    h('span', { class: 'fw-c fw-c-night', 'aria-hidden': 'true', text: 'NIGHT' }), h('span', { class: 'fw-c fw-c-bloom', 'aria-hidden': 'true', text: 'BLOOM' }), puck);
  const note = h('p', { class: 'fw-note', role: 'status', text: '' });

  const root = h('div', { class: 'fw' }, stage,
    h('div', { class: 'fw-desk' },
      h('div', { class: 'fw-left' }, songKeys, h('div', { class: 'fw-trans' }, playKey, muteKey), evolveKey),
      pad),
    note);
  win.append(root);
  machine.setLabel('C1 Fly By Words. A stage with words in time to a song. Press Play to hear it.');

  // ------------------------------------------------------------ the sound: made only after a press
  const audio = new Audio();
  audio.preload = 'none';
  let ac = null, analyser = null, gain = null, bins = null, muted = false;
  function wire() {
    if (ac) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ac = new AC();
      const src = ac.createMediaElementSource(audio);
      analyser = ac.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.75;
      gain = ac.createGain(); gain.gain.value = muted ? 0 : 1;
      src.connect(analyser); analyser.connect(gain); gain.connect(ac.destination);
      bins = new Uint8Array(analyser.frequencyBinCount);
    } catch (err) { ac = null; analyser = null; gain = null; }
  }
  function setMute(on) {
    muted = on;
    if (gain) gain.gain.value = muted ? 0 : 1; else audio.muted = muted;
    muteKey.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteKey.classList.toggle('on', muted);
  }
  function drawPlay() {
    const going = !audio.paused && !audio.ended;
    playKey.setAttribute('aria-label', going ? 'Pause the song' : 'Play the song');
    playKey.firstChild.textContent = going ? '❚❚' : '▶';
    playKey.lastChild.textContent = going ? 'Pause' : 'Play';
  }
  function play() {
    if (!song) return;
    if (!audio.src) { audio.src = machine.base + 'songs/' + song.file; }
    wire();
    if (ac && ac.state === 'suspended') ac.resume();
    const p = audio.play();
    if (p && p.catch) p.catch(() => { if (!stopped) note.textContent = 'The song would not start. Press Play again.'; drawPlay(); });
    note.textContent = '';
  }
  function toggle() { if (audio.paused || audio.ended) play(); else audio.pause(); }
  function choose(s, start) {
    const was = !audio.paused;
    audio.pause();
    song = s; lineAt = -2;
    audio.removeAttribute('src'); audio.load();
    [...songKeys.children].forEach((k, i) => k.setAttribute('aria-pressed', SONGS[i] === s ? 'true' : 'false'));
    machine.setLabel('C1 Fly By Words. ' + s.title + '. Press Play to hear it.');
    if (start || was) play(); else drawPlay();
  }
  audio.addEventListener('play', drawPlay);
  audio.addEventListener('pause', drawPlay);
  audio.addEventListener('ended', () => { drawPlay(); lineAt = -2; });
  audio.addEventListener('error', () => { if (audio.getAttribute('src') && !stopped) note.textContent = 'The Department could not find the song. The words will wait here.'; drawPlay(); });

  // ------------------------------------------------------------ the chaos pad
  const at = { x: 0.5, y: 0.5 };
  function blend() {
    const { x, y } = at, w = { calm: (1 - x) * (1 - y), fire: x * (1 - y), night: (1 - x) * y, bloom: x * y };
    const mix = { rate: 0, tint: [0, 0, 0], light: 0 };
    for (const k in w) {
      const c = CORNERS[k];
      mix.rate += c.rate * w[k]; mix.light += c.light * w[k];
      for (let i = 0; i < 3; i++) mix.tint[i] += c.tint[i] * w[k];
    }
    mix.amt = Math.min(1, Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5)) * 2 * 1.3) * 0.55;   // the middle leaves the look as it is
    mix.tint = mix.tint.map(Math.round);
    return mix;
  }
  let look = blend();
  function placePad() {
    at.x = Math.min(1, Math.max(0, at.x)); at.y = Math.min(1, Math.max(0, at.y));
    puck.style.left = (at.x * 100) + '%'; puck.style.top = (at.y * 100) + '%';
    look = blend();
    const names = [], { x, y } = at;
    const part = (k, v) => { if (v > 0.12) names.push(k + ' ' + Math.round(v * 100) + '%'); };
    part('calm', (1 - x) * (1 - y)); part('fire', x * (1 - y)); part('night', (1 - x) * y); part('bloom', x * y);
    pad.setAttribute('aria-valuenow', String(Math.round(x * 100)));
    pad.setAttribute('aria-valuetext', Math.abs(x - 0.5) < 0.05 && Math.abs(y - 0.5) < 0.05 ? 'In the middle' : names.join(', '));
  }
  function padFrom(e) { const r = pad.getBoundingClientRect(); at.x = (e.clientX - r.left) / r.width; at.y = (e.clientY - r.top) / r.height; placePad(); }
  let dragging = false, lastTap = 0;
  pad.addEventListener('pointerdown', (e) => {
    const now = performance.now();
    if (now - lastTap < 320) { at.x = 0.5; at.y = 0.5; placePad(); lastTap = 0; return; }   // a double tap: back to the middle
    lastTap = now; dragging = true;
    try { pad.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
    padFrom(e);
  });
  pad.addEventListener('pointermove', (e) => { if (dragging) padFrom(e); });
  const letGo = () => { dragging = false; };
  pad.addEventListener('pointerup', letGo); pad.addEventListener('pointercancel', letGo);
  pad.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 0.2 : 0.05;
    if (e.key === 'ArrowLeft') at.x -= step; else if (e.key === 'ArrowRight') at.x += step;
    else if (e.key === 'ArrowUp') at.y -= step; else if (e.key === 'ArrowDown') at.y += step;
    else if (e.key === 'Home' || e.key === 'Enter' || e.key === ' ') { at.x = 0.5; at.y = 0.5; }
    else return;
    e.preventDefault(); placePad();
  });
  placePad();

  // ------------------------------------------------------------ Super Evolve
  let made = null, was = null, mixK = 1, current = FIRST;
  function evolve() {
    const now = performance.now();
    if (now - lastEvolve < 280 || !window.LVM) return;
    lastEvolve = now;
    current = newLook(current);
    was = made; made = make(current); mixK = was ? 0 : 1;
    root.style.setProperty('--fw-words', current.words);
  }
  function holdStart() { evolve(); clearInterval(holdTimer); if (!machine.lessMotion()) holdTimer = setInterval(evolve, BEAT); }
  function holdEnd() { clearInterval(holdTimer); holdTimer = 0; }
  evolveKey.addEventListener('pointerdown', (e) => { if (e.button === 0) holdStart(); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => evolveKey.addEventListener(n, holdEnd));
  evolveKey.addEventListener('click', (e) => { if (e.detail === 0) evolve(); });   // a keyboard press (a pointer press is handled above)
  evolveKey.addEventListener('contextmenu', (e) => e.preventDefault());

  // ------------------------------------------------------------ the words in time
  let lineAt = -2, group = { cur: null, prev: null }, houseAt = 0, houseT = 0, demoT = 0;
  function say(texts, t) { group = { prev: group.cur, cur: { texts, marks: null, start: t } }; }
  function wordsNow(dt) {
    const singing = song && audio.getAttribute('src') && !audio.ended && (audio.currentTime > 0 || !audio.paused);
    if (singing) {
      const t = audio.currentTime;
      let i = -1;
      for (let k = 0; k < song.lines.length; k++) { if (song.lines[k][0] <= t) i = k; else break; }
      if (i !== lineAt) {
        lineAt = i;
        const text = i >= 0 ? song.lines[i][1] : '';
        say(text ? [text] : [], t);
        said.textContent = text;
      }
      return t;
    }
    demoT += dt;
    if (lineAt !== -3 || demoT - houseT > 3.6) {
      if (lineAt === -3) houseAt += 1;
      lineAt = -3; houseT = demoT;
      say([HOUSE[houseAt % HOUSE.length]], demoT);
    }
    return demoT;
  }

  // ------------------------------------------------------------ drawing
  const bx = bg.getContext('2d'), fx = fg.getContext('2d');
  const spare = document.createElement('canvas'), sx = spare.getContext('2d');
  let W = 0, H = 0, BW = 0, BH = 0, dpr = 1, neon = null, bt = 0, last = 0, lastDraw = 0;
  const drive = { bass: 0.4, mid: 0.4, high: 0.3, drive: 0.4 };
  function make(L) { const p = window.LVM.make('backdrop', L.id, L.o, L.seed); return p; }
  function size() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const low = Math.max(0.6, Math.min(1, dpr * 0.5));   // the backdrop is soft, so it is drawn at fewer pixels and stretched
    const w = Math.max(32, Math.round(r.width * dpr)), hh = Math.max(32, Math.round(r.height * dpr));
    const bw = Math.max(32, Math.round(r.width * low)), bh = Math.max(32, Math.round(r.height * low));
    if (w !== W || hh !== H) { W = fg.width = w; H = fg.height = hh; }
    if (bw !== BW || bh !== BH) { BW = bg.width = spare.width = bw; BH = bg.height = spare.height = bh; }
  }
  const ro = window.ResizeObserver ? new ResizeObserver(size) : null;
  if (ro) ro.observe(stage);
  function listen() {
    if (analyser && !audio.paused) {
      analyser.getByteFrequencyData(bins);
      const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += bins[i]; return s / (b - a) / 255; };
      const lift = (k, v) => { drive[k] += (v - drive[k]) * 0.18; };
      lift('bass', avg(1, 7)); lift('mid', avg(7, 30)); lift('high', avg(30, 80));
      drive.drive += ((drive.bass + drive.mid + drive.high) / 3 * 1.4 - drive.drive) * 0.18;
    } else {
      const s = 0.38 + 0.12 * Math.sin(bt * 0.8);
      ['bass', 'mid', 'high', 'drive'].forEach((k) => { drive[k] += (s - drive[k]) * 0.03; });
    }
  }
  function frame(now) {
    raf = 0;
    if (stopped || hidden) return;
    const still = machine.lessMotion();
    const dt = Math.min(0.1, last ? (now - last) / 1000 : 0);
    last = now;
    raf = requestAnimationFrame(frame);
    if (still && now - lastDraw < 200 && mixK >= 1) return;   // under Less motion the picture stands still: a few redraws a second for the words
    lastDraw = now;
    if (!W) size();
    if (!made) return;
    listen();
    bt += dt * (still ? 0 : look.rate);
    const f = { t: bt, reduce: still, dpr: 1, bass: drive.bass, mid: drive.mid, high: drive.high, drive: Math.min(1, drive.drive), wave: null, bands: null };
    // the backdrop, crossfading from the last look over about half a second
    bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over';
    made.draw(bx, BW, BH, f);
    if (was && mixK < 1) {
      mixK = Math.min(1, mixK + dt / 0.45);
      sx.clearRect(0, 0, BW, BH);
      was.draw(sx, BW, BH, Object.assign({}, f));
      bx.globalAlpha = 1 - (mixK * mixK * (3 - 2 * mixK));
      bx.drawImage(spare, 0, 0);
      bx.globalAlpha = 1;
      if (mixK >= 1) was = null;
    }
    // the chaos pad's colour and light, laid over the picture
    if (look.amt > 0.01) {
      bx.globalCompositeOperation = 'color'; bx.globalAlpha = look.amt;
      bx.fillStyle = 'rgb(' + look.tint.join(',') + ')'; bx.fillRect(0, 0, BW, BH);
    }
    if (look.light < 0.99) {
      bx.globalCompositeOperation = 'source-over'; bx.globalAlpha = 1 - look.light;
      bx.fillStyle = '#000'; bx.fillRect(0, 0, BW, BH);
    }
    bx.globalAlpha = 1; bx.globalCompositeOperation = 'source-over';
    // the words
    const wt = wordsNow(dt);
    fx.setTransform(1, 0, 0, 1, 0, 0);
    fx.clearRect(0, 0, W, H);
    const tint = look.amt > 0.01 ? mixHex(current.words, look.tint, look.amt * 0.6) : current.words;
    if (neon) neon.draw.call({}, fx, W, H, { t: wt, reduce: still, dpr, drive: f.drive, group }, { colour: 'Pink', frame: current.frame, sing: 'Off' }, { colour: tint });
    // the time and the bar
    if (song && audio.getAttribute('src') && audio.duration) {
      const txt = clock(audio.currentTime) + ' / ' + clock(audio.duration);
      if (time.textContent !== txt) time.textContent = txt;
      bar.style.transform = 'scaleX(' + Math.min(1, audio.currentTime / audio.duration).toFixed(4) + ')';
    } else if (time.textContent) { time.textContent = ''; bar.style.transform = 'scaleX(0)'; }
  }
  function mixHex(h1, rgb, k) {
    const a = [1, 3, 5].map((i) => parseInt(h1.slice(i, i + 2), 16));
    return '#' + a.map((v, i) => Math.round(v + (rgb[i] - v) * k).toString(16).padStart(2, '0')).join('');
  }
  function run() { if (!raf && !stopped && !hidden) { last = 0; raf = requestAnimationFrame(frame); } }

  machine.whenHidden((isHidden) => {
    hidden = isHidden;
    if (isHidden) {
      audio.pause(); holdEnd();
      if (ac && ac.state === 'running') ac.suspend();
      cancelAnimationFrame(raf); raf = 0;
    } else run();
  });

  // ------------------------------------------------------------ start: the songs' words and the open pieces, loaded now (only now)
  Promise.all([import('./songs/words.js' + VER), loadFx(machine.base)]).then(([mod]) => {
    if (stopped) return;
    SONGS = mod.SONGS;
    SONGS.forEach((s) => songKeys.append(h('button', { class: 'fw-song', type: 'button', 'aria-pressed': 'false', text: s.title, onclick: () => choose(s, true) })));
    choose(SONGS[0], false);
    neon = window.LVM.pieces.words.neon;
    made = make(FIRST);
    root.style.setProperty('--fw-words', FIRST.words);
    size(); run();
  }).catch(() => {
    if (!stopped) note.textContent = 'This cartridge has a loose wire. Try another, then come back.';
  });

  return {
    stop() {
      stopped = true;
      holdEnd();
      cancelAnimationFrame(raf); raf = 0;
      if (ro) ro.disconnect();
      audio.pause(); audio.removeAttribute('src'); audio.load();
      if (ac) { try { ac.close(); } catch (err) { /* already closed */ } }
      ac = null; analyser = null; gain = null; made = null; was = null;
    }
  };
}
