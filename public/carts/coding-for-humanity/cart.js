// C3 Coding for Humanity: the question, Clive's pledge, and a stamp to press.
// PRESS THE STAMP: the pledge badge lands on the window with a thump and a small settle. Pressing again re-stamps.
// Under Less motion the badge simply appears. Nothing is kept, nothing is signed here: signing is on codingforhumanity.com.
// The badge is copied from qrious-coding assets/pledge-badge.svg (save 4377ba0, docs/SOURCES.md). The code is written new.

export function mount(win, machine) {
  const h = machine.h;
  machine.setLabel('Coding for Humanity: the pledge, and a stamp to press');

  const pad = h('div', { class: 'cfh-pad' }, h('span', { class: 'cfh-empty', text: 'The stamp goes here' }));
  const said = h('p', { class: 'cfh-said', role: 'status' });
  let stamps = 0;

  function press() {
    stamps += 1;
    const badge = h('img', { class: 'cfh-badge', src: machine.base + 'pledge-badge.svg', alt: 'Stamped: Trying to code for humanity', width: '240', height: '40' });
    pad.replaceChildren(badge);
    pad.classList.remove('thump');
    if (!machine.lessMotion()) {
      badge.classList.add('cfh-land');
      void pad.offsetWidth;   // start the window's small shake again from the top
      pad.classList.add('thump');
    } else {
      badge.classList.add('cfh-still');
    }
    said.textContent = stamps === 1 ? 'Stamped. Trying to code for humanity.' : 'Stamped again.';
    key.textContent = 'Press the stamp again';
  }

  const key = h('button', { class: 'cfh-key', type: 'button', text: 'Press the stamp', onclick: press });

  const root = h('div', { class: 'cfh' },
    h('p', { class: 'cfh-tag', text: 'CODING FOR HUMANITY · THE PLEDGE' }),
    h('h2', { class: 'cfh-ask', text: 'Would you burn a tree for this?' }),
    h('p', { class: 'cfh-pledge', text: "I pledge to use AI to make others' lives better. I will not use more energy than the problem should take to solve." }),
    pad,
    key,
    h('p', { class: 'cfh-aim' }, 'The aim is one million signatures, and no bots. ',
      h('a', { href: 'https://codingforhumanity.com/', target: '_blank', rel: 'noopener', text: 'Read it and sign at codingforhumanity.com' })),
    said);
  win.append(root);

  return { stop() { /* no sounds, timers or frames: the animations go with the window */ } };
}
