// C6 Template ROMs: the parts shelf as a stack of ROM chips that scrolls (the one box in this cartridge that scrolls).
// Tap a lit chip to put it IN YOUR PLAN, tap again to take it out. The plan sheet (behind the coin slot) lists them.
// Dark chips are not pickable yet. Nothing is kept or sent: the picks live in the page's memory and go when it closes.
// The list is roms.js, copied from qrious-coding content/door/parts.md (docs/SOURCES.md). The code is written new.

import { ROMS, SHELF_DATE } from './roms.js';

export function mount(win, machine) {
  const h = machine.h;
  machine.setLabel('Template ROMs: the parts Clive can build into your project');

  const count = h('span', { class: 'rm-count' });
  const said = h('p', { class: 'rm-said', role: 'status' });

  function tally() {
    const n = ROMS.filter((r) => r.lit && machine.plan.has(r.name)).length;
    count.textContent = n + ' PICKED';
    return n;
  }

  const chips = ROMS.map((r) => {
    const words = h('span', { class: 'rm-words' }, h('span', { class: 'rm-name', text: r.name }), h('span', { class: 'rm-kind', text: r.kind + ' · ' + r.from }));
    if (!r.lit) {
      return h('li', { class: 'rm-item' }, h('div', { class: 'rm-chip rm-dark' }, words, h('span', { class: 'rm-tag', text: 'NOT YET' })));
    }
    const tag = h('span', { class: 'rm-tag', 'aria-hidden': 'true' });
    const chip = h('button', { class: 'rm-chip rm-lit', type: 'button' }, words, tag);
    function paint() {
      const on = machine.plan.has(r.name);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      tag.textContent = on ? 'IN YOUR PLAN' : 'PICK';
    }
    chip.addEventListener('click', () => {
      if (machine.plan.has(r.name)) { machine.plan.remove(r.name); said.textContent = r.name + ' taken out of your plan. ' + tally() + ' picked.'; }
      else { machine.plan.add(r.name); said.textContent = r.name + ' is in your plan. ' + tally() + ' picked.'; }
      paint();
    });
    paint();
    return h('li', { class: 'rm-item' }, chip);
  });

  const root = h('div', { class: 'rm' },
    h('div', { class: 'rm-head' },
      h('p', { class: 'rm-top' }, h('span', { class: 'rm-title', text: 'TEMPLATE ROMS · THE PARTS SHELF' }), count),
      h('p', { class: 'rm-line', text: 'Lit ones Clive can build into your project: tap to put them in your plan. Dark ones are not ready yet.' })),
    h('ul', { class: 'rm-stack', 'aria-label': 'The parts shelf, as at ' + SHELF_DATE }, ...chips),
    h('p', { class: 'rm-foot', text: 'Your picks show on the plan sheet behind the coin slot. Nothing is kept: they go when the page closes. Shelf as at ' + SHELF_DATE + '.' }),
    said);
  tally();
  win.append(root);

  return { stop() { /* nothing running: the machine empties the window, the plan stays on the sheet */ } };
}
