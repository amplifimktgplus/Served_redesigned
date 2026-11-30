// src/content.mjs: site facts and new-page copy.
// Venue facts come from src/data/venues.json (extracted from the capture by tools/extract.mjs).
// Captured copy is marked CAPTURED; everything else is new glue or new-page copy written for Served.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const vj = JSON.parse(readFileSync(join(HERE, 'data/venues.json'), 'utf8'));
export const IMAGES = JSON.parse(readFileSync(join(HERE, 'data/images.json'), 'utf8'));
// the official logo, traced from the supplied art by tools/logo.py: the S, the joined letters, the full stop
export const LOGO = JSON.parse(readFileSync(join(HERE, 'data/logo.json'), 'utf8'));
const CREDITS_ALL = JSON.parse(readFileSync(join(HERE, '../refs/commons/credits.json'), 'utf8'));
// Sample listings (user, 27 Nov 2026): real Metro Manila venues that are not on Served, added so the demo directory is
// not empty. Their facts come from each venue's own site, the press and OpenStreetMap, with an estimate from comparable
// venues where nothing is published; docs/SAMPLE-LISTINGS.md gives every fact's source or basis. Tagged "Sample".
const sj = JSON.parse(readFileSync(join(HERE, 'data/sample-venues.json'), 'utf8'));
export const CAPTURED_ON = vj.capturedOn;

export const SITE = {
  name: 'Served.',
  url: 'https://amplifimktgplus.github.io/Served_redesigned/',
  email: 'contact@served.ph', // CAPTURED
  hours: 'Monday to Saturday, 9am to 6pm', // CAPTURED (contact page)
  reply: 'We usually reply within one working day.', // CAPTURED
  tagline: 'Every court. One tap away.', // CAPTURED (hero kicker)
  blurb: 'Served puts every court in one place, with live availability and instant booking. No calls, no waiting, no guesswork. Find your court, lock your slot, and show up ready to play.', // CAPTURED (footer)
  feeRate: 0.05, // CAPTURED (pricing: 5% service fee)
  serviceMin: 25, // decided 30 Nov 2026: Served's 5% service fee is at least ₱25 a booking
  // Payment fee: a separate line that covers what PayMongo charges, so PayMongo never comes out of Served's service fee
  // (decided 30 Nov 2026). PayMongo's published fees (paymongo.com/pricing, VAT-exclusive, checked 30 Nov 2026), plus 12%
  // VAT on them: p = share of the amount charged, k = a fixed peso amount, min = a peso floor. Bank (direct online banking)
  // is published as "0.71% or ₱13.39" and is taken here as whichever is higher. Payment splitting is priced by PayMongo
  // on request, so it is not in these figures yet.
  payVat: 1.12,
  payFees: { gcash: { name: 'GCash', p: 0.0223 }, maya: { name: 'Maya', p: 0.0179 }, qrph: { name: 'QR Ph', p: 0.0134 }, card: { name: 'Card', p: 0.03125, k: 13.39 }, bank: { name: 'Bank', p: 0.0071, min: 13.39 } },
  maxHours: null, // the current site caps a court at 4 hours; the client lifted the cap (27 Nov 2026): any hours, or the whole day
};

// ---------- sports ----------
export const SPORTS = [
  { slug: 'pickleball', name: 'Pickleball', live: true, tone: 'heat', icon: 'pickleball', img: 'rallyx-paddles-court',
    line: 'Paddles up.', kicker: 'The game everyone is picking up',
    intro: 'A paddle, a plastic ball and a kitchen you cannot volley in. Easy to learn in one session, hard to put down after. Doubles is where the noise is.',
    bring: ['Paddle (or rent one where the venue offers equipment rental)', 'Court shoes with lateral grip', 'Water, and a fourth player'] },
  { slug: 'tennis', name: 'Tennis', live: true, tone: 'cream', icon: 'tennis', img: 'rallyx-tennis-player', card: 'card-tennis',
    line: 'First serve.', kicker: 'Hard courts and clay',
    intro: 'The classic. Club courts in Alabang, clay on campus in Diliman. Book an hour to rally, or block out a full match.',
    bring: ['Racket and a fresh can of balls', 'Clay-friendly shoes for clay courts', 'A towel for the changeover'] },
  { slug: 'badminton', name: 'Badminton', live: true, tone: 'aqua', icon: 'badminton', img: 'sport-badminton', card: 'card-badminton',
    line: 'Smash hour.', kicker: 'Indoor wood floors',
    intro: 'Indoor wood courts, high ceilings and the fastest racket sport there is. Built for quick games after work and regular group sessions.',
    bring: ['Racket and shuttles', 'Non-marking indoor shoes', 'Your regular group, or a new one'] },
  { slug: 'basketball', name: 'Basketball', live: false, tone: 'rust', icon: 'basketball', img: 'sport-basketball',
    line: 'Next up.', kicker: 'Coming to Served.',
    intro: 'Covered courts, barangay runs, weekend leagues. Basketball is not bookable on Served yet. It is on the roadmap.' },
  { slug: 'padel', name: 'Padel', live: false, tone: 'cream', icon: 'padel', img: null,
    line: 'On our radar.', kicker: 'Coming to Served.',
    intro: 'Walls in play, doubles only. Padel is not bookable on Served yet. Venue owners with padel courts can tell us they are ready.' },
];

// Batangas (Nasugbu and its one venue, Pico de Loro) is off the site for now (client, 27 Nov 2026). Its data stays
// here, so taking it off this list brings the city page, the venue and its collection back.
const PAUSED = { cities: ['nasugbu'], venues: ['pico-de-loro-badminton-court'] };

// ---------- cities (approximate centroids, used for the stylised map and "near me" distances) ----------
const ALL_CITIES = [
  // The intros say what the city's listed venues are, staging venues and sample listings alike (27 Nov 2026).
  { slug: 'taguig', name: 'Taguig', area: 'BGC and around', img: 'city-taguig', lat: 14.5509, lng: 121.0503,
    intro: 'Pickleball in BGC and beyond, an 18-court badminton and pickleball hall on Pedro Cayetano Boulevard, and a club open until 4 AM.' },
  // Makati, Mandaluyong and Manila arrived with the sample listings (27 Nov 2026); San Juan had no venue that could be verified
  { slug: 'makati', name: 'Makati', area: 'Chino Roces to Ayala', img: 'city-makati', lat: 14.5547, lng: 121.0244,
    intro: 'A 12-court badminton hall on Chino Roces Avenue, pickleball from Pasong Tirad to One Ayala, and ball-machine practice courts in San Antonio.' },
  { slug: 'pasig', name: 'Pasig', area: 'Ortigas to Kapitolyo', img: 'city-pasig', lat: 14.5866, lng: 121.0614,
    intro: 'From Ortigas Center to Kapitolyo and Pinagbuhatan: badminton between meetings, pickleball after work, and one club open around the clock.' },
  { slug: 'mandaluyong', name: 'Mandaluyong', area: 'Shaw and Ortigas', img: 'city-mandaluyong', lat: 14.5794, lng: 121.0359,
    intro: 'Rooftop pickleball at SM Center Shaw and a tennis simulator studio at The Podium in Ortigas Center.' },
  { slug: 'manila', name: 'Manila', area: 'Malate', img: 'city-manila', lat: 14.5995, lng: 120.9842,
    intro: 'Tennis at the Rizal Memorial Sports Complex and indoor pickleball on Adriatico, both in Malate.' },
  { slug: 'quezon-city', name: 'Quezon City', area: 'Diliman to New Manila', img: 'city-quezon-city', lat: 14.6537, lng: 121.0687,
    intro: 'Clay courts on campus in Diliman, indoor pickleball in New Manila, and a city-run sports complex on Roces Avenue.' },
  { slug: 'marikina', name: 'Marikina', area: 'FVR Road and around', img: 'city-marikina', lat: 14.6507, lng: 121.1029,
    intro: 'Covered and indoor pickleball courts across Marikina, one of them open around the clock.' },
  { slug: 'muntinlupa', name: 'Muntinlupa', area: 'Alabang to Tunasan', img: 'city-muntinlupa', lat: 14.4231, lng: 121.0300,
    intro: 'Tennis in Alabang, pickleball at The Terminal, and indoor courts at SM Center Muntinlupa.' },
  { slug: 'nasugbu', name: 'Nasugbu', area: 'Pico de Loro, Batangas', img: 'city-nasugbu', lat: 14.2050, lng: 120.6120,
    intro: 'Indoor wood courts at Pico de Loro, for the weekend you take your game out of the city.' },
];
const LIVE_CITIES = ALL_CITIES.filter((c) => !PAUSED.cities.includes(c.slug));
// photo credits (and the gallery built from them) leave out the photos of a paused city
export const CREDITS = CREDITS_ALL.filter((c) => !ALL_CITIES.some((x) => PAUSED.cities.includes(x.slug) && x.img === c.file));

// ---------- venues ----------
const SPORT_IMG = {
  'bgc-turf-pickleball-hub': ['live-pickleball', 'city-taguig'],
  'vantage-pickleball-marikina': ['live-pickleball', 'city-marikina'],
  'alabang-tennis-club': ['live-tennis', 'city-muntinlupa'],
  'pico-de-loro-badminton-court': ['live-badminton', 'city-nasugbu'],
  'ortigas-smash-badminton': ['live-badminton', 'city-pasig'],
  'up-diliman-tennis-court': ['live-tennis', 'place-up-diliman'],
};
const STAGING = vj.venues.filter((v) => !v.test && !PAUSED.venues.includes(v.slug)).map((v) => {
  const city = LIVE_CITIES.find((c) => c.name === v.city);
  const sport = SPORTS.find((s) => s.name === v.sport);
  const [img, place] = SPORT_IMG[v.slug];
  return { ...v, citySlug: city.slug, sportSlug: sport.slug, tone: sport.tone, img, place, lat: city.lat, lng: city.lng, bookable: true };
});
export const TEST_VENUES = vj.venues.filter((v) => v.test).map((v) => v.slug);
// every day the capture shows open; Rally X and the sample listings book on the same days
const OPEN_DAYS = [...new Set(STAGING.flatMap((v) => v.open))].sort();

// ---------- sample listings (see the note at the top) ----------
// Photos are representative (Wikimedia Commons, and the current site's own court photos), turned over within each sport.
const SAMPLE_PHOTOS = {
  Pickleball: ['sport-pickleball-1', 'sport-pickleball-2', 'sport-pickleball-3', 'sport-pickleball-4', 'live-pickleball'],
  Tennis: ['sport-tennis', 'sport-tennis-2', 'sport-tennis-3', 'sport-tennis-4', 'live-tennis'],
  Badminton: ['sport-badminton', 'sport-badminton-2', 'sport-badminton-3', 'sport-badminton-4', 'live-badminton'],
};
const hm = (t) => { const [h, m = 0] = String(t).split(':').map(Number); return h + m / 60; };
const span = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
// the hours a court can start, from opening to the last full hour before closing. A venue open past midnight also has
// the small hours of every day (its night carried over), so 7 AM to 4 AM books 12 to 3 AM and 7 to 11 PM.
const startHours = ([open, close]) => {
  const o = Math.ceil(hm(open)), c = hm(close);
  if (c === 24 || (c === 0 && o === 0)) return span(o, 24);
  if (c <= hm(open)) return [...span(0, Math.floor(c)), ...span(o, 24)];
  return span(o, Math.floor(c));
};
// a time-of-day window from one hour up to another; it may run past midnight (from 16 until 4)
const inWindow = (h, from = 0, until = 24) => (from <= until ? h >= from && h < until : h >= from || h < until);
// Public holidays in the booking window, for venues that charge a holiday rate: Proclamation No. 1006 (s. 2025) for 2026,
// No. 1427 (s. 2026) for 2027. 25 Feb 2027 is a special working day, so it is not here.
const HOLIDAYS = ['2026-11-30', '2026-12-08', '2026-12-24', '2026-12-25', '2026-12-30', '2026-12-31', '2027-01-01', '2027-02-06'];
const HOLIDAYS_THROUGH = '2027-02-28';
const clock = (t) => { const x = hm(t); if (x === 0 || x === 24) return 'midnight'; const h = Math.floor(x), m = Math.round((x % 1) * 60); return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`; };
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// a venue open only some days: "Monday to Friday", "Thursday to Monday" (the run may wrap past Saturday), else a list
const daysText = (days) => {
  const on = new Set(days); const start = [0, 1, 2, 3, 4, 5, 6].find((d) => on.has(d) && !on.has((d + 6) % 7));
  const run = []; for (let d = start; on.has(d) && run.length < 7; d = (d + 1) % 7) run.push(d);
  return run.length === on.size ? `${DAY[run[0]]} to ${DAY[run.at(-1)]}` : [...on].sort().map((d) => DAY[d]).join(', ');
};
const hoursText = ([open, close], days) => (hm(open) === 0 && [0, 24].includes(hm(close)) ? 'Open 24 hours' : `${clock(open)} to ${clock(close)}`) + (days ? `, ${daysText(days)}` : '');
// the weekday of a "YYYY-MM-DD" day in Manila
const weekday = (iso) => new Date(`${iso}T12:00:00+08:00`).getUTCDay();
const SAMPLES = sj.venues.map((s, i) => {
  const city = LIVE_CITIES.find((c) => c.name === s.city);
  const sport = SPORTS.find((x) => x.name === s.sport);
  if (!city || !sport) throw new Error(`sample listing "${s.slug}": unknown city "${s.city}" or sport "${s.sport}"`);
  const photos = SAMPLE_PHOTOS[s.sport].filter((p) => IMAGES[p]);
  const turn = sj.venues.slice(0, i).filter((x) => x.sport === s.sport).length;
  const hours = startHours(s.bookHours || s.hours); // court-rental hours where they are narrower than the opening hours
  const multi = s.bySport && Object.keys(s.bySport).length > 1;
  const courts = multi
    ? Object.entries(s.bySport).flatMap(([sp, n]) => Array.from({ length: n }, (_, k) => ({ id: `${sp.slice(0, 1).toLowerCase()}${k + 1}`, name: `${sp} ${k + 1}`, sport: sp })))
    : Array.from({ length: s.courts }, (_, k) => ({ id: `c${k + 1}`, name: `Court ${k + 1}` }));
  const rates = Object.fromEntries(hours.map((h) => [h, s.peak && inWindow(h, s.peak.from, s.peak.until ?? 24) ? { rate: s.peak.rate, label: 'Evening' } : { rate: s.rate, label: 'Standard' }]));
  // day bands (a weekend, a holiday, a happy hour) are priced in the browser, where the picked date is known
  const holiday = (s.bands || []).some((b) => b.holidays);
  if (holiday && OPEN_DAYS.at(-1) > HOLIDAYS_THROUGH) throw new Error(`sample listing "${s.slug}" has a holiday rate, but the holiday list ends ${HOLIDAYS_THROUGH} and bookings run to ${OPEN_DAYS.at(-1)}: extend HOLIDAYS`);
  const bands = s.bands ? { bands: s.bands.map((b) => ({ rate: b.rate, label: b.label, days: b.days, from: b.from, until: b.until, hol: !!b.holidays })), ...(holiday ? { holidays: HOLIDAYS.filter((d) => OPEN_DAYS.includes(d)) } : {}) } : {};
  return {
    slug: s.slug, name: s.name, demo: true, featured: false, test: false, bookable: true,
    address: s.address, city: s.city, area: s.area, citySlug: city.slug, lat: s.lat ?? city.lat, lng: s.lng ?? city.lng, place: city.img,
    sport: s.sport, sports: s.sports, ...(multi ? { bySport: s.bySport } : {}), sportSlug: sport.slug, tone: sport.tone, img: photos[turn % photos.length],
    surface: s.surface, setting: s.setting, courts: s.courts, courtSize: null, amenities: s.amenities, by: s.by || '', desc: s.desc,
    hoursText: hoursText(s.hours, s.days), rate: s.rate, rating: 0, reviewCount: 0, reviews: [],
    // a venue open only some weekdays books only on those days
    open: s.days ? OPEN_DAYS.filter((d) => s.days.includes(weekday(d))) : OPEN_DAYS, full: [], booking: { courts, feeRate: SITE.feeRate, maxHours: SITE.maxHours, hours, rates, ...bands, taken: {} },
  };
});
export const VENUES = [...STAGING, ...SAMPLES];
// a city shows once it has a venue, so the cities added with the sample listings wait for theirs
export const CITIES = LIVE_CITIES.filter((c) => VENUES.some((v) => v.city === c.name));
// fail closed: a shown city whose area or intro is still a CAPITALS placeholder stops the build
for (const c of CITIES) if (/^[A-Z_]+$/.test(c.area) || /^[A-Z_]+$/.test(c.intro)) throw new Error(`content.mjs: city "${c.slug}" still has a placeholder area or intro`);

// Rally X: the client supplied its photos, and on 27 Nov 2026 asked for it to show as live and bookable on Served.
// From its own signage: "NOW OPEN! PICKLEBALL and TENNIS", "BOOK NOW FOR SCHEDULE AND BOOKING".
// Its address, rates, hours and courts are not on the capture and were not supplied, so the booking runs on SAMPLE
// values, marked "Sample" wherever they show. They are the most common values among the captured pickleball and
// tennis venues (₱700 an hour, 4 courts, 8 AM to 8 PM), split two pickleball and two tennis. Swap in the real ones here.
const RX_HOURS = Array.from({ length: 12 }, (_, i) => 8 + i);
export const RALLYX = {
  slug: 'rally-x', handle: 'rallyx', name: 'Rally X', sport: 'Pickleball', sports: ['Pickleball', 'Tennis'], tone: 'heat', bookable: true, sample: true,
  status: 'Now open', address: 'Metro Manila, address to be confirmed', city: '', area: '',
  img: 'rallyx-court-logo', hero: 'rallyx-now-open', featured: false, rating: 0, reviewCount: 0,
  desc: 'Pickleball and tennis under one roof, now open and taking bookings on Served.',
  rate: 700, courts: 4, bySport: { Pickleball: 2, Tennis: 2 },
  open: OPEN_DAYS, full: [],
  booking: {
    courts: [{ id: 'p1', name: 'Pickleball 1', sport: 'Pickleball' }, { id: 'p2', name: 'Pickleball 2', sport: 'Pickleball' }, { id: 't1', name: 'Tennis 1', sport: 'Tennis' }, { id: 't2', name: 'Tennis 2', sport: 'Tennis' }],
    feeRate: SITE.feeRate, hours: RX_HOURS, rates: Object.fromEntries(RX_HOURS.map((h) => [h, { rate: 700, label: 'Standard' }])), taken: {},
  },
  photos: ['rallyx-now-open', 'rallyx-forehand', 'rallyx-court-logo', 'rallyx-paddle-ball', 'rallyx-tennis-player', 'rallyx-paddle-wall',
    'rallyx-backhand-net', 'rallyx-target-net', 'rallyx-ready-position', 'rallyx-paddles-court', 'rallyx-paddle-wall-tall', 'rallyx-facade'],
  captions: {
    'rallyx-now-open': 'Now open: pickleball and tennis, as the sign says.',
    'rallyx-forehand': 'Low and early. Courtside at golden hour.',
    'rallyx-court-logo': 'The Rally X baseline.',
    'rallyx-paddle-ball': 'Paddle down, ball up.',
    'rallyx-tennis-player': 'Tennis on the same floor.',
    'rallyx-paddle-wall': 'The paddle wall.',
    'rallyx-backhand-net': 'Through the net.',
    'rallyx-target-net': 'Lime lines, after dark.',
    'rallyx-ready-position': 'Ready position.',
    'rallyx-paddles-court': 'Two paddles, one court.',
    'rallyx-paddle-wall-tall': 'Pick your paddle.',
    'rallyx-facade': 'Street side, between the towers.',
  },
};

// Rally X is live, so venue counts and sport lists include it. Its court count is a sample, so court totals leave it
// out until it is confirmed (set sample: false above and they count it, per sport through bySport).
export const VENUE_COUNT = VENUES.length + 1;
export const COURT_COUNT = VENUES.reduce((n, v) => n + v.courts, 0) + (RALLYX.sample ? 0 : RALLYX.courts);
export const playsSport = (name) => [...VENUES.filter((v) => (v.sports || [v.sport]).includes(name)), ...(RALLYX.sports.includes(name) ? [RALLYX] : [])];
export const courtsFor = (v, name) => (v.sample ? 0 : v.bySport ? v.bySport[name] || 0 : v.courts);

// The "opening soon" sample, named by the client on 27 Nov 2026 in place of Rally X. Only its name, its sport and its
// campus are known, so its page says what is still to be confirmed and offers a notify form. Photos: representative.
export const SOON = [
  { slug: 'up-chk-tennis-courts', name: 'UP College of Human Kinetics Tennis Courts', short: 'UP CHK Tennis Courts', sport: 'Tennis', tone: 'cream',
    city: 'Quezon City', address: 'UP Diliman, Quezon City', img: 'sport-tennis', hero: 'place-up-diliman' },
];

// ---------- every venue's own address: served.ph/<handle> ----------
// Decided 30 Nov 2026: every owner gets a page at served.ph/<name>, chosen when they list, and the same rules apply to
// every venue (Rally X included). A handle defaults to the venue's slug. Handles sit at the top level next to the site's
// own sections, so those names are reserved; new owners are held to the same list in the browser (js/account.js).
export const RESERVED_HANDLES = ['about', 'account', 'admin', 'api', 'app', 'assets', 'book', 'booking', 'cities', 'contact', 'courts', 'dashboard',
  'forgot-password', 'gallery', 'help', 'lab', 'list-your-court', 'login', 'logout', 'owner', 'owners', 'play', 'pricing', 'register', 'served',
  'settings', 'sign-in', 'sign-up', 'sports', 'staff', 'support', 'www'];
export const handleOf = (v) => v.handle || v.slug;
// fail closed: two venues on one address, a reserved name, or a malformed handle stops the build
{
  const seen = new Set();
  for (const v of [...VENUES, RALLYX, ...SOON]) {
    const h = handleOf(v);
    if (!/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(h) || RESERVED_HANDLES.includes(h) || seen.has(h)) throw new Error(`content.mjs: venue "${v.slug}" has a malformed, reserved or duplicate address "${h}"`);
    seen.add(h);
  }
}

// ---------- curated collections (each rule is stated, and computed from venue facts) ----------
export const COLLECTIONS = [
  { id: 'after-work', name: 'After-work games', rule: 'Lights listed as an amenity', test: (v) => v.amenities.includes('Lights') },
  { id: 'under-800', name: 'Under ₱800 an hour', rule: 'Standard rate below ₱800 an hour', test: (v) => v.rate < 800 },
  { id: 'indoor', name: 'Indoor and covered', rule: 'Described by the venue as indoor or covered', test: (v) => /indoor|covered/i.test(v.desc) || ['indoor', 'covered'].includes(v.setting) },
  { id: 'weekend', name: 'Weekend getaway', rule: 'Outside Metro Manila', test: (v) => v.city === 'Nasugbu' },
  { id: 'big-groups', name: 'Big group nights', rule: 'Six courts or more on site', test: (v) => v.courts >= 6 },
].filter((c) => VENUES.some(c.test)); // a collection with no live venue (Weekend getaway while Batangas is paused) is not shown

// ---------- FAQ: every answer is built from captured copy ----------
export const FAQ = [
  { cat: 'Booking', q: 'How do I book a court?', a: 'Find your court, pick an orange day, choose your time and court, then pay online. Nothing is reserved until payment, and the court is held while you pay, so nothing is double-booked.' },
  { cat: 'Booking', q: 'How many hours can I book at once?', a: 'As many as you need, up to the whole day. Pick single hours, or tap Whole day to take every open hour on a court. The hours do not have to be next to each other, and you can book more than one court in the same booking.' },
  { cat: 'Booking', q: 'What does a struck-through slot mean?', a: 'Struck-through slots are already taken on the selected court. Switch courts to see what is open there.' },
  { cat: 'Booking', q: 'Is every court on Served real?', a: 'Every court on Served is real and ready to book.' },
  { cat: 'Payments and fees', q: 'How much does Served cost a player?', a: 'Searching and comparing courts costs nothing. You pay the venue’s rate, plus Served’s 5% service fee (at least ₱25) and a small payment fee that depends on how you pay. Every method shows its fee and total before you pay.' },
  { cat: 'Payments and fees', q: 'How can I pay?', a: 'Online payments by GCash, Maya, QR Ph, bank and card.' },
  { cat: 'Payments and fees', q: 'Is the service fee refunded?', a: 'Served’s 5% service fee (at least ₱25) and the payment fee are listed on the order summary before you pay. Neither is refunded if you cancel.' },
  { cat: 'Cancellations', q: 'Can I cancel a booking?', a: 'Cancel up to 24 hours before your slot and the court price is refunded in full. Only the service fee and the payment fee are kept.' },
  { cat: 'Cancellations', q: 'Will I get a confirmation?', a: 'Confirmations and reminders for every reservation, kept in your account alongside your booking history.' },
  { cat: 'Court owners', q: 'What does it cost to list my court?', a: '₱0 to list, every month. No subscription, no commission: you receive the full court price on every booking.' },
  { cat: 'Court owners', q: 'How do payouts work?', a: 'Served sends your earnings to your bank, GCash or Maya, with every booking listed in your dashboard. Payouts go to the account you verify with us.' },
  { cat: 'Court owners', q: 'Can my front desk take walk-ins?', a: 'Yes. The owner dashboard includes front-desk walk-in bookings, and staff sign in on their venue’s own page with a desk code.' },
  { cat: 'Account', q: 'Do I need an account?', a: 'Create your account in seconds. Register as a Player to start booking, or as a Court Owner to get your facility listed.' },
  { cat: 'Account', q: 'Can I review a court?', a: 'Sign in to review a court you have played at.' },
  { cat: 'Account', q: 'How fast does the team reply?', a: 'We usually reply within one working day, Monday to Saturday, 9am to 6pm.' },
];

// ---------- Play mode (concept layer, clearly marked as not live) ----------
export const PLAY = [
  { id: 'open-play', name: 'Open play', icon: 'users', line: 'Who’s playing?', text: 'See open sessions at courts near you, claim a spot and split the court. No group chat required.' },
  { id: 'find-players', name: 'Find players', icon: 'search', line: 'Need a fourth?', text: 'Post your sport, level and time. Get matched with players who want the same game.' },
  { id: 'clubs', name: 'Clubs and club ranking', icon: 'flag', line: 'Your crew, organised.', text: 'Give your club a home: members, regular slots and a ranking that settles the argument.' },
  { id: 'tournaments', name: 'Tournaments', icon: 'trophy', line: 'Brackets, courts, done.', text: 'Draws, schedules and court bookings in one place, for organisers and players.' },
  { id: 'events', name: 'Events', icon: 'ticket', line: 'Clinics and socials.', text: 'Clinics, demo days and socials from the venues you already play at.' },
];

export const ROADMAP = [
  { when: 'Now', items: ['Find and compare courts for pickleball, tennis and badminton', 'Live availability and instant booking', 'Online payment by GCash, Maya, QR Ph, bank and card', 'Free listings, owner dashboard, walk-ins and payouts'] },
  { when: 'Next', items: ['Open play: join a game at a court near you', 'Find players by sport, level and time'] },
  { when: 'Later', items: ['Clubs and club ranking', 'Tournaments and events', 'More sports: basketball, padel and beyond'] },
];
