// Not built yet (ready: false in public/carts.js), so the machine shows its own notice and never loads this file.
// The leg that builds this cartridge replaces it with the real mount.
export function mount(win, machine) {
  win.append(machine.h('p', { class: 'notice-text', text: 'This cartridge is still being wired. Try another.' }));
  return { stop() {} };
}
