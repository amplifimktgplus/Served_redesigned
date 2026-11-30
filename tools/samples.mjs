// tools/samples.mjs: turns the curated sample listings into the build's data and the sources sheet.
//   in:  audit/samples/curated.json  (kept on this machine with the research evidence; audit/ is not published)
//   out: src/data/sample-venues.json (what the site shows) and docs/SAMPLE-LISTINGS.md (where every fact came from)
// Sample listings are real Metro Manila venues that are not on Served, shown so the demo directory is not empty
// (client, 27 Nov 2026). Each fact is either sourced (venue site, press, OpenStreetMap, a search-result snippet) or an
// estimate from comparable venues with its basis. Fails closed: a missing source or basis, a court-booking platform
// as a source, a social network fetched directly, or a value outside the site's vocabulary stops it.
// Usage: node tools/samples.mjs [path/to/curated.json] [--check]   (--check validates and reports, writing nothing)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ARGS = process.argv.slice(2);
const CHECK = ARGS.includes('--check');
const IN = resolve(ROOT, ARGS.find((x) => !x.startsWith('--')) || 'audit/samples/curated.json'); // relative paths are read from the project root
const cur = JSON.parse(readFileSync(IN, 'utf8'));

const CITIES = ['Makati', 'Taguig', 'Manila', 'Mandaluyong', 'Pasig', 'Quezon City', 'Marikina', 'Muntinlupa']; // San Juan: none verifiable
const SPORTS = ['Pickleball', 'Tennis', 'Badminton'];
const SURFACES = ['Acrylic', 'Hard', 'Wood', 'Clay', 'Synthetic'];
const SETTINGS = ['indoor', 'outdoor', 'covered', 'mixed'];
const AMENITIES = ['Lights', 'Parking', 'Showers', 'Changing rooms', 'Lockers', 'Equipment rental', 'Air-conditioning', 'Coaching', 'Café', 'Pro shop', 'Restrooms', 'Seating'];
// court-booking platforms are never a source (their terms forbid copying, or their robots.txt blocks Claude's crawlers)
const BOOKING = /(courtly|courtpa\.com|reclub\.co|sports360\.ph|playtomic|playbypoint)/i;
// social networks and maps were never fetched; they may appear only as a search-result snippet
const SOCIAL = /(facebook\.com|fb\.com|instagram\.com|tiktok\.com|twitter\.com|\/\/x\.com|google\.[a-z.]+\/maps|maps\.google|goo\.gl\/maps|maps\.app\.goo\.gl)/i;
// every listing needs these facts, each sourced or estimated
const NEEDED = ['name', 'address', 'sports', 'courts', 'surface', 'setting', 'hours', 'rate'];
const NEVER_ESTIMATED = ['name', 'address', 'sports'];
const HHMM = /^([01]\d|2[0-4]):[0-5]\d$/;

const errors = [];
const bad = (v, msg) => errors.push(`${v.slug || v.name}: ${msg}`);
const slugs = new Set();
for (const v of cur.venues) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.slug || '')) bad(v, 'slug must be lower-case words joined by hyphens');
  if (slugs.has(v.slug)) bad(v, 'duplicate slug'); slugs.add(v.slug);
  if (!CITIES.includes(v.city)) bad(v, `city "${v.city}" is not one of the site's cities`);
  if (!SPORTS.includes(v.sport) || !v.sports?.length || !v.sports.every((s) => SPORTS.includes(s)) || !v.sports.includes(v.sport)) bad(v, 'sport/sports out of vocabulary');
  if (!SURFACES.includes(v.surface)) bad(v, `surface "${v.surface}" out of vocabulary`);
  if (!SETTINGS.includes(v.setting)) bad(v, `setting "${v.setting}" out of vocabulary`);
  if (!Number.isInteger(v.courts) || v.courts < 1) bad(v, 'courts must be a positive whole number');
  if (v.bySport) {
    const sum = Object.values(v.bySport).reduce((a, b) => a + b, 0);
    if (sum !== v.courts) bad(v, `bySport adds to ${sum}, courts is ${v.courts}`);
    if (!Object.keys(v.bySport).every((s) => v.sports.includes(s))) bad(v, 'bySport names a sport the venue does not list');
  }
  if (!Array.isArray(v.hours) || v.hours.length !== 2 || !v.hours.every((t) => HHMM.test(t))) bad(v, 'hours must be ["HH:MM", "HH:MM"]');
  // optional: the weekdays it opens (0 Sunday to 6 Saturday), and court-rental hours narrower than its opening hours
  if (v.days && (!Array.isArray(v.days) || !v.days.length || v.days.length > 6 || new Set(v.days).size !== v.days.length || !v.days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6))) bad(v, 'days must be 1 to 6 different weekdays, 0 (Sunday) to 6 (Saturday)');
  if (v.bookHours && (!Array.isArray(v.bookHours) || v.bookHours.length !== 2 || !v.bookHours.every((t) => HHMM.test(t)) || v.bookHours[0] < v.hours[0] || v.bookHours[1] > v.hours[1])) bad(v, 'bookHours must be ["HH:MM", "HH:MM"] inside the opening hours');
  if (!Number.isInteger(v.rate) || v.rate < 100 || v.rate > 5000) bad(v, `rate ${v.rate} is not a plausible peso rate per hour`);
  // peak: an evening rate from one hour, until closing or (until) a later hour, which may be past midnight
  if (v.peak && (!Number.isInteger(v.peak.rate) || !Number.isInteger(v.peak.from) || v.peak.from < 0 || v.peak.from > 23 || (v.peak.until !== undefined && (!Number.isInteger(v.peak.until) || v.peak.until < 0 || v.peak.until > 24 || v.peak.until === v.peak.from)))) bad(v, 'peak must be { rate, from, optional until } with whole numbers');
  // a venue open past midnight books its small hours on every day, so it cannot also be closed on some days
  if (v.days && v.hours?.[1] <= v.hours?.[0]) bad(v, 'days cannot be combined with hours that run past midnight');
  if (!Array.isArray(v.amenities) || !v.amenities.every((a) => AMENITIES.includes(a))) bad(v, 'amenity out of vocabulary');
  if (!v.desc || v.desc.length > 240) bad(v, 'desc missing or longer than 240 characters');
  if ((v.lat == null) !== (v.lng == null)) bad(v, 'lat and lng go together');
  if (v.lat != null && (v.lat < 14.3 || v.lat > 14.8 || v.lng < 120.9 || v.lng > 121.2)) bad(v, 'coordinates fall outside Metro Manila');
  const facts = v.facts || [];
  for (const f of NEEDED) if (!facts.some((x) => x.field === f)) bad(v, `no source or estimate for "${f}"`);
  for (const a of v.amenities) if (!facts.some((x) => x.field === `amenity:${a}`)) bad(v, `no source or basis for amenity "${a}"`);
  if (v.peak && !facts.some((x) => x.field === 'rate_peak')) bad(v, 'no source or estimate for the peak rate');
  // optional day bands: a rate on some weekdays and/or public holidays, all day or between two hours
  if (v.bands !== undefined) {
    if (!Array.isArray(v.bands) || !v.bands.length) bad(v, 'bands must be a non-empty list');
    else for (const b of v.bands) {
      const okDays = b.days === undefined || (Array.isArray(b.days) && b.days.length && new Set(b.days).size === b.days.length && b.days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6));
      const okHours = [b.from, b.until].every((x) => x === undefined || (Number.isInteger(x) && x >= 0 && x <= 24));
      if (!Number.isInteger(b.rate) || b.rate < 100 || b.rate > 5000 || typeof b.label !== 'string' || !b.label || b.label.length > 16 || !okDays || !okHours || !(b.days || b.holidays === true)) bad(v, 'each band must be { rate, label, days and/or holidays: true, optional from and until hours }');
      // fail closed: a band's price must be stated in one of the venue's own rate facts
      const said = facts.filter((x) => /^rate/.test(x.field)).map((x) => String(x.value).replace(/(\d),(\d{3})/g, '$1$2'));
      if (!said.some((t) => new RegExp(`(^|\\D)${b.rate}(\\D|$)`).test(t))) bad(v, `band rate ${b.rate} is not stated in any rate fact`);
    }
  }
  for (const x of facts) {
    if (x.kind === 'sourced') {
      if (!/^https?:\/\//.test(x.url || '')) bad(v, `"${x.field}" is marked sourced but has no link`);
      if (BOOKING.test(x.url || '')) bad(v, `"${x.field}" cites a court-booking platform: ${x.url}`);
      if (SOCIAL.test(x.url || '') && x.type !== 'search_snippet') bad(v, `"${x.field}" cites a social network or map page that was not a search snippet: ${x.url}`);
    } else if (x.kind === 'estimate') {
      if (!x.basis) bad(v, `"${x.field}" is an estimate without a basis`);
      if (NEVER_ESTIMATED.includes(x.field)) bad(v, `"${x.field}" may not be an estimate`);
    } else bad(v, `"${x.field}" has kind "${x.kind}"`);
  }
}
if (errors.length) { console.error(`samples: ${errors.length} problem(s), nothing written\n- ${errors.join('\n- ')}`); process.exit(1); }
if (CHECK) {
  const n = (k) => cur.venues.reduce((s, v) => s + (v.facts || []).filter((x) => x.kind === k).length, 0);
  console.log(`samples --check: ${cur.venues.length} listings pass (${n('sourced')} sourced facts, ${n('estimate')} estimates); nothing written`);
  process.exit(0);
}

// ---------- the build's data: only what the site shows ----------
const keep = ['slug', 'name', 'city', 'area', 'address', 'sport', 'sports', 'bySport', 'courts', 'surface', 'setting', 'hours', 'days', 'bookHours', 'rate', 'peak', 'bands', 'amenities', 'by', 'desc', 'lat', 'lng'];
const data = {
  note: 'Sample listings: real Metro Manila venues that are not on Served, shown so the demo directory is not empty. Sources and estimate bases: docs/SAMPLE-LISTINGS.md.',
  compiledOn: cur.compiledOn,
  venues: cur.venues.map((v) => Object.fromEntries(keep.filter((k) => v[k] !== undefined && v[k] !== null && v[k] !== '').map((k) => [k, v[k]]))),
};
writeFileSync(join(ROOT, 'src/data/sample-venues.json'), JSON.stringify(data, null, 2) + '\n');

// ---------- the sources sheet ----------
const md = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const peso = (n) => `₱${n.toLocaleString('en-PH')}`;
// the summary's rate cell: the base rate, the evening rate's hours, then any day bands
const hh = (h) => `${String(h % 24).padStart(2, '0')}:00`;
const rateCell = (v) => peso(v.rate)
  + (v.peak ? ` (${peso(v.peak.rate)} from ${hh(v.peak.from)}${v.peak.until !== undefined ? ` to ${hh(v.peak.until)}` : ''})` : '')
  + (v.bands || []).map((b) => `; ${peso(b.rate)} ${b.label.toLowerCase()}${b.holidays ? (b.days ? ' and holidays' : ', holidays') : ''}${b.from !== undefined || b.until !== undefined ? ` ${hh(b.from ?? 0)} to ${hh(b.until ?? 24)}` : ''}`).join('');
const LABEL = { name: 'Name', city: 'City', area: 'Area', address: 'Address', sports: 'Sports', also: 'Also on site', courts: 'Courts', surface: 'Surface', setting: 'Setting', hours: 'Hours', rate: 'Rate per hour', rate_peak: 'Peak rate', operator: 'Run by', coordinates: 'Map position', status: 'Open now' };
const label = (f) => LABEL[f] || (f.startsWith('amenity:') ? `Amenity: ${f.slice(8)}` : f);
const cite = (x) => (x.kind === 'estimate' ? `Estimate. ${md(x.basis)}` : `[${md(x.title || x.url)}](${x.url})${x.date ? `, ${md(x.date)}` : ''}${x.type === 'search_snippet' ? ' (search-result snippet)' : ''}`);
const count = (v, k) => (v.facts || []).filter((x) => x.kind === k).length;
const order = ['name', 'address', 'sports', 'also', 'courts', 'surface', 'setting', 'hours', 'rate', 'rate_peak', 'operator', 'coordinates', 'status'];
const rank = (f) => { const i = order.indexOf(f); return i < 0 ? order.length + (f.startsWith('amenity:') ? 0 : 1) : i; };
const est = cur.venues.reduce((n, v) => n + count(v, 'estimate'), 0), src = cur.venues.reduce((n, v) => n + count(v, 'sourced'), 0);
const lines = [
  '# Sample listings: sources',
  '',
  `The Served. concept shows ${cur.venues.length} sample listings so the demo directory is not empty: real venues around Metro`,
  'Manila that are not on Served. Each one is tagged "Sample" wherever it shows, and its venue page says it is a real venue',
  'that is not on Served and that booking it is a demo. No venue was asked, so none of this says a venue works with Served.',
  '',
  `Compiled ${cur.compiledOn}. ${src} facts are sourced and ${est} are estimates. Sources are each venue's own site, the press and`,
  'blogs, OpenStreetMap and public pages; a few facts come from a search-result snippet, marked as such. Court-booking',
  'platforms were not used, and social networks were not opened. Where nothing published states a fact, the value is an',
  'estimate from comparable venues, with its basis below. Rates and hours change, so check with the venue before relying on',
  'them. Photos on these listings are representative (Wikimedia Commons and the current Served site), not the venues\' own.',
  '',
  'The site shows the values in `src/data/sample-venues.json`, built from this research by `tools/samples.mjs`.',
  '',
  '## Summary',
  '',
  '| Venue | City | Sports | Courts | Rate per hour | Hours | Sourced | Estimates |',
  '|---|---|---|---|---|---|---|---|',
  ...cur.venues.map((v) => `| [${md(v.name)}](#${v.slug}) | ${v.city} | ${v.sports.join(', ')} | ${v.courts} | ${rateCell(v)} | ${v.hours.join('-')} | ${count(v, 'sourced')} | ${count(v, 'estimate')} |`),
  '',
];
for (const v of cur.venues) {
  lines.push(`<a id="${v.slug}"></a>`, `## ${md(v.name)}, ${v.city}`, '', `${md(v.address)}. ${md(v.desc)}`, '', '| Fact | Value | Source or basis |', '|---|---|---|');
  for (const x of [...(v.facts || [])].sort((a, b) => rank(a.field) - rank(b.field))) lines.push(`| ${label(x.field)} | ${md(x.value)} | ${cite(x)} |`);
  lines.push('');
}
writeFileSync(join(ROOT, 'docs/SAMPLE-LISTINGS.md'), lines.join('\n'));
console.log(`samples: ${cur.venues.length} listings, ${src} sourced facts, ${est} estimates -> src/data/sample-venues.json, docs/SAMPLE-LISTINGS.md`);
