// The settings and words Clive may change. One place for each.
// The plain page in index.html (shown with scripts off) repeats the prices: change them there too.

export const CONFIG = {
  // The TidyCal link for "Book a planning call". Empty until Clive gives it: the key then reads "Booking opens soon".
  bookingUrl: '',

  // What Clive offers. price: '' shows "Ask on the call", never a made-up figure.
  offers: [
    { name: 'Planning consultation', price: '', note: 'An online interview, then the pictures. Keep the plan, or hand it over for a build.' },
    { name: 'Website, built in a day or two', price: 'from £400', note: 'Client-editable and yours to own.' },
    { name: 'Hosting', price: '£100 a year', note: '' },
    { name: 'Hire Clive as your project developer', price: '', note: '' },
    { name: 'Mentoring', price: '£60 an hour', note: '' }
  ],

  // The ticker's advisories, in the Department's voice (docs/PLAN.md section 7).
  ticker: [
    'NOTICE: A GOOD IDEA LEFT IN A DRAWER EARNS NO INTEREST',
    'ADVISORY: INSERT ONE CARTRIDGE AT A TIME FOR BEST RESULTS',
    'MEMO: SMALL BUSINESSES DESERVE BIG WINDOWS',
    'ADVISORY: YOUR CUSTOMERS ARE ALREADY LOOKING. GIVE THEM SOMEWHERE TO LAND',
    'NOTICE: THIS MACHINE CANNOT TAKE ANYTHING. IT CAN ONLY SHOW YOU THINGS',
    'BILLBOARD: THERAPISTS, THERAPY WEB DESIGNS IS NEXT DOOR'
  ]
};
