// C5 Your business: one sample site that changes its look, and ideas for how Clive could help.
// The businesses and ideas are invented examples, copied from the approved sketch (docs/mock/Cartridges.dc.html, the BIZ list).
// Nothing is kept or sent. Written new for this machine.

const LOOKS = [['neon', 'Neon'], ['paper', 'Paper'], ['gallery', 'Gallery'], ['bold', 'Bold']];

const BIZ = [
  { id: 'cafe', code: 'A1', label: 'Café', word: 'café', name: 'The Corner Cup', tagline: 'Coffee, cake and a seat by the window.', line: 'Open early. Closed when the cake runs out.', cta: "See today's menu", tiles: ['Menu', 'Book a table', 'Find us'], ideas: [
    ['A menu that follows the weather', 'Rain outside? The front page leads with soup and hot chocolate.'],
    ['A loyalty card that is a little game', 'Spin after the tenth coffee. Every spin wins something small.'],
    ['Book the back room in two taps', 'For groups, clubs and first dates.'],
    ["Today's bake, posted from the counter", 'One photo from the phone and the front page changes.'],
    ['A quiz night that runs itself', 'Questions, teams and scores on the screen behind the till.'],
    ["Regulars' words, shown with their yes", 'Real lines from real customers, collected and kept.']] },
  { id: 'shop', code: 'A2', label: 'Maker', word: 'handmade', name: 'Thread & Grain', tagline: 'Handmade, one at a time.', line: 'Small batches from a back-room workshop.', cta: 'Shop the new batch', tiles: ['New in', 'Commissions', 'The making'], ideas: [
    ['A shop window that turns at night', 'After dark the page dims and shows one piece under a spotlight.'],
    ['A commission builder', 'Pick the wood, size and finish and watch it change as you choose.'],
    ['A one-page shop you own', 'No marketplace fees. Built in a day or two.'],
    ['A story card in every parcel', 'Scan it and see your piece being made.'],
    ['A wish list that tells you what to make', 'Customers wish for a piece; you see what to make next.'],
    ['A diary from the bench', 'Short posts from the workshop, one photo each.']] },
  { id: 'band', code: 'A3', label: 'Band', word: 'music', name: 'Low Tide Radio', tagline: 'New single out Friday.', line: 'Indie from the bottom of the hill.', cta: 'Play the single', tiles: ['Listen', 'Gigs', 'Merch'], ideas: [
    ['Lyrics that fly with the song', 'Your words in time with the music, in your own look.'],
    ['Fans spin for a B-side', 'A small machine that pays out in songs, never money.'],
    ['A link page that looks like you', 'Not a template. One page with your sound in it.'],
    ['A visualiser for your live screen', 'Words and colour that move with the set.'],
    ['Setlist voting before the show', 'Fans pick the encore the week before.'],
    ['A gig map that glows', 'Every show you have played, lit up.']] },
  { id: 'coach', code: 'B1', label: 'Coach', word: 'change', name: 'Steady Steps Coaching', tagline: 'Small changes that stay.', line: 'One-to-one sessions, online or in person.', cta: 'Book a first chat', tiles: ['How it works', 'Sessions', 'Free guides'], ideas: [
    ['Your best advice as swipe books', 'One thought to a page, read on a phone in a minute.'],
    ['A daily card for your clients', 'Make a wish, get a card, come back tomorrow.'],
    ['A first chat that asks the right things', 'Three gentle questions before you meet.'],
    ['Courses in small pieces', 'A lesson a day, finished more often than started.'],
    ['A progress page clients keep', 'Kept on their own phone, not on your server.'],
    ['A podcast shelf', 'Every episode, sorted by what it helps with.']] },
  { id: 'trade', code: 'B2', label: 'Trade', word: 'craft', name: 'Hartley & Son Joinery', tagline: 'Kitchens, stairs and doors that close.', line: 'Local, insured, and on time.', cta: 'Get a quote', tiles: ['Our work', 'Quotes', 'Contact'], ideas: [
    ['A quote request with photos', 'Snap the job, add a line, send. You price it from the van.'],
    ['Before and after, side by side', 'Drag across the picture and watch the job finish.'],
    ['Free weeks, shown plainly', 'Customers see when you can start before they ask.'],
    ['A page that works on one bar', 'Light enough to load in a field.'],
    ['The van that opens your work', 'A code on the van goes straight to your best jobs.'],
    ['A map of jobs round the town', 'Proof you are local, without a word of boasting.']] },
  { id: 'community', code: 'B3', label: 'Group', word: 'together', name: 'Hill Street Kitchen', tagline: 'Cook together. Eat together.', line: 'Free meals on Tuesdays. Volunteers welcome.', cta: 'Volunteer with us', tiles: ['This week', 'Volunteer', 'Donate'], ideas: [
    ['A rota volunteers fill themselves', 'Pick a slot, get a reminder, swap if life happens.'],
    ['An honest donation meter', 'What came in, what it bought, what is still needed.'],
    ['Posters made in a minute', 'Type the event and get a poster to print or share.'],
    ['A recipe book you swipe', 'Every Tuesday dish, one card each.'],
    ['A pledge wall', 'People sign what they will give: time, food or skills.'],
    ['Photos from every Tuesday', 'Shared with the yes of the people in them.']] }
];

export function mount(win, machine) {
  const h = machine.h;
  let look = 'neon';
  let biz = BIZ[0];
  let mode = 'site';   // 'site' or 'ideas'
  let round = 0;

  const stage = h('div', { class: 'yb-stage', 'aria-live': 'polite' });

  const lookKeys = LOOKS.map(([id, label]) => h('button', { class: 'yb-look', type: 'button', 'aria-pressed': 'false', text: label,
    onclick: () => { look = id; mode = 'site'; draw(false); } }));
  const bizKeys = BIZ.map((b) => h('button', { class: 'yb-key', type: 'button', 'aria-pressed': 'false',
    onclick: () => { biz = b; round = 0; draw(true); } },
    h('span', { class: 'yb-key-code', 'aria-hidden': 'true', text: b.code }), h('span', { text: b.label })));
  const siteKey = h('button', { class: 'yb-act', type: 'button', text: 'Show the site', onclick: () => { mode = 'site'; draw(true); } });
  const ideasKey = h('button', { class: 'yb-act yb-go', type: 'button', text: 'Generate ideas',
    onclick: () => { if (mode === 'ideas') round += 1; mode = 'ideas'; draw(true); } });

  const root = h('div', { class: 'yb' },
    stage,
    h('div', { class: 'yb-looks', role: 'group', 'aria-label': 'The look' }, h('span', { class: 'yb-label', 'aria-hidden': 'true', text: 'LOOK' }), ...lookKeys),
    h('div', { class: 'yb-keys', role: 'group', 'aria-label': 'The kind of business' }, ...bizKeys),
    h('div', { class: 'yb-acts' }, siteKey, ideasKey),
    h('p', { class: 'yb-note', text: 'Sample businesses, made up to show the idea. Nothing here is kept or sent.' }));

  let site = null;   // the sample site stays in the window while only its look changes, so the colours can glide

  function buildSite() {
    return h('div', { class: 'yb-site yb-swap', 'data-look': look, role: 'group' },
      h('div', { class: 'yb-bar' }, h('span', { text: biz.name }), h('span', { class: 'yb-menu', text: 'Menu' })),
      h('p', { class: 'yb-tagline', text: biz.tagline }),
      h('p', { class: 'yb-line', text: biz.line }),
      h('span', { class: 'yb-cta', text: biz.cta }),
      h('div', { class: 'yb-tiles' }, ...biz.tiles.map((t) => h('span', { class: 'yb-tile', text: t }))));
  }

  function buildIdeas() {
    const words = (biz.word + ' · ').repeat(8);
    const start = (round % 2) * 3;
    return h('div', { class: 'yb-ideas yb-swap' },
      h('div', { class: 'yb-drift', 'aria-hidden': 'true' },
        h('div', { class: 'yb-row yb-r1', text: words }), h('div', { class: 'yb-row yb-r2', text: words }), h('div', { class: 'yb-row yb-r3', text: words })),
      h('div', { class: 'yb-cards' },
        h('p', { class: 'yb-head', text: 'HOW WE COULD HELP · ' + biz.label.toUpperCase() }),
        ...biz.ideas.slice(start, start + 3).map((idea, i) => h('div', { class: 'yb-card', style: '--d:' + (0.1 + i * 0.18) + 's' },
          h('p', { class: 'yb-card-title', text: idea[0] }), h('p', { class: 'yb-card-line', text: idea[1] })))));
  }

  // rebuild: true when the words change (a new business, or the ideas); false when only the look changes.
  function draw(rebuild) {
    lookKeys.forEach((k, i) => k.setAttribute('aria-pressed', LOOKS[i][0] === look && mode === 'site' ? 'true' : 'false'));
    bizKeys.forEach((k, i) => k.setAttribute('aria-pressed', BIZ[i] === biz ? 'true' : 'false'));
    ideasKey.textContent = mode === 'ideas' ? 'Three more ideas' : 'Generate ideas';
    const lookName = LOOKS.find((l) => l[0] === look)[1];
    if (mode === 'site') {
      if (rebuild || !site || !site.isConnected) { site = buildSite(); stage.replaceChildren(site); }
      site.setAttribute('data-look', look);
      site.setAttribute('aria-label', 'A sample site for ' + biz.name + ', in the ' + lookName + ' look');
      machine.setLabel('C5 Your business. A sample site for ' + biz.name + ', in the ' + lookName + ' look.');
    } else {
      site = null;
      stage.replaceChildren(buildIdeas());
      machine.setLabel('C5 Your business. Three ideas for a ' + biz.label.toLowerCase() + '.');
    }
  }

  draw(true);
  win.append(root);

  return { stop() { /* no sounds, timers or frames to end: the machine empties the window */ } };
}
