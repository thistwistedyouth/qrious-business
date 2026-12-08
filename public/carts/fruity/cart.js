// C4 Qrious Fruity: a small copy of the machine. Three reels of Fruity's symbols, a lever (or Space or Enter), the reels
// stopping one by one, and a payout line in the Department's voice.
// IT CANNOT TAKE ANYTHING: no coins, no credits, no money, no near-miss words. Every pull pays out a line. Nothing is kept.
// From qrious-fruity (save 55adc6d, docs/SOURCES.md): the symbols' drawings, the fair draw and how a line pays (machine.js),
// the way a reel turns and settles, the sound (sound.js here), and some of the Department's lines (nuggets.js).
// "Step through to the real machine" asks the 18+ question first; the answer is not remembered.

import { makeSound } from './sound.js';

// The symbols, drawn as in qrious-fruity public/index.html (24 by 24, a line drawing); colours lifted for a dark window.
const SYM = {
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  star: '<path d="M12 2l2.2 6.8L21 9.5l-5.4 4.3 1.9 7.2L12 17l-5.5 4 1.9-7.2L3 9.5l6.8-.7z"/>',
  moon: '<path d="M16 3.5a8.5 8.5 0 1 0 4.5 13.4A7 7 0 0 1 16 3.5z"/>',
  lovers: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
  strength: '<path d="M3 12c0-2.8 3-4.6 5.3-2.6L15.7 15c2.3 2 5.3.2 5.3-3s-3-4.6-5.3-2.6L8.3 15C6 17 3 15.2 3 12z"/>',
  wild: '<path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10z"/>',
  gold: '<circle cx="12" cy="12" r="9.6"/><circle cx="12" cy="12" r="6.6" stroke-dasharray="2.2 1.6"/><circle cx="12" cy="12" r="2.4"/><path d="M5.6 7.4a8 8 0 0 1 3-2.6"/>',
  zero: '<ellipse cx="11.5" cy="11" rx="6" ry="8.4"/><path d="M8.6 15.6l5.8-9.2M14.4 17.2l4.4 4.6"/>'
};
const TAROT = ['sun', 'star', 'moon', 'lovers', 'strength'];
const FILLER = TAROT.concat(['wild']);
const NAMES = { sun: 'The Sun', star: 'The Star', moon: 'The Moon', lovers: 'The Lovers', strength: 'Strength', wild: 'Wild', gold: 'the gold record', zero: 'Qrious Zero' };
const KINDS = { sun: 'happy', star: 'truth', moon: 'dark', lovers: 'love', strength: 'fight' };

// The Department's lines: picked from qrious-fruity nuggets.js, leaving out every line that plays on gambling words.
const SPINNING = ['STIMULUS IN. RESPONSE PENDING.', 'REELS IN MOTION. EXPECTATIONS OPTIONAL.', 'WHIRRING WITH INTENT.', 'SHUFFLING THE CARDS. NOT YOUR FEELINGS.', 'CALIBRATING EMOTIONAL WEATHER...'];
const PAYOUT = [
  'THIS MACHINE ACCEPTS CURIOSITY ONLY. NO COINS WERE HARMED.',
  'NO MONEY IN. NO MONEY OUT. JUST STIMULUS.',
  'THE REELS DO NOT KNOW YOU. THE SONGS MIGHT.',
  'PLEASE KEEP HANDS AND FEET INSIDE THE CABINET. FEELINGS MAY ROAM FREE.',
  'THE MACHINE CHOSE FAIRLY, BEFORE THE REELS EVEN MOVED.',
  'NO STAGED ENDINGS. WHAT LANDS IS WHAT WAS DRAWN.',
  "RANDOMNESS IS THE DEPARTMENT'S MOST HONEST EMPLOYEE.",
  'CONGRATULATIONS. YOU ARE NOW SLIGHTLY MORE INTERESTING.',
  'VALUE: IMMEASURABLE. CASH VALUE: NONE.',
  'THE DEPARTMENT HAS DISPATCHED ONE (1) STIMULUS.',
  'THE REELS HAVE NO MEMORY. THAT IS THEIR GIFT TO YOU.',
  'THE DEPARTMENT DOES NOT TRACK YOU. IT BARELY TRACKS ITSELF.',
  'A SONG IS A SMALL DOOR. THE DEPARTMENT ADVISES WALKING THROUGH SLOWLY.'
];
const REST = 'A GOOD MOMENT TO STRETCH. THE MACHINE WILL WAIT.';

// fair random numbers
function rand() {
  if (window.crypto && crypto.getRandomValues) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
  return Math.random();
}
const pick = (list) => list[Math.floor(rand() * list.length)];
function shuffled(list) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// THE PROMISE, as on the real machine: the line is chosen FIRST, fairly at random, and the reels only show it.
const ODDS = { gold: 1 / 40, card: 0.70, zero: 1 / 150 };
function choose() {
  let faces;
  const r = rand();
  if (r < ODDS.gold) faces = ['gold', 'gold', 'gold'];
  else if (r < ODDS.gold + ODDS.card) {
    const g = pick(TAROT), r2 = rand(), at = Math.floor(rand() * 3);
    if (r2 < 0.6) faces = [g, g, g];
    else if (r2 < 0.9) { faces = [g, g, g]; faces[at] = 'wild'; }
    else { faces = ['wild', 'wild', 'wild']; faces[at] = g; }
  } else {
    faces = shuffled(FILLER).slice(0, 3);   // three different: a wildcard
    if (rand() < ODDS.zero / (1 - ODDS.gold - ODDS.card)) faces[Math.floor(rand() * 3)] = 'zero';
  }
  return judge(faces);
}
// How a line pays. Every line pays something.
function judge(faces) {
  const out = { faces: faces.slice(), kind: 'wildcard', card: null, three: false, zero: faces.includes('zero') };
  if (faces.every((f) => f === 'gold')) { out.kind = 'gold'; return out; }
  if (faces.some((f) => f === 'gold' || f === 'zero')) return out;
  const named = faces.filter((f) => f !== 'wild');
  if (named.length && named.every((f) => f === named[0])) { out.kind = 'card'; out.card = named[0]; out.three = named.length === 3; }
  return out;
}
function headline(out) {
  if (out.kind === 'gold') return 'THREE GOLD RECORDS. THE BIG CHIME. STILL NO MONEY.';
  if (out.kind === 'card') return NAMES[out.card].toUpperCase() + (out.three ? ', THREE IN A ROW' : ' WITH A WILD') + ': A ' + KINDS[out.card].toUpperCase() + ' SONG ON THE REAL MACHINE.';
  if (out.zero) return 'QRIOUS ZERO SIGHTED. THE DEPARTMENT IS CURIOUS ABOUT YOU.';
  return 'A WILDCARD: A SONG FROM ANY CARD.';
}

export function mount(win, machine) {
  const h = machine.h;
  const sound = makeSound();
  let busy = false, stopped = false, pulls = 0, lastLine = '';
  const timers = new Set();
  const wait = (ms) => new Promise((done) => { const id = setTimeout(() => { timers.delete(id); done(); }, ms); timers.add(id); });

  const icon = (face) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'fr-sym fr-' + face);
    s.innerHTML = SYM[face];
    return s;
  };
  const cell = (face) => h('div', { class: 'fr-cell' }, icon(face));
  const strip = (faces) => h('div', { class: 'fr-strip' }, ...faces.map(cell));

  // ------------------------------------------------------------ the cabinet
  let view = [['lovers', 'sun', 'strength'], ['wild', 'star', 'lovers'], ['strength', 'moon', 'sun']];
  const reels = [0, 1, 2].map(() => h('div', { class: 'fr-reel' }));
  const reelsBox = h('div', { class: 'fr-reels', role: 'img' }, ...reels, h('span', { class: 'fr-payline', 'aria-hidden': 'true' }));
  const arm = h('span', { class: 'fr-arm', 'aria-hidden': 'true' }, h('span', { class: 'fr-knob' }));
  const lever = h('button', { class: 'fr-lever', type: 'button', 'aria-label': 'Pull the lever', onclick: () => pull() }, arm, h('span', { class: 'fr-lever-word', 'aria-hidden': 'true', text: 'PULL' }));
  const led = h('p', { class: 'fr-led', 'aria-live': 'polite', text: 'PULL THE LEVER. EVERY PULL PAYS OUT A LINE.' });
  const muteKey = h('button', { class: 'fr-mute', type: 'button', 'aria-pressed': 'false', 'aria-label': 'Mute the sound', text: 'MUTE',
    onclick: () => { sound.mute(!sound.muted()); muteKey.setAttribute('aria-pressed', sound.muted() ? 'true' : 'false'); muteKey.classList.toggle('on', sound.muted()); } });

  // ------------------------------------------------------------ the 18+ question, before the link (nothing remembered)
  const door = h('div', { class: 'fr-door' });
  function doorClosed() {
    door.replaceChildren(h('button', { class: 'fr-step', type: 'button', text: 'Step through to the real machine', onclick: doorAsk }));
  }
  function doorAsk() {
    const yes = h('button', { class: 'fr-yes', type: 'button', text: 'Yes, I am 18 or over', onclick: () => doorSay(true) });
    door.replaceChildren(h('p', { class: 'fr-ask', text: 'The real machine is for 18 and over. Are you?' }),
      h('div', { class: 'fr-two' }, yes, h('button', { class: 'fr-no', type: 'button', text: 'No', onclick: () => doorSay(false) })));
    yes.focus();
  }
  function doorSay(adult) {
    const back = h('button', { class: 'fr-back', type: 'button', text: 'Back', onclick: () => { doorClosed(); door.querySelector('button').focus(); } });
    const link = adult
      ? h('a', { class: 'fr-go', href: 'https://qriousfruity.com/', target: '_blank', rel: 'noopener', text: 'Open qriousfruity.com' })
      : h('a', { class: 'fr-go', href: 'https://theqriouswishmachine.com/', target: '_blank', rel: 'noopener', text: 'The Wish Machine is open to everyone' });
    door.replaceChildren(h('div', { class: 'fr-two' }, link, back));
    link.focus();
  }
  doorClosed();

  const root = h('div', { class: 'fr' },
    h('p', { class: 'fr-title' }, h('span', { class: 'fr-name', text: 'QRIOUS FRUITY' }), h('span', { class: 'fr-sub', text: 'PAYS OUT IN LINES, NEVER MONEY' })),
    h('div', { class: 'fr-cab' }, reelsBox, lever),
    led,
    h('div', { class: 'fr-keys' }, muteKey, door),
    h('p', { class: 'fr-note', text: 'It cannot take anything: no coins, no credits, nothing kept.' }));
  win.append(root);
  machine.setLabel('C4 Qrious Fruity. A small fruit machine that pays out in lines, never money. Pull the lever, or press Space.');

  function rest(i) { reels[i].replaceChildren(strip(view[i])); reels[i].firstChild.children[1].classList.add('mid'); }
  function describe() { reelsBox.setAttribute('aria-label', 'Three reels showing ' + view.map((v) => NAMES[v[1]]).join(', ')); }
  [0, 1, 2].forEach(rest); describe();

  // One reel turns from what it shows now to the three faces it must show, symbols travelling downwards (as on the real machine).
  function turn(i, target, ms) {
    const reel = reels[i];
    if (machine.lessMotion() || !reel.animate) {
      reel.style.transition = 'opacity 300ms ease'; reel.style.opacity = '0';
      return wait(Math.max(300, ms * 0.6)).then(() => { view[i] = target; rest(i); reel.style.opacity = '1'; return wait(300); });
    }
    const fill = Math.max(4, Math.round(8.8 * ms / 1000) - 3);
    let faces = target.slice();
    for (let k = 0; k < fill; k++) faces.push(pick(FILLER));
    faces = faces.concat(view[i]);
    const n = faces.length, s = strip(faces);
    reel.replaceChildren(s);
    const from = -(n - 3) / n * 100, over = 0.16 / n * 100, ty = (p) => 'translateY(' + p + '%)';
    s.style.transform = ty(from);
    const anim = s.animate([
      { transform: ty(from), filter: 'blur(0px)', opacity: 1, easing: 'cubic-bezier(.55,.085,.68,.53)' },
      { transform: ty(from * 0.864), filter: 'blur(3.5px)', opacity: 0.6, offset: 0.2, easing: 'linear' },
      { transform: ty(from * 0.116), filter: 'blur(3.5px)', opacity: 0.6, offset: 0.75, easing: 'cubic-bezier(.25,.46,.45,.94)' },
      { transform: ty(over), filter: 'blur(0px)', opacity: 1, offset: 0.92, easing: 'ease-in-out' },
      { transform: ty(0), filter: 'blur(0px)', opacity: 1 }
    ], { duration: ms, fill: 'forwards' });
    return anim.finished.then(() => { anim.cancel(); view[i] = target; rest(i); }, () => {});
  }

  function lineOf(out) {
    let next = pulls > 0 && pulls % 12 === 0 ? REST : pick(PAYOUT.filter((l) => l !== lastLine));
    lastLine = next;
    return headline(out) + ' ' + next;
  }

  async function pull() {
    if (busy || stopped) return;
    busy = true; pulls += 1;
    root.classList.add('pulling');
    lever.setAttribute('aria-disabled', 'true');
    sound.pull();
    const out = choose();   // chosen first; the reels only show it
    const targets = out.faces.map((f) => [pick(FILLER), f, pick(FILLER)]);
    led.textContent = pick(SPINNING);
    reelsBox.setAttribute('aria-label', 'Three reels turning');
    const base = machine.lessMotion() ? 500 : 1000;
    await Promise.all(targets.map((t, i) => turn(i, t, base + i * 420).then(() => { if (!stopped) sound.land(); })));
    if (stopped) return;
    sound.win(out.kind === 'gold');
    describe();
    led.textContent = lineOf(out);
    root.classList.remove('pulling');
    root.classList.toggle('gold', out.kind === 'gold');
    lever.removeAttribute('aria-disabled');
    busy = false;
  }

  // Space or Enter pulls, unless a key or a link has the focus (they keep their own Space and Enter).
  function onKey(e) {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target;
    if (t && t.closest && t.closest('button, a, input, select, [role="tab"], [role="slider"], [contenteditable]')) return;
    if (t !== document.body && t !== win && !(t && root.contains(t))) return;
    e.preventDefault();
    pull();
  }
  document.addEventListener('keydown', onKey);
  machine.whenHidden((isHidden) => sound.hide(isHidden));

  return {
    stop() {
      stopped = true;
      document.removeEventListener('keydown', onKey);
      timers.forEach((id) => clearTimeout(id)); timers.clear();
      root.querySelectorAll('.fr-strip').forEach((s) => s.getAnimations && s.getAnimations().forEach((a) => a.cancel()));
      sound.close();
    }
  };
}
