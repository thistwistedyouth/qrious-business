// The machine: the cartridge row, the window, the ticker and the plan sheet.
// It keeps nothing: no cookies, nothing stored on the device, nothing sent anywhere.
//
// WHAT A CARTRIDGE GETS (the second thing handed to mount):
//   machine.colour          the cartridge's colour
//   machine.lessMotion()    true if the visitor has asked for less motion (ask each time, it can change)
//   machine.setLabel(text)  the window's name for screen readers
//   machine.plan            add(name), remove(name), has(name), list(): the parts picked for the plan sheet
//   machine.base            the cartridge's own folder, for its pictures and sounds ('carts/fruity/')
//   machine.h(tag, attributes, ...children)   makes an element
//   machine.whenHidden(fn)  fn(true) when the page is hidden, fn(false) when it is back; taken away on stop
//
// A cartridge returns { stop() } and ends its own sounds, timers and animation frames there.
// The machine empties the window itself, so a phone never holds two cartridges.

const doc = document;
const root = doc.documentElement;
const $ = (s) => doc.querySelector(s);
const build = ($('meta[name="build"]') || {}).content || '';
const v = '?v=' + encodeURIComponent(build);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function h(tag, attrs, ...kids) {
  const el = doc.createElement(tag);
  if (attrs) {
    for (const k in attrs) {
      const val = attrs[k];
      if (val === null || val === undefined || val === false) continue;
      if (k === 'text') el.textContent = val;
      else if (k.slice(0, 2) === 'on' && typeof val === 'function') el.addEventListener(k.slice(2), val);
      else el.setAttribute(k, val === true ? '' : val);
    }
  }
  for (const kid of kids) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid);
  }
  return el;
}

async function start() {
  const [{ CARTS }, { CONFIG }] = await Promise.all([import('./carts.js' + v), import('./config.js' + v)]);

  const cabinet = $('#machine');
  const row = $('#row');
  const win = $('#window');
  const IDLE_COLOUR = '#c4b5fd';

  // ------------------------------------------------------------ the plan (in memory only, gone when the page closes)
  const picked = [];
  const plan = {
    add(name) { if (!picked.includes(name)) picked.push(name); },
    remove(name) { const i = picked.indexOf(name); if (i >= 0) picked.splice(i, 1); },
    has(name) { return picked.includes(name); },
    list() { return picked.slice(); }
  };

  // ------------------------------------------------------------ the ticker
  const tickerBox = $('#ticker');
  const tickerLine = $('#ticker-line');
  let tickerTimer = 0;
  let tickerAt = 0;
  $('#ticker-sr').textContent = CONFIG.ticker.join('. ') + '.';
  function setTicker() {
    clearInterval(tickerTimer);
    if (calm.matches) {
      // Less motion: one line at a time, changing every 6 seconds with a fade.
      tickerBox.classList.add('still');
      tickerLine.style.animationDuration = '';
      tickerLine.textContent = CONFIG.ticker[tickerAt % CONFIG.ticker.length];
      tickerTimer = setInterval(() => {
        tickerLine.classList.add('out');
        setTimeout(() => {
          tickerAt += 1;
          tickerLine.textContent = CONFIG.ticker[tickerAt % CONFIG.ticker.length];
          tickerLine.classList.remove('out');
        }, 450);
      }, 6000);
    } else {
      tickerBox.classList.remove('still');
      tickerLine.classList.remove('out');
      const run = CONFIG.ticker.join('  ·  ') + '  ·  ';
      tickerLine.textContent = run + run;
      tickerLine.style.animationDuration = Math.max(40, Math.round(tickerLine.scrollWidth / 2 / 34)) + 's';
    }
  }
  setTicker();
  calm.addEventListener('change', setTicker);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(setTicker);

  // ------------------------------------------------------------ the cartridge row (a real tab list)
  const tabs = CARTS.map((c, i) => h('button', {
    class: 'chip', type: 'button', role: 'tab', id: 'tab-' + c.id, 'aria-selected': 'false', 'aria-controls': 'window',
    tabindex: i === 0 ? '0' : '-1', style: '--c:' + c.colour + ';--i:' + i, onclick: () => pick(c.id)
  }, h('span', { class: 'chip-code', text: c.code }), h('span', { class: 'chip-name', text: c.label })));
  row.append(...tabs);
  row.addEventListener('keydown', (e) => {
    const at = tabs.indexOf(doc.activeElement);
    if (at < 0) return;
    let to = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (at + 1) % tabs.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (at + tabs.length - 1) % tabs.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = tabs.length - 1;
    if (to < 0) return;
    e.preventDefault();
    tabs[to].focus();
    tabs[to].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  function light(id) {
    const cart = CARTS.find((c) => c.id === id);
    tabs.forEach((b, i) => {
      const on = CARTS[i].id === id;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on || (!cart && i === 0) ? 0 : -1;
      if (on) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    cabinet.style.setProperty('--accent', cart ? cart.colour : IDLE_COLOUR);
    row.classList.toggle('breathe', !cart);
  }

  // ------------------------------------------------------------ the window
  let current = null;      // what the cartridge in the window gave back: { stop() }
  let currentId = '';
  let token = 0;           // goes up on every pick, so a slow cartridge cannot land after a newer one
  let sheetLink = null;    // the cartridge's own stylesheet
  let idleTimer = 0;
  const hiddenFns = [];

  doc.addEventListener('visibilitychange', () => {
    hiddenFns.forEach((fn) => { try { fn(doc.hidden); } catch (err) { /* a cartridge's own trouble */ } });
  });

  function emptyWindow() {
    if (current && typeof current.stop === 'function') { try { current.stop(); } catch (err) { /* stop anyway */ } }
    current = null;
    hiddenFns.length = 0;
    clearInterval(idleTimer);
    win.replaceChildren();
    if (sheetLink) { sheetLink.remove(); sheetLink = null; }
  }

  function notice(text) {
    win.replaceChildren(h('div', { class: 'notice' },
      h('p', { class: 'notice-tag', text: 'NOTICE FROM THE DEPARTMENT' }),
      h('p', { class: 'notice-text', text })));
  }

  function setLabel(text) { win.setAttribute('aria-label', text); }

  function setAddress(id) {
    const want = id ? '#' + id : location.pathname + location.search;
    if ((location.hash || '') !== (id ? '#' + id : '')) history.replaceState(null, '', want);
  }

  function idle() {
    token += 1;
    emptyWindow();
    currentId = '';
    light('');
    setLabel('The window. No cartridge is in.');
    const line = h('p', { class: 'idle-line' });
    let at = 0;
    const show = () => { const c = CARTS[at % CARTS.length]; line.textContent = c.code + ' ' + c.label + ': ' + c.summary; };
    show();
    win.append(h('div', { class: 'idle' },
      h('p', { class: 'idle-big', text: 'INSERT A CARTRIDGE' }),
      line,
      h('p', { class: 'idle-hint', text: 'Pick one from the row above.' })));
    idleTimer = setInterval(() => {
      if (doc.hidden) return;
      line.classList.add('out');
      setTimeout(() => { at += 1; show(); line.classList.remove('out'); }, 450);
    }, 4500);
  }

  function loadSheet(href) {
    return new Promise((done) => {
      const link = h('link', { rel: 'stylesheet', href });
      link.addEventListener('load', () => done(link));
      link.addEventListener('error', () => done(link));
      doc.head.append(link);
    });
  }

  async function pick(id) {
    const cart = CARTS.find((c) => c.id === id);
    if (!cart) { idle(); setAddress(''); return; }
    if (id === currentId && current) return;
    token += 1;
    const mine = token;
    emptyWindow();
    currentId = id;
    light(id);
    setAddress(id);
    setLabel(cart.code + ' ' + cart.label);
    if (!cart.ready) { notice('This cartridge is still being wired. Try another.'); return; }
    notice('Loading ' + cart.label + '. One moment.');
    try {
      const base = 'carts/' + cart.id + '/';
      const jobs = [import('./' + base + 'cart.js' + v)];
      if (cart.css) jobs.push(loadSheet(base + 'cart.css' + v));
      const [mod, link] = await Promise.all(jobs);
      if (mine !== token) { if (link) link.remove(); return; }
      sheetLink = link || null;
      win.replaceChildren();
      const machine = {
        colour: cart.colour,
        lessMotion: () => calm.matches,
        setLabel,
        plan,
        base,
        h,
        whenHidden: (fn) => { hiddenFns.push(fn); }
      };
      current = mod.mount(win, machine) || {};
    } catch (err) {
      if (mine !== token) return;
      emptyWindow();
      notice('This cartridge would not load. Blow on it, then pick it again.');
      currentId = '';
    }
  }

  function fromAddress() {
    const id = decodeURIComponent((location.hash || '').slice(1));
    if (CARTS.some((c) => c.id === id)) pick(id); else idle();
  }
  addEventListener('hashchange', fromAddress);

  // ------------------------------------------------------------ the plan sheet (behind the coin slot)
  const sheet = $('#plan');
  const offers = $('#plan-offers');
  CONFIG.offers.forEach((o) => {
    offers.append(h('li', null,
      h('span', { class: 'offer-name', text: o.name }),
      h('span', { class: 'offer-price' + (o.price ? '' : ' ask'), text: o.price || 'Ask on the call' }),
      o.note ? h('span', { class: 'offer-note', text: o.note }) : null));
  });
  const book = $('#plan-book');
  if (CONFIG.bookingUrl) {
    book.append(h('a', { class: 'book-key', href: CONFIG.bookingUrl, text: 'Book a planning call' }));
  } else {
    book.append(
      h('button', { class: 'book-key off', type: 'button', disabled: true, text: 'Booking opens soon' }),
      h('p', { class: 'small' }, 'Until then, find Clive at ', h('a', { href: 'https://qriouscoding.com/', text: 'qriouscoding.com' }), '.'));
  }

  function openSheet() {
    const list = plan.list();
    $('#plan-picked').textContent = list.length
      ? list.join('; ') + '. Mention these on the call.'
      : 'Nothing picked yet. The parts you pick in C6 Template ROMs are listed here.';
    sheet.classList.remove('closing');
    if (typeof sheet.showModal === 'function') sheet.showModal(); else sheet.setAttribute('open', '');
  }
  function closeSheet() {
    if (!sheet.open || sheet.classList.contains('closing')) return;
    sheet.classList.add('closing');
    setTimeout(() => {
      sheet.classList.remove('closing');
      if (typeof sheet.close === 'function') sheet.close(); else sheet.removeAttribute('open');
    }, calm.matches ? 0 : 300);
  }
  $('#slot').addEventListener('click', openSheet);
  $('#plan-close').addEventListener('click', closeSheet);
  sheet.addEventListener('cancel', (e) => { e.preventDefault(); closeSheet(); });   // Escape
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });  // a tap outside it

  // ------------------------------------------------------------ go
  const plain = $('#plain');
  if (plain) plain.remove();
  fromAddress();
}

start().catch(() => { root.className = ''; });   // if the machine cannot start, the plain page shows
