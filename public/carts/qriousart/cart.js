// C2 QriousArt: a sheet of paper that remembers every stroke, so the drawing can play itself back from the first line.
// A finger, a pencil and a mouse all draw. Three inks (Ink, Watercolour, Rust), Mirror, Replay, Clear.
// NOTHING IS KEPT: the strokes live only in this page's memory and are gone when another cartridge is picked.
// From qrious-art (save 618e9dc, public/js/engine.js, docs/SOURCES.md): the seeded random numbers (rng), the dabs that
// make a stroke (Stroker.add and Stroker.stamp: ink pen, watercolour, pencil grain, the mirror) and the replay's timing
// (QA.timeline and Player._advance: each point keeps the time since the one before, and long pauses are cut short).
// The layers, undo, papers, sound and saving were left behind; the code around them is written new here.

// The three inks, as in the approved sketch. tool: which of qrious-art's dabs draws it. size: in screen pixels.
const INKS = [
  { id: 'ink', label: 'Ink', colour: '#1f1b16', tool: 'ink', size: 4, alpha: 1, blend: 'source-over' },
  { id: 'water', label: 'Watercolour', colour: '#6f9cf2', tool: 'water', size: 26, alpha: 0.4, blend: 'multiply' },
  { id: 'rust', label: 'Rust', colour: '#c2410c', tool: 'pencil', size: 5, alpha: 1, blend: 'source-over' }
];
const PAPER = '#f6f1e7';
const SPEED = 2;        // Replay plays at twice the speed it was drawn
const GAP = 250;        // and no pause between strokes lasts longer than a quarter of a second
const MAX_POINTS = 60000;   // a very long drawing stops growing here, so a phone never runs short of memory

// qrious-art's seeded random numbers: the same stroke always gets the same grain, so a replay is exact.
function rng(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function hexRgb(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || '');
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [40, 40, 50];
}

function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// One stroke being drawn, onto ctx (a canvas k pixels to each screen pixel). Copied from qrious-art's Stroker.
function Stroker(ctx, ink, mirror, seed, k, W) {
  this.ctx = ctx; this.tool = ink.tool; this.size = ink.size * k; this.W = W; this.mirror = mirror;
  this.rand = rng(seed); this.n = 0; this.carry = 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.fillStyle = ink.colour;
  if (ink.tool === 'water') {
    const c = hexRgb(ink.colour), s = makeCanvas(64, 64), sx = s.getContext('2d');
    const g = sx.createRadialGradient(32, 32, 0, 32, 32, 32), rgb = c[0] + ',' + c[1] + ',' + c[2];
    g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(0.62, 'rgba(' + rgb + ',1)');
    g.addColorStop(0.9, 'rgba(' + rgb + ',0.35)'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    sx.fillStyle = g; sx.fillRect(0, 0, 64, 64);
    this.sprite = s;
  }
}
Stroker.prototype.add = function (x, y, pr, tilt) {
  if (this.n === 0) {
    this.carry = this.stamp(x, y, pr, tilt);
    this.lx = x; this.ly = y; this.lp = pr; this.lt = tilt; this.n = 1;
    return;
  }
  const dx = x - this.lx, dy = y - this.ly, d = Math.sqrt(dx * dx + dy * dy);
  if (d <= 0) return;
  let pos = this.carry, guard = 0;
  while (pos <= d && guard++ < 20000) {
    const f = pos / d;
    pos += this.stamp(this.lx + dx * f, this.ly + dy * f, this.lp + (pr - this.lp) * f, this.lt + (tilt - this.lt) * f);
  }
  this.carry = pos - d;
  this.lx = x; this.ly = y; this.lp = pr; this.lt = tilt; this.n++;
};
// Draws one dab and says how far to move before the next one.
Stroker.prototype.stamp = function (x, y, pr, tilt) {
  const ctx = this.ctx, mx = this.W - x;
  let r;
  if (this.tool === 'pencil') {
    const lean = tilt > 35 ? 1 + (tilt - 35) / 55 * 2.5 : 1;       // a tilted pencil shades wider and softer
    r = Math.max(0.5, this.size * 0.5 * (0.55 + 0.6 * pr) * lean);
    const dens = (0.22 + 0.78 * pr) / Math.sqrt(lean);
    const n = Math.min(140, Math.max(1, Math.round(r * r * 0.5 + r)));
    const dot = r < 8 ? 1.2 : 1.2 + (r - 8) * 0.07, h = dot / 2;
    for (let i = 0; i < n; i++) {
      const a = this.rand() * 6.2832, q = Math.sqrt(this.rand()) * r;
      const ox = Math.cos(a) * q, oy = Math.sin(a) * q;
      ctx.globalAlpha = dens * (0.25 + 0.75 * this.rand());
      ctx.fillRect(x + ox - h, y + oy - h, dot, dot);
      if (this.mirror) ctx.fillRect(mx - ox - h, y + oy - h, dot, dot);
    }
    return Math.max(0.6, r * 0.4);
  }
  if (this.tool === 'water') {
    r = this.size * 0.5 * (0.6 + 0.6 * pr) * (0.9 + 0.2 * this.rand());
    ctx.globalAlpha = 0.6;
    ctx.drawImage(this.sprite, x - r, y - r, r * 2, r * 2);
    if (this.mirror) ctx.drawImage(this.sprite, mx - r, y - r, r * 2, r * 2);
    return Math.max(1, r * 0.14);
  }
  r = Math.max(0.4, this.size * 0.5 * (0.3 + 0.95 * pr));           // the ink pen
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
  if (this.mirror) { ctx.moveTo(mx + r, y); ctx.arc(mx, y, r, 0, 6.2832); }
  ctx.fill();
  return Math.max(0.35, r * 0.18);
};

export function mount(win, machine) {
  const h = machine.h;
  machine.setLabel('QriousArt: a sheet of paper that remembers every stroke');

  // ---------------------------------------------------------------- the drawing, in memory only
  // A stroke: { ink (index), mirror, seed, gap (ms since the last stroke ended), p: [x, y, pressure, ms since last point, tilt, ...] }
  // x and y are fractions of the paper's width and height, so the drawing survives the window changing size.
  let log = [];
  let points = 0;
  let inkAt = 0, mirror = false;
  let lastEnd = 0;
  let live = null, stroker = null, liveId = null, lastT = 0;
  let playing = false, raf = 0, clock = 0, lastFrame = 0, si = 0, pi = 0, pt = 0, inStroke = false, rStroker = null, starts = [], paused = false;

  // ---------------------------------------------------------------- the paper
  const canvas = h('canvas', { class: 'qa-paper', role: 'application', tabindex: '0', 'aria-label': 'Drawing paper. Draw with a finger, a pencil or the mouse. By keyboard, the arrow keys draw, and with Shift they move the pen without drawing.' });
  const pen = h('span', { class: 'qa-pen', 'aria-hidden': 'true' });
  const hint = h('p', { class: 'qa-hint', 'aria-hidden': 'true', text: 'Draw something here' });
  const tag = h('p', { class: 'qa-tag', 'aria-hidden': 'true', text: 'QRIOUSART · IT REMEMBERS EVERY STROKE' });
  const stage = h('div', { class: 'qa-stage' }, canvas, pen, hint, tag);
  const ctx = canvas.getContext('2d');
  let base = makeCanvas(1, 1), bctx = base.getContext('2d');   // the strokes already finished, on paper
  let buf = makeCanvas(1, 1), fctx = buf.getContext('2d');     // the stroke being drawn now
  let W = 1, H = 1, k = 1;

  // ---------------------------------------------------------------- the keys
  const inkKeys = INKS.map((ink, i) => h('button', { class: 'qa-ink', type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false', 'aria-label': ink.label, title: ink.label, style: '--ink:' + ink.colour,
    onclick: () => { inkAt = i; inkKeys.forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false')); } }));
  const mirrorKey = h('button', { class: 'qa-key', type: 'button', 'aria-pressed': 'false', text: 'Mirror',
    onclick: () => { mirror = !mirror; mirrorKey.setAttribute('aria-pressed', mirror ? 'true' : 'false'); } });
  const replayKey = h('button', { class: 'qa-key qa-go', type: 'button', text: 'Replay', disabled: true, onclick: () => replay() });
  const clearKey = h('button', { class: 'qa-key qa-soft', type: 'button', text: 'Clear', disabled: true, onclick: () => clear() });
  const said = h('p', { class: 'qa-said', role: 'status' });

  const root = h('div', { class: 'qa' },
    stage,
    h('div', { class: 'qa-keys' },
      h('div', { class: 'qa-inks', role: 'group', 'aria-label': 'Inks' }, ...inkKeys),
      mirrorKey, replayKey, clearKey),
    h('div', { class: 'qa-foot' },
      h('p', { class: 'qa-note', text: 'Nothing is saved. The drawing is gone when you pick another cartridge.' }),
      h('a', { class: 'qa-step', href: 'https://qriousart.com/', target: '_blank', rel: 'noopener', text: 'Step through to QriousArt' })),
    said);
  win.append(root);

  // ---------------------------------------------------------------- drawing it
  function show() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.drawImage(base, 0, 0);
    if (live) { const ink = INKS[live.ink]; ctx.globalAlpha = ink.alpha; ctx.globalCompositeOperation = ink.blend; ctx.drawImage(buf, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  }
  function blank() { bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.globalCompositeOperation = 'source-over'; bctx.globalAlpha = 1; bctx.fillStyle = PAPER; bctx.fillRect(0, 0, W, H); }
  // A finished stroke goes onto the paper with its ink's own strength and blend, as in qrious-art.
  function commit(ink) {
    bctx.globalAlpha = ink.alpha; bctx.globalCompositeOperation = ink.blend; bctx.drawImage(buf, 0, 0);
    bctx.globalAlpha = 1; bctx.globalCompositeOperation = 'source-over';
    fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.clearRect(0, 0, W, H);
  }
  function begin(s) {
    fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.globalAlpha = 1; fctx.clearRect(0, 0, W, H);
    return new Stroker(fctx, INKS[s.ink], s.mirror, s.seed, k, W);
  }
  function addPoint(st, s, i) { st.add(s.p[i] * W, s.p[i + 1] * H, s.p[i + 2], s.p[i + 4]); }
  // The whole drawing at once (after a resize, or when a replay is cut short).
  function renderAll() {
    blank();
    for (const s of log) { const st = begin(s); for (let i = 0; i < s.p.length; i += 5) addPoint(st, s, i); commit(INKS[s.ink]); }
    show();
  }

  // The paper is drawn at no more than twice the screen's pixels.
  function fit() {
    const r = stage.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) return;
    k = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(r.width * k), hh = Math.round(r.height * k);
    if (w === W && hh === H) return;
    if (playing) finishReplay();
    W = w; H = hh;
    canvas.width = W; canvas.height = H;
    base.width = W; base.height = H; buf.width = W; buf.height = H;
    bctx = base.getContext('2d'); fctx = buf.getContext('2d');
    if (live) { live = null; stroker = null; }
    renderAll();
  }
  const ro = new ResizeObserver(fit);
  ro.observe(stage);
  fit();

  // ---------------------------------------------------------------- a finger, a pencil or a mouse
  function where(e) {
    const r = canvas.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    let pr = 0.5;
    if (e.pointerType === 'pen') pr = e.pressure > 0 ? e.pressure : 0.5;
    else if (e.pointerType === 'touch') pr = e.pressure > 0 && e.pressure < 1 ? 0.3 + e.pressure * 0.6 : 0.6;
    const tilt = e.pointerType === 'pen' ? Math.min(90, Math.max(Math.abs(e.tiltX || 0), Math.abs(e.tiltY || 0))) : 0;
    return [x, y, pr, tilt];
  }
  function push(e) {
    if (points >= MAX_POINTS) return;
    const [x, y, pr, tilt] = where(e), now = e.timeStamp || performance.now();
    const dt = live.p.length ? Math.max(0, Math.min(1000, Math.round(now - lastT))) : 0;
    lastT = now;
    live.p.push(x, y, pr, dt, tilt);
    points++;
    stroker.add(x * W, y * H, pr, tilt);
  }
  function down(e) {
    if (liveId !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (playing) finishReplay();
    e.preventDefault();
    liveId = e.pointerId;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* fine without it */ }
    const now = e.timeStamp || performance.now();
    live = { ink: inkAt, mirror, seed: (Math.random() * 1e9) | 1, gap: log.length ? Math.max(0, Math.round(now - lastEnd)) : 0, p: [] };
    stroker = begin(live);
    push(e);
    show();
  }
  function move(e) {
    if (e.pointerId !== liveId || !live) return;
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    if (list.length) list.forEach(push); else push(e);
    show();
  }
  function up(e) {
    if (e.pointerId !== liveId) return;
    liveId = null;
    if (!live) return;
    commit(INKS[live.ink]);
    if (live.p.length) log.push(live);
    lastEnd = e.timeStamp || performance.now();
    live = null; stroker = null;
    show();
    changed();
  }
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('lostpointercapture', up);

  // The keyboard's pen: each arrow press draws a short line from where the pen is (Shift only moves it).
  const at = { x: 0.5, y: 0.5 };
  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  function placePen() { pen.style.left = (at.x * 100) + '%'; pen.style.top = (at.y * 100) + '%'; }
  function onArrow(e) {
    const way = ARROWS[e.key];
    if (!way || e.altKey || e.ctrlKey || e.metaKey || liveId !== null) return;
    e.preventDefault();
    if (playing) finishReplay();
    const from = { x: at.x, y: at.y };
    at.x = Math.min(1, Math.max(0, at.x + way[0] * 14 * k / W));
    at.y = Math.min(1, Math.max(0, at.y + way[1] * 14 * k / H));
    placePen();
    if (e.shiftKey || points >= MAX_POINTS) return;
    const s = { ink: inkAt, mirror, seed: (Math.random() * 1e9) | 1, gap: 0, p: [from.x, from.y, 0.5, 0, 0, at.x, at.y, 0.5, 60, 0] };
    const st = begin(s); addPoint(st, s, 0); addPoint(st, s, 5); commit(INKS[s.ink]);
    log.push(s); points += 2;
    show(); changed();
  }
  canvas.addEventListener('keydown', onArrow);
  placePen();

  function changed() {
    const empty = !log.length;
    hint.hidden = !empty;
    replayKey.disabled = empty; clearKey.disabled = empty;
    if (points >= MAX_POINTS) said.textContent = 'The paper is full. Clear it to draw again.';
  }

  function clear() {
    if (playing) finishReplay();
    log = []; points = 0; lastEnd = 0;
    renderAll(); changed();
    said.textContent = 'Cleared. A fresh sheet.';
  }

  // ---------------------------------------------------------------- the replay, stroke by stroke from the first line
  // The timing is qrious-art's: each stroke starts after its pause (cut short here), and each point after its own wait.
  function timeline() {
    const out = []; let t = 0;
    for (const s of log) { t += Math.min(s.gap, GAP); out.push(t); for (let i = 3; i < s.p.length; i += 5) t += s.p[i]; }
    return out;
  }
  function replay() {
    if (!log.length) return;
    cancelAnimationFrame(raf);
    starts = timeline();
    si = 0; pi = 0; clock = 0; inStroke = false; rStroker = null;
    blank(); show();
    playing = true; root.classList.add('playing');
    replayKey.textContent = 'Replaying';
    said.textContent = 'Replaying from the first line.';
    lastFrame = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function advance(target) {
    while (si < log.length) {
      const s = log[si];
      if (starts[si] > target) break;
      if (!inStroke) { rStroker = begin(s); inStroke = true; pi = 0; pt = starts[si]; }
      while (pi < s.p.length) {
        const nt = pt + s.p[pi + 3];
        if (nt > target) break;
        pt = nt; addPoint(rStroker, s, pi); pi += 5;
      }
      if (pi >= s.p.length) { commit(INKS[s.ink]); inStroke = false; si++; }
      else break;
    }
  }
  function tick(now) {
    if (!playing) return;
    clock += Math.min(250, now - lastFrame) * SPEED; lastFrame = now;
    advance(clock);
    // while a stroke is half drawn, show it over the paper with its ink's strength
    show();
    if (inStroke) { const ink = INKS[log[si].ink]; ctx.globalAlpha = ink.alpha; ctx.globalCompositeOperation = ink.blend; ctx.drawImage(buf, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    if (si >= log.length) { endReplay('The end. Every stroke, in the order it was drawn.'); return; }
    raf = requestAnimationFrame(tick);
  }
  function endReplay(line) {
    playing = false; cancelAnimationFrame(raf); root.classList.remove('playing');
    replayKey.textContent = 'Replay';
    if (line) said.textContent = line;
  }
  function finishReplay() { endReplay(''); renderAll(); }

  machine.whenHidden((isHidden) => {
    if (!playing) return;
    if (isHidden) { cancelAnimationFrame(raf); paused = true; }
    else if (paused) { paused = false; lastFrame = performance.now(); raf = requestAnimationFrame(tick); }
  });

  return {
    stop() {
      playing = false; cancelAnimationFrame(raf); ro.disconnect();
      log = []; live = null; rStroker = null; stroker = null;
      [canvas, base, buf].forEach((c) => { c.width = 0; c.height = 0; });
    }
  };
}
