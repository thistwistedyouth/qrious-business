// The cartridge list, in the order they sit in the row.
// To add a cartridge: one new folder public/carts/<id>/ holding cart.js, and one new line here. Nothing else changes.
//
// id       the folder's name, and the name in the address (/#fruity)
// code     the chip's code (C1, C2 ...)
// label    the chip's name
// colour   the cartridge's colour: its chip, the window's border and glow
// summary  one line, shown on the idle screen
// link     the real project's address, or '' if it has none
// ready    false until the cartridge is built: the window then shows a Department notice
// css      true if the folder has a cart.css (the machine loads it before mounting, and takes it away after)
//
// cart.js is a module with one export, mount(windowElement, machine), which returns { stop() }.
// What machine gives a cartridge is listed at the top of machine.js.

export const CARTS = [
  { id: 'fly-by-words', code: 'C1', label: 'Fly By Words', colour: '#a78bfa', summary: 'Songs, with their words flying in time.', link: 'https://flybywords.com/', ready: true, css: true },
  { id: 'qriousart', code: 'C2', label: 'QriousArt', colour: '#fb923c', summary: 'A drawing that replays itself, stroke by stroke.', link: 'https://qriousart.com/', ready: true, css: true },
  { id: 'coding-for-humanity', code: 'C3', label: 'Coding for Humanity', colour: '#f0b44c', summary: 'A pledge, and a stamp to press.', link: 'https://codingforhumanity.com/', ready: true, css: true },
  { id: 'fruity', code: 'C4', label: 'Qrious Fruity', colour: '#f472b6', summary: 'A fruit machine that cannot take anything.', link: 'https://qriousfruity.com/', ready: true, css: true },
  { id: 'your-business', code: 'C5', label: 'Your business', colour: '#5eead4', summary: 'A site that changes its look, and ideas for your business.', link: '', ready: true, css: true },
  { id: 'roms', code: 'C6', label: 'Template ROMs', colour: '#4ade80', summary: 'The parts Clive can build into your project.', link: '', ready: true, css: true }
];
