# Served. redesign concept

A design concept for **Served.**, the sports court discovery and booking platform for the Philippines.
Static, dependency-free, and built from the current Served. site's own content and venue data.

**Preview:** https://amplifimktgplus.github.io/Served_redesigned/
Every page carries `noindex, nofollow`. Forms, sign-in and payment are demonstrations: nothing is sent, charged or booked.

## What is in it

| Area | Pages |
|---|---|
| Discovery | Home, Courts (list and map, filters, "near me"), venue pages that read as each venue's own site, Rally X (bookable, sample rates), an opening-soon venue |
| Booking | Availability and slot pages for every venue (live-style date rail, court picker, slot grid, summary, payment and confirmation) |
| Sports and cities | Sports hub plus pickleball, tennis and badminton; cities hub plus Taguig, Pasig, Quezon City, Marikina, Muntinlupa (Batangas, meaning Nasugbu and its venue, is paused in `src/content.mjs`) |
| Community | Play mode (open play, find players, clubs and ranking, tournaments, events), marked as concepts |
| Company | Pricing, List Your Court, Help centre and FAQ, About, Contact, Court Gallery |
| Account | Sign in, Register, Forgot password, Staff sign in, My account (bookings, cancel, listings), List a venue and Court page studio for owners, owner and player views |
| App | Installable: web app manifest, a service worker that keeps visited pages readable offline, and an Install App button on the home hero |

Accounts work in the browser with no server: players register and can then book any listed court (the booking
waits while a guest signs up), and owners set their court page's colours, hero photo and gallery, which every page
of that venue then wears. Everything is kept in the visitor's own browser.

125 pages in all while Batangas is paused, the 404 page included. 78 of them came with the 25 sample listings (each venue's page with its availability and slots pages) and the new city pages for Makati, Manila and Mandaluyong. URLs kept from the current site (`/courts`, `/courts/<venue>`, `/courts/<venue>/availability`, `/courts/<venue>/slots`, `/pricing`, `/list-your-court`, `/contact`, `/sign-in`, `/sign-up`, `/forgot-password`, `/staff/sign-in`).

## Build

```bash
node src/build.mjs          # renders src/ into dist/
node tools/linkcheck.mjs    # every local link and image resolves; every Book link lands on bookable courts
python3 tools/images.py     # re-encodes the photo set to WebP (needs Pillow); pass names to redo only those
python3 tools/logo.py       # traces the supplied logo into src/data/logo.json (needs OpenCV and Pillow)
python3 tools/rallyx-x.py   # traces the X of the Rally X logo, from the banner in the venue's photo, into src/data/rallyx-x.json
python3 tools/rallyx-fit.py # places the player photo so his face and paddle show through the X (writes "fit" into rallyx-x.json)
node tools/samples.mjs audit/samples/curated.json [--check]  # checks the sample listings (every fact sourced or estimated, no booking platform), then writes src/data/sample-venues.json and docs/SAMPLE-LISTINGS.md
```

No npm packages. `dist/` is what GitHub Pages serves (branch `gh-pages`).

## Sources

- Words, venue facts, rates, slot boards, amenities and reviews: the current Served. site, captured 26 Nov 2026.
- Rally X photos: supplied by the venue.
- Logo: the official Served. logo, supplied 27 Nov 2026, traced to vector by `tools/logo.py` (favicon and app icons use its S).
- Rally X section: the X of the Rally X logo as printed on the venue's banner (in its own photo), traced by `tools/rallyx-x.py`; the section wears Rally X's black and neon green.
- Tennis and badminton card photos: supplied for this concept on 26 Nov 2026; licence to be confirmed before launch.
- Sign-in photo: supplied for this concept on 27 Nov 2026 (Unsplash, Moises Alex).
- Home hero photo: the current Served. site's own hero image.
- Venue photos marked "Representative photo": the current Served. site's own sport images.
- City and sport photos: Wikimedia Commons, credited on the Court Gallery page.
- Sample listings (marked "Sample"): 25 real Metro Manila venues that are not on Served, compiled 27 Nov 2026 from the venues' own sites, the press, city government pages and OpenStreetMap, never from court-booking platforms. Where nothing is published the value is an estimate; every fact's source, or the basis of each estimate, is in `docs/SAMPLE-LISTINGS.md`. Their booking is a demo, priced by the venue's own rates (weekend, holiday, happy-hour and overnight rates included).

Home hero: option B, "Live board", picked 27 Nov 2026, on the current site's own hero photo with the Served. wordmark up the right edge, and the current site's palette (black, navy, white, orange) across every page with no lime. No lines are drawn over photos anywhere.

See `docs/PITCH-NOTES.md` for what was kept, what is new, and the questions for the Served. team.
