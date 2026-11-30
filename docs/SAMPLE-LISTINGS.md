# Sample listings: sources

The Served. concept shows 25 sample listings so the demo directory is not empty: real venues around Metro
Manila that are not on Served. Each one is tagged "Sample" wherever it shows, and its venue page says it is a real venue
that is not on Served and that booking it is a demo. No venue was asked, so none of this says a venue works with Served.

Compiled 2026-11-27. 282 facts are sourced and 59 are estimates. Sources are each venue's own site, the press and
blogs, OpenStreetMap and public pages; a few facts come from a search-result snippet, marked as such. Court-booking
platforms were not used, and social networks were not opened. Where nothing published states a fact, the value is an
estimate from comparable venues, with its basis below. Rates and hours change, so check with the venue before relying on
them. Photos on these listings are representative (Wikimedia Commons and the current Served site), not the venues' own.

The site shows the values in `src/data/sample-venues.json`, built from this research by `tools/samples.mjs`.

## Summary

| Venue | City | Sports | Courts | Rate per hour | Hours | Sourced | Estimates |
|---|---|---|---|---|---|---|---|
| [DragonSmash Badminton Center](#dragonsmash-badminton-center) | Makati | Badminton | 12 | ₱350 | 07:00-24:00 | 11 | 2 |
| [Racket Yard](#racket-yard) | Makati | Tennis, Pickleball | 2 | ₱600 (₱750 from 16:00) | 08:00-22:00 | 11 | 3 |
| [The Pickle Spot Makati](#the-pickle-spot-makati) | Makati | Pickleball | 2 | ₱800 | 07:00-24:00 | 7 | 4 |
| [The Zone Sports Center](#the-zone-sports-center) | Makati | Badminton, Pickleball | 6 | ₱350 | 06:00-22:00 | 8 | 3 |
| [Baseline Pickleball Club](#baseline-pickleball-club) | Taguig | Pickleball | 4 | ₱700 (₱900 from 18:00); ₱550 happy hour 12:00 to 15:00 | 07:00-04:00 | 16 | 1 |
| [DragonSmash Taguig](#dragonsmash-taguig) | Taguig | Badminton, Pickleball | 18 | ₱350 | 07:00-24:00 | 11 | 4 |
| [The Ardent Club](#the-ardent-club) | Taguig | Pickleball | 13 | ₱700 | 07:00-02:00 | 8 | 3 |
| [Activate One Ayala](#activate-one-ayala) | Makati | Pickleball | 4 | ₱900 | 10:00-22:00 | 10 | 3 |
| [YMCA Makati](#ymca-makati) | Makati | Badminton, Pickleball | 2 | ₱896 | 08:00-17:00 | 10 | 2 |
| [Rizal Memorial Tennis Center](#rizal-memorial-tennis-center) | Manila | Tennis | 4 | ₱600 (₱1,000 from 17:00) | 06:00-22:00 | 14 | 0 |
| [Paddiemates Pickleball Hub](#paddiemates-pickleball-hub) | Manila | Pickleball | 3 | ₱800 | 12:00-22:00 | 15 | 0 |
| [The Good Rally Sports Club](#the-good-rally-sports-club) | Pasig | Pickleball | 5 | ₱500 (₱700 from 16:00 to 04:00); ₱700 weekend | 00:00-24:00 | 14 | 3 |
| [SM Pickleball – SM City East Ortigas](#sm-pickleball-sm-city-east-ortigas) | Pasig | Pickleball | 6 | ₱600 | 10:00-21:00 | 6 | 5 |
| [The Upper Deck](#the-upper-deck) | Pasig | Badminton | 7 | ₱320 | 06:00-24:00 | 12 | 2 |
| [SM Active Hub Pickleball Courts – SM Center Shaw](#sm-active-hub-pickleball-courts-sm-center-shaw) | Mandaluyong | Pickleball | 3 | ₱450 | 10:00-24:00 | 10 | 4 |
| [AVARI Tennis Studio](#avari-tennis-studio) | Mandaluyong | Tennis | 3 | ₱1,500 | 10:00-22:00 | 13 | 1 |
| [Pickleball Junction](#pickleball-junction) | Pasig | Pickleball | 4 | ₱500 | 10:00-23:00 | 4 | 5 |
| [KALARÔ](#kalaro) | Quezon City | Pickleball | 5 | ₱650; ₱750 weekend and holidays | 07:00-22:00 | 13 | 2 |
| [One Court](#one-court) | Quezon City | Tennis | 1 | ₱800 | 06:00-24:00 | 14 | 1 |
| [Amoranto Sports Complex](#amoranto-sports-complex) | Quezon City | Tennis | 1 | ₱100 | 08:00-17:00 | 12 | 2 |
| [The Dink Loft](#the-dink-loft) | Marikina | Pickleball | 6 | ₱600 | 00:00-24:00 | 14 | 2 |
| [SM Active Hub Pickleball Courts – SM Center Muntinlupa](#sm-active-hub-pickleball-courts-sm-center-muntinlupa) | Muntinlupa | Pickleball | 4 | ₱450 | 10:00-21:00 | 11 | 3 |
| [Courtside Alley](#courtside-alley) | Muntinlupa | Pickleball | 2 | ₱450 | 07:00-22:00 | 10 | 2 |
| [Dink & Shot](#dink-and-shot) | Marikina | Pickleball | 6 | ₱600 | 10:00-22:00 | 14 | 0 |
| [SM Active Hub Pickleball Courts – SM City Sta. Mesa](#sm-active-hub-pickleball-courts-sm-city-sta-mesa) | Quezon City | Pickleball | 4 | ₱450 | 15:00-23:00 | 14 | 2 |

<a id="dragonsmash-badminton-center"></a>
## DragonSmash Badminton Center, Makati

2227 Chino Roces Avenue, Makati City. Badminton hall on Chino Roces Avenue, formerly called Powersmash, with 12 courts rented by the hour. It has a parking lot and shower rooms.

| Fact | Value | Source or basis |
|---|---|---|
| Name | DragonSmash Badminton Center (formerly Powersmash) | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Address | 2227 Chino Roces Avenue, Makati City | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Sports | Badminton | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Courts | 12 badminton courts | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Surface | Wood | Estimate. No surface published for the Makati hall. Comparables: the same operator's Taguig hall has 'a mix of wood and acrylic' (Dink It Ball, 2026-08-16), and The Zone in Makati rents a 'Wood Court' for badminton (8List, 2022-09-27). |
| Setting | indoor | Estimate. Not stated in sources. Comparable Metro Manila badminton halls with a published setting are indoor: The Upper Deck, Pasig (When In Manila, 2018) and The Zone, Makati ('6 Indoor Courts', Philippine Pickleball Federation list, 2024). A 12-court hall with shower rooms, open until midnight, is taken to be indoor. |
| Hours | 07:00-24:00 daily | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Rate per hour | From PHP 350 per court per hour | [Tennis, pickleball, padel, and more racket sports to try this summer (GMA News)](https://www.gmanetwork.com/news/lifestyle/hobbiesandactivities/940743/tennis-pickleball-padel-and-more-racket-sports-to-try-this-summer/story/), 2025-03-27 |
| Run by | DragonSmash (formerly Powersmash) | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Map position | 14.5474198, 121.0153014 (OSM node still tagged with the former name, Power Smash, at the same address) | [OpenStreetMap node 255071583 (Power Smash, badminton, Chino Roces Avenue)](https://www.openstreetmap.org/node/255071583), 2026-01-07 |
| Open now | Listed as open all week, from PHP 350 per court per hour (March 2025) | [Tennis, pickleball, padel, and more racket sports to try this summer (GMA News)](https://www.gmanetwork.com/news/lifestyle/hobbiesandactivities/940743/tennis-pickleball-padel-and-more-racket-sports-to-try-this-summer/story/), 2025-03-27 |
| Amenity: Parking | Parking lot | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |
| Amenity: Showers | Shower rooms | [DragonSmash Badminton Center in Makati: Taking Your Game to the Next Level (Philippine Primer)](https://primer.com.ph/travel/dragonsmash-badminton-center/), updated 2026-09-01; first published 2023-11-08 |

<a id="racket-yard"></a>
## Racket Yard, Makati

3rd Floor, D' Arcade Food Park, 7433 Yakal, San Antonio, Makati City, 1203 Metro Manila. Practice venue on the third floor of D' Arcade Food Park with ball-machine practice courts for tennis and pickleball, not full-size courts; each takes up to two players. It also has a café, coaching and racket rental.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Racket Yard | [Racket Yard (official site)](https://racketyardph.com/) |
| Address | 3rd Floor, D' Arcade Food Park, 7433 Yakal, San Antonio, Makati City, 1203 Metro Manila | [Racket Yard (official site)](https://racketyardph.com/) |
| Sports | Tennis, Pickleball | [Racket Yard (official site)](https://racketyardph.com/) |
| Courts | 2 ball-machine practice courts (a minimum), shown as 1 tennis and 1 pickleball | Estimate. Court count not published. The site sells 'Courts from ₱600/hour' and its terms say 'We assign an available court suitable for your sport' (racketyardph.com/terms), so there is more than one court and courts are matched to a sport; 2 is used as the minimum, split 1 tennis and 1 pickleball. A TikTok search snippet mentioning 'practice court cages' could not be re-checked. The courts are ball-machine practice courts for up to 2 players ('Up to 2 on a court'), not regulation courts. |
| Surface | Acrylic | Estimate. Not published by the venue, PhilSTAR Life (2026-02-19) or GMA News (2026-08-24). Comparable: The Pickle Yard, which 'offers three indoor acrylic courts' (Dink It Ball, 2026-08-16). The courts here are ball-machine practice courts, so the comparable is loose; low confidence. |
| Setting | indoor | Estimate. Not stated. The courts are on the 3rd floor of the D' Arcade Food Park building beside the venue's café (venue site; PhilSTAR Life, 2026-02-19), and the terms ask for 'non-marking court shoes'. The terms also name weather among the reasons a booking is not refunded and list typhoons, floods, earthquakes, fire and power or water interruptions among events outside the venue's control (racketyardph.com/terms, sections 5 and 15), so the courts may be open to the weather. Comparable: AVARI Tennis Studio, a practice-bay venue on Level 5 of The Podium, is indoor (Daily Tribune, 2026-08-27). Indoor assumed; low confidence. |
| Hours | 08:00-22:00 daily (PhilSTAR Life gave a 10 AM opening in February 2026; the current site says 8 AM) | [Racket Yard (official site)](https://racketyardph.com/) |
| Rate per hour | PHP 600 per court per hour, 8 AM-4 PM; a 30-minute weekday slot is PHP 450 flat | [Racket Yard (official site)](https://racketyardph.com/) |
| Peak rate | PHP 750 per court per hour, 4 PM-10 PM | [Racket Yard (official site)](https://racketyardph.com/) |
| Run by | Racket Yard Sports Center | [Racket Yard Terms & Conditions](https://racketyardph.com/terms), 2026-10-05 |
| Open now | Operating: booking terms in effect from 5 October 2026 | [Racket Yard Terms & Conditions](https://racketyardph.com/terms), 2026-10-05 |
| Amenity: Equipment rental | Racket rental, PHP 50 per racket per hour | [Racket Yard (official site)](https://racketyardph.com/) |
| Amenity: Coaching | Coaching for up to 3 players, PHP 500 per head per hour | [Racket Yard (official site)](https://racketyardph.com/) |
| Amenity: Café | On-site café | [Sip and play at Racket Yard in Makati (PhilSTAR Life)](https://philstarlife.com/living/474391-new-finds-racket-yard-s-cafe-and-courts), 2026-02-19 |

<a id="the-pickle-spot-makati"></a>
## The Pickle Spot Makati, Makati

2492 Pasong Tirad corner Davila, Makati. Two-court pickleball club on Pasong Tirad that runs open play priced per player, ₱280 to ₱300. It rents a ball machine for solo practice and holds beginner coaching on weekend mornings.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Pickle Spot Makati | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Address | 2492 Pasong Tirad corner Davila, Makati | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Sports | Pickleball | [Where to Book a Pickleball Court in Metro Manila (8List)](https://8list.ph/8-must-visit-pickleball-courts-in-metro-manila/), 2026-07-10 |
| Courts | 2 | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Surface | Acrylic | Estimate. No surface published. Comparable indoor pickleball venues are reported as acrylic: The Pickle Yard 'offers three indoor acrylic courts' and DragonSmash Taguig has 'a mix of wood and acrylic' (Dink It Ball, 2026-08-16). |
| Setting | indoor | Estimate. Not stated in the sources used. The comparable dedicated Makati pickleball venue Activate One Ayala is indoor (What's On MNL, October 2026). Indoor assumed; low confidence. |
| Hours | 07:00-24:00 daily | Estimate. No hours published in the sources used (What's On MNL only notes that evening sessions fill first). Comparable Makati venues: DragonSmash Makati 7:00 AM-12:00 MN (Philippine Primer) and Racket Yard 8:00 AM-10:00 PM (racketyardph.com). 07:00-24:00 used. |
| Rate per hour | PHP 800 per court per hour | Estimate. The venue publishes only open play, PHP 280-300 per player (What's On MNL; 8List; Dink It Ball), and no session length, so the court rate is taken from sourced Makati and Taguig court rates: Activate One Ayala from PHP 900 (activatesports.ph), YMCA Makati PHP 896 (ymcamakati.org), Baseline PHP 700 (baselinepickleball.club) and The Zone PHP 449 (TikTok search snippet, October 2026, not re-checked). Median (700 + 896) / 2 = 798, rounded to PHP 800. |
| Open now | Listed as open in a guide updated October 2026 | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Amenity: Equipment rental | Ball machine for rent | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Amenity: Coaching | Beginner coaching, usually on weekend mornings | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |

<a id="the-zone-sports-center"></a>
## The Zone Sports Center, Makati

7224 Malugay St. cor. Buendia, Bel-Air, Makati. Sports center on Malugay Street near Buendia with courts for badminton, pickleball and basketball.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Zone Sports Center | [8 Badminton Courts in Metro Manila You Can Rent with Your Barkada (8List)](https://8list.ph/badminton-courts-metro-manila/), 2022-09-27 |
| Address | 7224 Malugay St. cor. Buendia, Bel-Air, Makati | [8 Badminton Courts in Metro Manila You Can Rent with Your Barkada (8List)](https://8list.ph/badminton-courts-metro-manila/), 2022-09-27 |
| Sports | Badminton, Pickleball (also basketball) | [8 Badminton Courts in Metro Manila You Can Rent with Your Barkada (8List)](https://8list.ph/badminton-courts-metro-manila/), 2022-09-27 |
| Courts | 6 (a minimum), shown as 3 badminton and 3 pickleball | Estimate. The Philippine Pickleball Federation list (2024-05-01) gives The Zone '6 Indoor Courts' for pickleball. 8List (2022-09-27) shows badminton on both a 'Wood Court' and a 'Taraflex Court', so the full count is likely higher, but none of the sources used states the total or a per-sport split. 6 is used as a conservative minimum and shown as 3 badminton and 3 pickleball. |
| Surface | Wood (badminton is also played on Taraflex courts; 2022 listing) | [8 Badminton Courts in Metro Manila You Can Rent with Your Barkada (8List)](https://8list.ph/badminton-courts-metro-manila/), 2022-09-27 |
| Setting | Indoor | [Let's Play Pickleball: Places to Play (Philippine Pickleball Federation)](https://www.pickleball.ph/uploads/1/2/5/9/125919777/places_to_play_05.01.24.pdf), 2024-05-01 |
| Hours | 06:00-22:00 daily (2022 listing; no newer hours are published in the sources used) | [8 Badminton Courts in Metro Manila You Can Rent with Your Barkada (8List)](https://8list.ph/badminton-courts-metro-manila/), 2022-09-27 |
| Rate per hour | PHP 350 per court per hour, used for all courts (badminton and pickleball) | Estimate. The only published badminton rates predate 2024: 8List (2022-09-27) Wood Court PHP 250 per hour and Taraflex PHP 300 per hour, plus PHP 75 entrance per player. A TikTok search snippet (October 2026, not re-checked) lists 'Court Rental: ₱449/hour' without naming the sport. Comparable 2025-2026 Makati badminton rate: DragonSmash Makati PHP 350 per hour (GMA News, 2025-03-27; Philippine Primer). For the pickleball courts the closest comparable is DragonSmash Taguig, also a badminton centre that rents multi-purpose courts for pickleball, where 'Straight hourly rentals run around PHP350 per hour' (Dink It Ball, 2026-08-16). PHP 350 used for every court; the ₱449 snippet suggests the real rate may be higher. |
| Map position | 14.5627886, 121.0194684 | [OpenStreetMap node 1819694463 (The Zone, sports centre on Malugay Street, Bel-Air)](https://www.openstreetmap.org/node/1819694463), 2012-07-10 |
| Open now | Listed as active in The Game PH (page last updated 2026-05-14); a reported 2026 renovation and reopening are unverified | [4 Badminton Courts in Metro Manila Where You Can Play (The Game PH)](https://thegame.ph/lifestyle/off-the-court/heres-where-you-can-play-badminton-in-metro-manila/), updated 2026-05-14; first published 2024-09-21 |
| Amenity: Lights | Court lighting | Estimate. Inference: indoor courts open until 10 PM (8List, 2022) need artificial lighting. |

<a id="baseline-pickleball-club"></a>
## Baseline Pickleball Club, Taguig

Brgy. Santa Ana, Taguig City. Indoor pickleball club in Barangay Santa Ana with four courts, open daily until 4 AM. It rents paddles and a ball machine, offers coaching, and has a lounge and free parking in front.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Baseline Pickleball Club | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Address | Brgy. Santa Ana, Taguig City (no street address is published) | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Sports | Pickleball | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Courts | 4 indoor courts | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Surface | Acrylic | Estimate. The site says only 'Tournament-style nets on professional surfacing'; 8List (2026-07-10) and Dink It Ball (2026-08-16) call them 'USAPA-approved courts'. Comparable indoor venue The Pickle Yard is reported as acrylic (Dink It Ball, 2026-08-16). Acrylic assumed. |
| Setting | Indoor | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Hours | 07:00-04:00 daily (closes at 4 AM the next day) | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Rate per hour | PHP 700 per court per hour, 7 AM-6 PM and 12 AM-4 AM; Happy Hour PHP 550, Monday to Thursday 12-3 PM | [Baseline Pickleball Club court rates](https://baselinepickleball.club/pricing) |
| Peak rate | PHP 900 per court per hour, 6 PM-12 AM | [Baseline Pickleball Club court rates](https://baselinepickleball.club/pricing) |
| Map position | 14.5278036, 121.0822044 (OSM pin for the club; reverse geocoding places it in Calzada-Tipas, also in Taguig) | [OpenStreetMap node 13788686679 (Baseline Pickleball Club)](https://www.openstreetmap.org/node/13788686679), 2026-05-03 |
| Open now | Reviewed as operating, with four courts, in August 2026 | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Parking | Free parking in front of the club | [Baseline Pickleball Club (official site, FAQ)](https://baselinepickleball.club/) |
| Amenity: Equipment rental | Paddle rental PHP 100-200; ball machine PHP 400 per hour | [Baseline Pickleball Club (official site, fees paid at the club)](https://baselinepickleball.club/) |
| Amenity: Coaching | Beginner lessons and private sessions with certified coaches | [Baseline Pickleball Club (official site)](https://baselinepickleball.club/) |
| Amenity: Restrooms | Restroom between the courts | [Baseline Pickleball Club (official site, floor plan)](https://baselinepickleball.club/) |
| Amenity: Seating | Lounge and dining areas | [Baseline Pickleball Club (official site, house rules)](https://baselinepickleball.club/) |
| Amenity: Lights | Court lighting | [Baseline Pickleball Club (official site, damage policy)](https://baselinepickleball.club/) |

<a id="dragonsmash-taguig"></a>
## DragonSmash Taguig, Taguig

Pedro Cayetano Blvd, Taguig City. Badminton hall on Pedro Cayetano Boulevard with 18 courts: 12 for badminton and 6 multi-purpose courts set up for pickleball and table tennis. It has shower rooms, lockers and food and drinks on site.

| Fact | Value | Source or basis |
|---|---|---|
| Name | DragonSmash Taguig | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Address | Pedro Cayetano Blvd, Taguig City | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Sports | Badminton, Pickleball (also table tennis) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Courts | 18: 12 badminton courts and 6 multi-purpose courts set up for pickleball and table tennis | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Surface | A mix of wood and acrylic (shown as Wood) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Setting | indoor | Estimate. Not stated. Dink It Ball (2026-08-16) describes 'a well-lit, reliable space' with shower rooms and lockers, consistent with an enclosed hall, and comparable Metro Manila badminton halls with a published setting are indoor: The Upper Deck, Pasig (When In Manila, 2018) and The Zone, Makati ('6 Indoor Courts', Philippine Pickleball Federation list, 2024). |
| Hours | 07:00-24:00 daily | Estimate. None of the sources used gives the Taguig hall's hours. Estimate rests on the same operator's Makati hall, 'open daily from 7:00 a.m. to 12:00 a.m.' (Philippine Primer); 'daily' is supported by GMA News (2025-03-27), 'Open all week'. |
| Rate per hour | 'Straight hourly rentals run around PHP350 per hour' (a pickleball guide, so this may describe the multi-purpose courts) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Rate per hour | PHP 350 per court per hour for the badminton courts | Estimate. The Dink It Ball figure comes from a pickleball guide. The same operator's 12-court badminton hall in Makati charges PHP 350 per court per hour (GMA News, 2025-03-27; Philippine Primer, updated 2026-09-01), so the same rate is used for the badminton courts. |
| Run by | DragonSmash (also runs the Makati center) | [Tennis, pickleball, padel, and more racket sports to try this summer (GMA News)](https://www.gmanetwork.com/news/lifestyle/hobbiesandactivities/940743/tennis-pickleball-padel-and-more-racket-sports-to-try-this-summer/story/), 2025-03-27 |
| Open now | Reviewed as operating, first-hand, in August 2026 | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Showers | Shower rooms | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Lockers | Lockers | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Lights | Well-lit courts | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Café | Food and drinks on site (the kind of outlet is not stated) | Estimate. Dink It Ball (2026-08-16) says 'it has food and drinks available on-site'; whether that is a café is not stated, so the label is an inference. |

<a id="the-ardent-club"></a>
## The Ardent Club, Taguig

Warehouse off Elisco Road, Taguig City. Pickleball club in a warehouse off Elisco Road with 12 standard courts and one air-conditioned VIP court. It runs open play sessions and sells monthly memberships.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Ardent Club | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Address | Warehouse off Elisco Road, Taguig City (street number unverified) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Sports | Pickleball | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Courts | 13: 12 standard courts plus 1 air-conditioned VIP court; a second warehouse has since opened, so there may now be more | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Surface | Acrylic | Estimate. No surface published. Comparable indoor pickleball venues: The Pickle Yard 'offers three indoor acrylic courts' and DragonSmash Taguig has 'a mix of wood and acrylic' (both Dink It Ball, 2026-08-16). Acrylic assumed. |
| Setting | Indoor (a warehouse) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Hours | 07:00-02:00 daily | Estimate. No hours in the sources used. Comparables: the Activate Sports PH network runs 'Sessions from 8 AM to 2 AM' (activatesports.ph) and Baseline in Taguig is 'Open 7 days, 7AM-4AM' (baselinepickleball.club). The earlier opening and the earlier closing are used. |
| Rate per hour | PHP 700 per court per hour | Estimate. No hourly rate in the sources used; Dink It Ball gives only monthly memberships (Regular VIP PHP 15,000, Exclusive PHP 20,000). Dink It Ball (2026-08-16) says Baseline's PHP 700 per hour 'puts it on the higher end of the Taguig cluster alongside venues like The Ardent Club', and Baseline's regular rate is PHP 700 (baselinepickleball.club). PHP 700 used; it may be a lower bound. |
| Open now | Reviewed as operating, first-hand, in August 2026 (the club's own website has since gone offline) | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Air-conditioning | VIP court only | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |
| Amenity: Lights | Court lighting across the 12 standard courts | [Where to Play Pickleball in Metro Manila: A Court-by-Court Guide (Dink It Ball)](https://dinkitball.com/court-stories/where-to-play-pickleball-in-metro-manila-a-court-by-court-guide/), 2026-08-16 |

<a id="activate-one-ayala"></a>
## Activate One Ayala, Makati

Level 5, Ayala Malls One Ayala, Makati. Air-conditioned indoor pickleball venue on Level 5 of the One Ayala mall, run by Activate Sports PH. Parking is the mall's paid parking.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Activate One Ayala | [Activate Sports PH (operator site)](https://activatesports.ph/) |
| Address | Level 5, Ayala Malls One Ayala, Makati | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Sports | Pickleball | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Courts | 4 | Estimate. Court count not published by the operator or allowed press. A TikTok listing seen in search results described 'four professionally graded pickleball courts' but could not be re-verified; the operator's WCC Shaw venue has 'Five courts.' (activatesports.ph). 4 used; low confidence. |
| Surface | Acrylic | Estimate. No surface published. Comparable indoor pickleball venues are reported as acrylic: The Pickle Yard and DragonSmash Taguig (Dink It Ball, 2026-08-16). |
| Setting | Indoor, air-conditioned | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Hours | 10:00-22:00 daily | Estimate. No venue-specific hours in the sources used. The operator site gives network-wide 'Sessions from 8 AM to 2 AM'; because this venue is inside a mall, mall-style hours are assumed, with Racket Yard's 10:00 PM closing (racketyardph.com) as the Makati comparable. |
| Rate per hour | From PHP 900 per court per hour (the operator's starting rate) | [Activate Sports PH (operator site)](https://activatesports.ph/) |
| Run by | Activate Sports PH | [Activate Sports PH (operator site)](https://activatesports.ph/) |
| Map position | 14.550467, 121.027929 (centre of the One Ayala complex; the venue is on Level 5) | [OpenStreetMap way 270018476 (One Ayala)](https://www.openstreetmap.org/way/270018476) |
| Open now | Listed as open in a guide updated October 2026 | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Amenity: Air-conditioning | Fully air-conditioned | [Here's Where To Play Pickleball In Manila (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/pickleball-courts-metro-manila/), 2026-09-07 |
| Amenity: Parking | Paid parking in the mall | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |

<a id="ymca-makati"></a>
## YMCA Makati, Makati

7 Sacred Heart St, Makati City, Metro Manila 1203. YMCA center whose indoor FIBA-standard basketball court is rented as two badminton or pickleball courts on weekdays, 8 AM to 5 PM.

| Fact | Value | Source or basis |
|---|---|---|
| Name | YMCA Makati | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Address | 7 Sacred Heart St, Makati City, Metro Manila 1203 | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Sports | Badminton, Pickleball (also basketball and volleyball) | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Courts | 2 courts available for badminton and pickleball | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Courts | Shown as 1 badminton and 1 pickleball | Estimate. The official page lists '2 Courts available' for 'Badminton and Pickleball' with no per-sport split; the courts are shared, so the site shows one of each. |
| Surface | Wood | Estimate. Not stated; the courts are laid out on the YMCA's indoor 'FIBA-standard basketball court'. Comparable Makati badminton surface: The Zone's 'Wood Court' (8List, 2022-09-27). Wood assumed. |
| Setting | Indoor | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Hours | 08:00-17:00, weekdays only | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Rate per hour | PHP 896 per court per hour | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Run by | YMCA Makati, Inc | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |
| Map position | 14.5645347, 121.0137136 | [OpenStreetMap node 11839628095 (YMCA of Makati)](https://www.openstreetmap.org/node/11839628095), 2024-04-23 |
| Open now | Current rates and a court booking link on the official page (copyright 2026) | [Court and Gym - YMCA Makati (official site)](https://ymcamakati.org/court-and-gym/) |

<a id="rizal-memorial-tennis-center"></a>
## Rizal Memorial Tennis Center, Manila

Rizal Memorial Sports Complex, Pablo Ocampo Sr. St., Malate, Manila 1004. Outdoor hard tennis courts at the Rizal Memorial Sports Complex, run by the Philippine Sports Commission; they hosted the WTA 125 Philippine Women's Open in 2026. The PSC rents four courts per hourly slot.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Rizal Memorial Tennis Center | [Philippine Women's Open 2026 Overview \| WTA Official](https://www.wtatennis.com/tournaments/1153/manila-125/2026), 2026-01 |
| Address | Rizal Memorial Sports Complex, Pablo Ocampo Sr. St., Malate, Manila 1004 | [Facilities and Venues (Philippine Sports Commission), search-result snippet](https://psc.gov.ph/en/facilities-and-venues.html) (search-result snippet) |
| Address | Pablo Ocampo Street, Malate, Manila 1004 | [Nominatim reverse geocode of the OSM tennis pitches (OpenStreetMap)](https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=14.56279&lon=120.99355&zoom=18), accessed 2026-11-27 |
| Sports | Tennis | [Game, set, match: Rizal Memorial tennis courts open to the public (radar.ph)](https://radar.ph/game-set-match-rizal-memorial-tennis-courts-open-to-the-public/), 2026-04-05 |
| Courts | 4 courts available per public booking slot (the complex has more courts) | [Game, set, match: Rizal Memorial tennis courts open to the public (radar.ph)](https://radar.ph/game-set-match-rizal-memorial-tennis-courts-open-to-the-public/), 2026-04-05 |
| Surface | Hard (outdoor) | [Philippine Women's Open 2026 Overview \| WTA Official](https://www.wtatennis.com/tournaments/1153/manila-125/2026), 2026-01 |
| Setting | Outdoor | [Philippine Women's Open 2026 Overview \| WTA Official](https://www.wtatennis.com/tournaments/1153/manila-125/2026), 2026-01 |
| Hours | 06:00-22:00 daily | [Here's how you can book a tennis court at the Rizal Memorial Sports Complex (PhilSTAR Life)](https://philstarlife.com/self/818800-book-tennis-court-rizal-memorial-sports-complex), 2026-04-01 |
| Rate per hour | PHP 600 per hour, 6 AM-5 PM | [Here's how you can book a tennis court at the Rizal Memorial Sports Complex (PhilSTAR Life)](https://philstarlife.com/self/818800-book-tennis-court-rizal-memorial-sports-complex), 2026-04-01 |
| Peak rate | PHP 1,000 per hour, 5 PM-10 PM | [Game, set, match: Rizal Memorial tennis courts open to the public (radar.ph)](https://radar.ph/game-set-match-rizal-memorial-tennis-courts-open-to-the-public/), 2026-04-05 |
| Run by | Philippine Sports Commission | [Game, set, match: Rizal Memorial tennis courts open to the public (radar.ph)](https://radar.ph/game-set-match-rizal-memorial-tennis-courts-open-to-the-public/), 2026-04-05 |
| Map position | 14.56272, 120.99363 (centre of the six mapped tennis pitches) | [OpenStreetMap tennis pitches at Rizal Memorial Sports Complex (six pitch ways, 190723332 to 190723339)](https://www.openstreetmap.org/way/190723335), accessed 2026-11-27 |
| Open now | Public hourly reservations opened by the PSC in April 2026 | [Game, set, match: Rizal Memorial tennis courts open to the public (radar.ph)](https://radar.ph/game-set-match-rizal-memorial-tennis-courts-open-to-the-public/), 2026-04-05 |
| Amenity: Lights | Lights: the PSC's 2026 venue rate sheet prices the Tennis Center with 'Lights included' | [PSC venue rate sheet, January 2026 (VenueRates.pdf), search-result snippet](https://psc.gov.ph/psc_site/wp-content/uploads/2026/01/VenueRates.pdf), 2026-01 (search-result snippet) |

<a id="paddiemates-pickleball-hub"></a>
## Paddiemates Pickleball Hub, Manila

5th Floor of Adriatico Square, M. Adriatico, Malate, Manila. Indoor pickleball venue on the 5th floor of Adriatico Square in Malate with three air-conditioned acrylic courts. Courts rent by the hour from noon to 6 PM; evenings run as open play priced per player.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Paddiemates Pickleball Hub (spelling as printed in the guide; no second source used here confirms it) | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Address | 5th Floor of Adriatico Square, M. Adriatico, Malate, Manila | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Sports | Pickleball | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Courts | 3 | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Surface | Acrylic (cushioned pro courts) | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Setting | Indoor | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Hours | 12:00-22:00, Monday to Sunday | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Rate per hour | PHP 800 per court per hour, 12 NN-6 PM; from 6 PM to 10 PM the venue runs open play at PHP 400 per player, and no evening court rate is published | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Map position | 14.572633, 120.984327 (centre of the Adriatico Square building, not the court) | [OpenStreetMap way 38744074 (Adriatico Square building)](https://www.openstreetmap.org/way/38744074) |
| Open now | Listed with its address, rates and hours in April 2026 | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Amenity: Air-conditioning | Air-conditioned courts | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Amenity: Parking | Basement parking, PHP 60 flat for the first 4 hours | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Amenity: Café | Café on site | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Amenity: Showers | Shower area | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Amenity: Lockers | Locker area | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |

<a id="the-good-rally-sports-club"></a>
## The Good Rally Sports Club, Pasig

239 Sandoval Avenue, Pinagbuhatan, Pasig City. Pickleball club in Pinagbuhatan with five courts built to Professional Pickleball Association standards, open 24 hours. It has air-conditioned changing rooms with showers, free parking, a lounge and an on-site café.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Good Rally Sports Club | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Address | 239 Sandoval Avenue, Pinagbuhatan, Pasig City | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Sports | Pickleball | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Courts | 5 courts built to Professional Pickleball Association standards | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Surface | Acrylic | Estimate. No surface published; the courts are 'built to Professional Pickleball Association standards' (PhilSTAR Life, 2026-10-21). Comparable dedicated pickleball courts with a published surface are acrylic: Paddiemates, Manila ('acrylic cushioned pro courts', Shopee blog, 2026-04-14), Dink & Shot, Marikina ('Hard acrylic · silica sand', book.dinkandshot.com) and The Pickle Yard ('three indoor acrylic courts', Dink It Ball, 2026-08-16). |
| Setting | indoor | Estimate. No source states indoor, covered or outdoor. Most standalone Metro Manila pickleball clubs with a published setting are indoor (Baseline, The Ardent Club, Paddiemates, KALARÔ, The Dink Loft, The Pickle Yard), one is covered (Dink & Shot) and one outdoor (Courtside Alley). The Dink Loft, also open 24 hours, is indoor. |
| Hours | Open 24 hours, daily | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Rate per hour | PHP 500, Monday to Thursday 4 AM-4 PM; PHP 700 all day Friday to Sunday (the article does not state the unit; per court per hour assumed) | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Peak rate | PHP 700, Monday to Thursday 4 PM-4 AM | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Open now | In its soft-opening phase as of 21 October 2026 | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Changing rooms | Air-conditioned changing rooms | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Showers | Hot and cold showers | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Restrooms | Restrooms | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Parking | Complimentary parking | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Café | On-site Rabbit Cafe | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Seating | Common areas and a lounge | [This celebrity-owned pickleball club is open 24/7 (PhilSTAR Life)](https://philstarlife.com/self/230683-new-finds-the-good-rally-24-hour-pickleball-pasig), 2026-10-21 |
| Amenity: Lights | Court lighting | Estimate. Inference: courts are rented through the night (PHP 700 from 4 PM to 4 AM, PhilSTAR Life, 2026-10-21), which requires court lighting; the article does not mention lighting. |

<a id="sm-pickleball-sm-city-east-ortigas"></a>
## SM Pickleball – SM City East Ortigas, Pasig

SM City East Ortigas, Ortigas Avenue Ext., Brgy. Sta. Lucia, Pasig City. SM Pickleball facility at SM City East Ortigas on Ortigas Avenue Extension, which SM describes as six courts with a dedicated private court. It opened on 25 September 2026.

| Fact | Value | Source or basis |
|---|---|---|
| Name | SM Pickleball – SM City East Ortigas | [SM Pickleball expands to SM City East Ortigas (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-pickleball-expands-to-sm-city-east-ortigas), 2026-10-09 |
| Address | SM City East Ortigas, Ortigas Avenue Ext., Brgy. Sta. Lucia, Pasig City | [SM City East Ortigas – mall directory (SM Supermalls)](https://www.smsupermalls.com/mall-directory/sm-city-east-ortigas/information) |
| Sports | Pickleball | [SM Pickleball expands to SM City East Ortigas (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-pickleball-expands-to-sm-city-east-ortigas), 2026-10-09 |
| Courts | 6 courts with a dedicated private court (as published; it is not stated whether the private court is one of the six) | [SM Pickleball expands to SM City East Ortigas (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-pickleball-expands-to-sm-city-east-ortigas), 2026-10-09 |
| Surface | Acrylic | Estimate. SM publishes no court surface for its pickleball sites. Dedicated pickleball courts with a published surface in this research are acrylic: Dink & Shot, Marikina ('Hard acrylic · silica sand', book.dinkandshot.com) and Neopolitan Brittany, QC ('silica-sand infused acrylic paint as top layer', Shopee blog, 2026-04-14), the comparables used for SM's Muntinlupa and Sta. Mesa courts. SM mentions a 'modular court approach' (SM, 2026-01-07), so modular tiles are possible. |
| Setting | indoor | Estimate. Not published: SM's 9 Oct 2026 release and its Philstar reprint (12 Oct 2026) give no location within the mall. On SM's own court table, 5 of its 8 other Metro Manila permanent sites are inside the mall or on the ground floor (Four E-Com, Southmall, Novaliches, Marikina, and Muntinlupa, which SM calls indoor) and 3 are on a rooftop or parking deck (Sta. Mesa, Center Shaw, Bicutan), so indoor is used. |
| Hours | 10:00-21:00 daily | Estimate. Not published for East Ortigas. The courts are taken to be inside the mall (see setting), and SM's in-mall courts close with the mall: SM Center Muntinlupa's indoor courts are published as 10 AM-9 PM and Southmall's close at 9 PM, and the mall itself is open 10:00 AM-9:00 PM (SM directory). SM's rooftop and standalone sites run later (Four E-Com 10 AM-11 PM, Center Shaw 10 AM-midnight), so the real closing time may be later. |
| Rate per hour | PHP 600 per court per hour | Estimate. Not published for East Ortigas. SM's most recent published SM Pickleball rate is 'Php 600 per hour for court rental' at the six-court SM Four E-Com Center (SM, 2026-05-04). Earlier SM sites charged PHP 450 per hour (SM City Bicutan, 2025-06-10; Sta. Mesa, Bicutan and Marikina, 2025-05-02), so the real rate is likely between PHP 450 and PHP 600. |
| Run by | SM Sports & Leisure Centers (SM Supermalls) | [SM Pickleball expands to SM City East Ortigas (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-pickleball-expands-to-sm-city-east-ortigas), 2026-10-09 |
| Open now | The courts officially opened on 25 September 2026 | [SM Pickleball expands to SM City East Ortigas (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-pickleball-expands-to-sm-city-east-ortigas), 2026-10-09 |
| Amenity: Equipment rental | Paddle rental | Estimate. Not stated for East Ortigas. Other SM Pickleball sites list paddle rental: 'Paddles available at ₱100' (SM City Bicutan, SM, 2025-06-10) and 'Php 100 per paddle rental' (SM Four E-Com Center, SM, 2026-05-04). |

<a id="the-upper-deck"></a>
## The Upper Deck, Pasig

6/F, Ortigas Technopoint Building, 1 Doña Julia Vargas Ave, Pasig. Badminton and basketball gym on the 6th floor of Ortigas Technopoint with seven indoor badminton courts on wooden floors. Courts can be booked with or without air-conditioning.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Upper Deck | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Address | 6/F, Ortigas Technopoint Building, 1 Doña Julia Vargas Ave, Pasig (floor and building from 2018; Federal Land gives 'Ortigas, Pasig' in 2026) | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Sports | Badminton (the venue also has basketball courts) | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Courts | 7 badminton courts | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Surface | Wood (wooden floors, 2018) | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Setting | Indoor | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Hours | 06:00-24:00 | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Rate per hour | PHP 320 per court per hour | Estimate. No badminton court rate is published. Federal Land's PHP 3,000 / PHP 6,000 figures appear to be basketball rates (without and with air-conditioning), and it also lists 'PHP 50/head (players and guests)'. Estimate is the median of private badminton court rates from 8List (2022-09-27): Chut's (QC) PHP 320 daytime, Katipunan Prime (Marikina) PHP 350, Dominance (Makati) PHP 400, The Zone (Makati) PHP 300 Taraflex / PHP 250 wood, Powerplay (QC) PHP 300, Power Up (QC) PHP 350. These figures predate 2024, so PHP 320 is probably low for 2026. |
| Open now | Listed with current hours and rental rates in May 2026 | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Amenity: Air-conditioning | Air-conditioned and non-air-conditioned court options | [8 Indoor Basketball Courts For Rent in Manila (Federal Land Knowledge Hub)](https://federalland.ph/knowledge-hub/indoor-basketball-courts-for-rent-in-manila/), 2026-05-02 |
| Amenity: Showers | Shower rooms (2018) | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Amenity: Lockers | Lockers; bring your own lock (2018) | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Amenity: Parking | Free parking (2018); Federal Land (2026) says 'ample parking' | [LOOK: This Gym in Ortigas Has Badminton and Basketball Courts inside! (When In Manila)](https://www.wheninmanila.com/look-this-gym-in-ortigas-has-badminton-and-basketball-courts/), 2018-06-09 |
| Amenity: Lights | Court lighting | Estimate. Inference: indoor courts with listed hours until 12 AM (Federal Land, 2026-05-02) must be lit; lighting is not mentioned. |

<a id="sm-active-hub-pickleball-courts-sm-center-shaw"></a>
## SM Active Hub Pickleball Courts – SM Center Shaw, Mandaluyong

SM Center Shaw (3rd Level, Rooftop), Shaw Boulevard, Brgy. Pleasant Hills, Mandaluyong City. Three outdoor permanent pickleball courts on the 3rd-level rooftop of SM Center Shaw, set up by SM with Paloo. SM lists them as open daily from 10 AM to midnight.

| Fact | Value | Source or basis |
|---|---|---|
| Name | SM Active Hub Pickleball Courts – SM Center Shaw | [SM Active Hub pickleball courts (SM Supermalls)](https://www.smsupermalls.com/sm-active-hub-pickleball-courts) |
| Address | Shaw Boulevard, Brgy. Pleasant Hills, Mandaluyong City | [SM Center Shaw – mall directory (SM Supermalls)](https://www.smsupermalls.com/mall-directory/sm-cherry-shaw/information) |
| Address | Courts on the 3rd Level, Rooftop | [SM Active Hub pickleball courts (SM Supermalls)](https://www.smsupermalls.com/sm-active-hub-pickleball-courts) |
| Sports | Pickleball | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Courts | 3 courts (3rd Level, Rooftop) | [SM Active Hub pickleball courts (SM Supermalls)](https://www.smsupermalls.com/sm-active-hub-pickleball-courts) |
| Surface | Acrylic | Estimate. SM publishes no court surface for its pickleball sites. Dedicated pickleball courts with a published surface in this research are acrylic: Dink & Shot, Marikina ('Hard acrylic · silica sand', book.dinkandshot.com) and Neopolitan Brittany, QC ('silica-sand infused acrylic paint as top layer', Shopee blog, 2026-04-14), the comparables used for SM's Muntinlupa and Sta. Mesa courts. SM mentions a 'modular court approach' (SM, 2026-01-07), so modular tiles are possible. |
| Setting | Outdoor | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Hours | 10:00-24:00 daily (SM's older court table lists 2 PM-11 PM; the newer figure is used) | [8 Side Quests (and a Refuel Menu) You Can Unlock at SM Center Shaw (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/8-side-quests-and-a-refuel-menu-you-can-unlock-at-sm-center-shaw), 2026-11-11 |
| Rate per hour | PHP 450 per court per hour | Estimate. Not published for SM Center Shaw. SM's published court rental at its rooftop and parking-deck pickleball sites is PHP 450 per hour ('rent a court for ₱450/hour' at SM City Bicutan, SM, 2025-06-10; PHP 450 per hour at Sta. Mesa, Bicutan and Marikina, SM, 2025-05-02). The newer SM Four E-Com Center charges PHP 600 per hour (SM, 2026-05-04), so the real rate could be up to PHP 600. |
| Run by | SM Supermalls (SM Sports and Lifestyle Center), in partnership with Paloo | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Open now | Listed by SM in November 2026 as open daily, 10 AM to midnight | [8 Side Quests (and a Refuel Menu) You Can Unlock at SM Center Shaw (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/8-side-quests-and-a-refuel-menu-you-can-unlock-at-sm-center-shaw), 2026-11-11 |
| Amenity: Café | Café in the mall (Oliver's Coffee), not court-side | [8 Side Quests (and a Refuel Menu) You Can Unlock at SM Center Shaw (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/8-side-quests-and-a-refuel-menu-you-can-unlock-at-sm-center-shaw), 2026-11-11 |
| Amenity: Equipment rental | Paddle rental | Estimate. Not stated for SM Center Shaw. Other SM Pickleball sites list paddle rental: 'Paddles available at ₱100' (SM City Bicutan, SM, 2025-06-10) and 'Php 100 per paddle rental' (SM Four E-Com Center, SM, 2026-05-04). |
| Amenity: Lights | Court lighting | Estimate. Inference: outdoor rooftop courts scheduled until 12 AM (SM, 2026-11-11) must be lit; lighting is not mentioned. |

<a id="avari-tennis-studio"></a>
## AVARI Tennis Studio, Mandaluyong

Level 5, The Podium, 12 ADB Ave., Ortigas Center, Mandaluyong City. Indoor tennis simulator studio on Level 5 of The Podium with three glass-enclosed simulator courts, which are training bays rather than full-size tennis courts. Coaching, racket rental and a café are on site.

| Fact | Value | Source or basis |
|---|---|---|
| Name | AVARI Tennis Studio | [Game, Set, AVARI: Manila's New Indoor Tennis Studio Is Ready To Rally (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/avari-tennis-studio-the-podium-manila/), 2026-08-26 |
| Address | Level 5 of The Podium Mall, Ortigas Center, Mandaluyong City | [Game, Set, AVARI: Manila's New Indoor Tennis Studio Is Ready To Rally (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/avari-tennis-studio-the-podium-manila/), 2026-08-26 |
| Address | The Podium: 12 ADB Ave., Ortigas Center, Mandaluyong City, 1550 Metro Manila | [The Podium (official mall website)](https://thepodium.com.ph/) |
| Sports | Tennis (simulators) | [Avari – The Podium (tenant page)](https://thepodium.com.ph/store/avari/) |
| Courts | 3 glass-enclosed simulator courts (simulator bays, not regulation tennis courts) | [Game, Set, AVARI: Manila's New Indoor Tennis Studio Is Ready To Rally (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/avari-tennis-studio-the-podium-manila/), 2026-08-26 |
| Surface | Hard | Estimate. No surface type is named. Lifestyle Asia (2026-08-26) describes the floor as 'tournament-grade paint calibrated to simulate an actual court', which reads as a painted hard court; comparable: One Court in Quezon City, also an indoor tennis venue, is an 'indoor hardcourt' (Tennisitas Group site). |
| Setting | Indoor | [Game, set, match: Inside Manila's first indoor tennis simulator (Daily Tribune)](https://tribune.net.ph/2026/08/27/game-set-match-inside-manilas-first-indoor-tennis-simulator), 2026-08-28 |
| Hours | 10:00-22:00 | [Avari – The Podium (tenant page)](https://thepodium.com.ph/store/avari/) |
| Rate per hour | PHP 1,500 per hour for a solo session without a coach; PHP 2,250 per hour with a coach for 1-2 people (soft-opening prices, July 2026) | [Tennis studio AVARI offers practice simulations (BusinessWorld)](https://bworldonline.com/arts-and-leisure/2026/07/03/760740/tennis-studio-avari-offers-practice-simulations/), 2026-07-03 |
| Open now | Featured as operating in August 2026 | [Game, set, match: Inside Manila's first indoor tennis simulator (Daily Tribune)](https://tribune.net.ph/2026/08/27/game-set-match-inside-manilas-first-indoor-tennis-simulator), 2026-08-28 |
| Amenity: Coaching | Coaching and training programs | [Game, Set, AVARI: Manila's New Indoor Tennis Studio Is Ready To Rally (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/avari-tennis-studio-the-podium-manila/), 2026-08-26 |
| Amenity: Equipment rental | Racket rentals and demo rackets | [Game, Set, AVARI: Manila's New Indoor Tennis Studio Is Ready To Rally (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/avari-tennis-studio-the-podium-manila/), 2026-08-26 |
| Amenity: Café | Attached café | [Tennis studio AVARI offers practice simulations (BusinessWorld)](https://bworldonline.com/arts-and-leisure/2026/07/03/760740/tennis-studio-avari-offers-practice-simulations/), 2026-07-03 |
| Amenity: Parking | Paid mall parking at The Podium | [Parking – The Podium](https://thepodium.com.ph/parking/) |

<a id="pickleball-junction"></a>
## Pickleball Junction, Pasig

10 Brixton Street, Kapitolyo, Pasig. Pickleball club on Brixton Street in Kapitolyo, Pasig, that rents courts to groups and runs regular open play sessions.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Pickleball Junction | [Here's Where To Play Pickleball In Manila (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/pickleball-courts-metro-manila/), 2026-09-07 |
| Address | 10 Brixton Street, Kapitolyo, Pasig | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |
| Sports | Pickleball (group court bookings and open play) | [Here's Where To Play Pickleball In Manila (Lifestyle Asia)](https://lifestyleasia-onemega.com/self/wellness/pickleball-courts-metro-manila/), 2026-09-07 |
| Courts | 4 | Estimate. None of the sources used gives a court count (Lifestyle Asia, The POST and What's On MNL, checked again on 27 Nov 2026). Estimated from the ten standalone Metro Manila pickleball clubs in this research with published counts: The Pickle Spot 2, Courtside Alley 2, Paddiemates 3, The Pickle Yard 3, Baseline 4, KALARÔ 5, The Good Rally 5, Dink & Shot 6, The Dink Loft 6, The Ardent Club 13. Median 4.5, rounded down to 4. |
| Surface | Acrylic | Estimate. Not published. Comparable dedicated pickleball clubs with a published surface are acrylic: Paddiemates (Shopee blog, 2026-04-14), Dink & Shot (book.dinkandshot.com) and The Pickle Yard (Dink It Ball, 2026-08-16). |
| Setting | indoor | Estimate. Not published. Most standalone Metro Manila pickleball clubs with a published setting are indoor (Baseline, The Ardent Club, Paddiemates, KALARÔ, The Dink Loft, The Pickle Yard); one is covered (Dink & Shot) and one outdoor (Courtside Alley). |
| Hours | 10:00-23:00 daily | Estimate. Not published. Based on sourced comparables: SM Center Shaw pickleball daily 10am-12am (SM, 2026-11-11) and SM Four E-Com Center daily 10:00 AM-11:00 PM (SM, 2026-05-04). These are mall-run sites rather than standalone clubs, so this is a weak estimate. |
| Rate per hour | PHP 500 per court per hour | Estimate. Not published. Median of sourced standard pickleball court rates nearby: The Good Rally (Pasig) PHP 500 off-peak (PhilSTAR Life, 2026-10-21), SM City Bicutan PHP 450 (SM, 2025-06-10) and SM Four E-Com Center PHP 600 (SM, 2026-05-04). |
| Open now | Listed with court hire and regular open play in a guide updated October 2026 | [Pickleball and Padel Courts in Manila: 11 Places to Play (What's On MNL)](https://whatsonmnl.com/blog/pickleball-and-padel-courts-manila), 2026-10 |

<a id="kalaro"></a>
## KALARÔ, Quezon City

No. 3 1st Street, Brgy. Valencia, New Manila, Quezon City. Pickleball complex in New Manila with five indoor US-standard courts. It has an air-conditioned changing and shower area, a loft lounge and limited on-site parking; a ₱100 daily access pass applies per person.

| Fact | Value | Source or basis |
|---|---|---|
| Name | KALARÔ | [KALARÔ® \| Pickleball Courts in New Manila, Quezon City](https://hello-kalaro.ph/), accessed 2026-11-27 |
| Address | No. 3 1st Street, Brgy. Valencia, New Manila, Quezon City | [KALARÔ: A new pickleball court for fun games, community opens in QC (PhilSTAR Life)](https://philstarlife.com/self/754221-kalaro-new-pickleball-court-quezon-city), 2026-05-24 |
| Sports | Pickleball | [FAQs \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/faqs/), accessed 2026-11-27 |
| Courts | 5 | [FAQs \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/faqs/), accessed 2026-11-27 |
| Surface | Acrylic | Estimate. No surface published. Sourced dedicated pickleball venues nearby use acrylic: Dink & Shot, Marikina ('Hard acrylic · silica sand', venue site, 2026) and Neopolitan Brittany Pickleball Club, QC ('silica-sand infused acrylic paint as top layer', Shopee blog, 2026-04-14). |
| Setting | Indoor (five US-standard indoor courts) | [About Us \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/about-us/), accessed 2026-11-27 |
| Hours | 07:00-22:00 daily | [FAQs \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/faqs/), accessed 2026-11-27 |
| Rate per hour | PHP 650 per court per hour on weekdays; PHP 750 on weekends and holidays; plus a PHP 100 daily access pass per person | [FAQs \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/faqs/), accessed 2026-11-27 |
| Open now | Weekly open-play schedule on the venue site in November 2026 | [Open Play \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/openplay/), accessed 2026-11-27 |
| Amenity: Lights | Professional lighting | [About Us \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/about-us/), accessed 2026-11-27 |
| Amenity: Showers | Shower rooms in an air-conditioned grooming space | [About Us \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/about-us/), accessed 2026-11-27 |
| Amenity: Changing rooms | Changing rooms | [About Us \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/about-us/), accessed 2026-11-27 |
| Amenity: Restrooms | Restrooms | [KALARÔ: A new pickleball court for fun games, community opens in QC (PhilSTAR Life)](https://philstarlife.com/self/754221-kalaro-new-pickleball-court-quezon-city), 2026-05-24 |
| Amenity: Parking | Limited on-site parking | [FAQs \| Kalarô \| Pickleball Courts in Quezon City](https://hello-kalaro.ph/faqs/), accessed 2026-11-27 |
| Amenity: Seating | Loft lounge and mezzanine | Estimate. Inference: the About page lists 'A loft space to unwind' and the FAQ asks guests to eat 'in the lounge or mezzanine' (hello-kalaro.ph). |

<a id="one-court"></a>
## One Court, Quezon City

71 Timog Avenue, Quezon City. Indoor tennis hardcourt on Timog Avenue, booked by the hour through the Tennisitas Group site. Bookings require an in-house ballboy at ₱100 an hour, and the venue also runs open play and group classes.

| Fact | Value | Source or basis |
|---|---|---|
| Name | One Court | [TikTok video by @doubleswooshtennis (search-result title; the page was not opened)](https://www.tiktok.com/@doubleswooshtennis/video/7616705279744314645), 2026-03-13 (search-result snippet) |
| Address | 71 Timog Avenue, Quezon City | [TikTok video by @doubleswooshtennis (search-result title; the page was not opened)](https://www.tiktok.com/@doubleswooshtennis/video/7616705279744314645), 2026-03-13 (search-result snippet) |
| Sports | Tennis | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Courts | 1 | Estimate. Inference: the operator's booking site lists each court of its other venues as a separate resource (e.g. 'Two Courts East (Blue 1)', 'Two Courts East (Blue 2)') but lists 'One Court' as a single resource; the venue name also indicates one court. |
| Surface | Hard: 'indoor hardcourt' (from the operator's 'Orange Court' listing, taken to be One Court) | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Setting | Indoor (the operator's courts have a roof) | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Hours | 06:00-24:00 daily | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Rate per hour | PHP 800 per court per hour, plus a required in-house ballboy at PHP 100 per hour | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Run by | Tennisitas Group | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Open now | One Court open plays and weekly group classes listed on the operator's booking site, 27 November 2026 | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Amenity: Parking | Front parking slots, first come, first served | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Amenity: Lights | Lights included in open-play fees | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Amenity: Coaching | In-house coaching or a hitting partner on request | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Amenity: Equipment rental | Racket rental included with group classes (no stand-alone rental price is published) | [TENNISITAS GROUP \| Scheduling and Booking Website](https://tennisitasgroup.com/v2/), accessed 2026-11-27 |
| Area | Timog Avenue, Diliman (the barangay of No. 71 is not published; the avenue runs through South Triangle, Paligsahan and Sacred Heart) | [OpenStreetMap way 149830435 (Timog Avenue, Diliman, Quezon City)](https://www.openstreetmap.org/way/149830435) |

<a id="amoranto-sports-complex"></a>
## Amoranto Sports Complex, Quezon City

140 Don A. Roces Ave., Brgy. Paligsahan, Quezon City. City-run complex on Roces Avenue whose open-air tennis court rents by the hour, 8 AM to 5 PM. It also rents an open badminton court (₱75 an hour by day, ₱120 at night) and has basement and multi-level parking.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Amoranto Sports Complex | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Address | 140 Don A. Roces Ave., Brgy. Paligsahan, Quezon City | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Sports | Tennis | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Also on site | An open badminton court (shared with open volleyball and 3x3 half-court use), PHP 75 per hour by day and PHP 120 by night, 8 AM-8 PM. It has its own rates and hours, so the listing names it in the description and lists only the tennis court as bookable | [QC Citizen's Charter 2025: Open Badminton, Open Volleyball, Open 3x3 Half Court (Amoranto Sports Complex)](https://quezoncity.gov.ph/wp-content/uploads/2025/04/Open-BadmintonOpen-Volleyball-Open-3x3-Half-Court.pdf), 2025-04 |
| Courts | 1 tennis court | Estimate. No count published. The city page lists a single 'TENNIS COURT' facility and describes an 'open tennis court' (singular). The combined open badminton, volleyball and 3x3 half-court facility has its own rates and hours, so it is named in the description rather than listed as a bookable court. |
| Surface | Hard | Estimate. No surface published for Amoranto. Comparables: the public outdoor tennis courts at Rizal Memorial in Manila are 'Outdoor Hard' (WTA, 2026), and One Court in QC is an 'indoor hardcourt' (Tennisitas Group site). Hard assumed. |
| Setting | Outdoor (open tennis court) | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Hours | Tennis court 08:00-17:00 daily, except days reserved for its exclusive use | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Rate per hour | PHP 100 per court per hour by day; PHP 150 at night (the night start time is not stated, and regular tennis hours end at 5 PM) | [QC Citizen's Charter 2025: Tennis Court (Amoranto Sports Complex)](https://quezoncity.gov.ph/wp-content/uploads/2025/04/Tennis-Court.pdf), 2025-04 |
| Run by | Quezon City Government (Amoranto Sports Complex office) | [QC Citizen's Charter 2025: Tennis Court (Amoranto Sports Complex)](https://quezoncity.gov.ph/wp-content/uploads/2025/04/Tennis-Court.pdf), 2025-04 |
| Map position | 14.6299108, 121.0233303 (centre of the complex) | [OpenStreetMap way 198130737 (Amoranto Sports Complex)](https://www.openstreetmap.org/way/198130737) |
| Open now | City page updated 16 July 2026 lists the tennis court as operational daily | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Amenity: Parking | Basement (74 slots) and multi-level (154 slots) parking | [Amoranto Sports Complex - Quezon City Government](https://quezoncity.gov.ph/departments/amoranto-sports-complex/), 2026-07-16 |
| Amenity: Lights | Night lights available | [QC Citizen's Charter 2025: Tennis Court (Amoranto Sports Complex)](https://quezoncity.gov.ph/wp-content/uploads/2025/04/Tennis-Court.pdf), 2025-04 |

<a id="the-dink-loft"></a>
## The Dink Loft, Marikina

7th Street, Brgy Santo Nino, Marikina City. Indoor pickleball facility in Santo Niño, Marikina, with six courts open 24 hours a day. Courts are ₱600 an hour plus a ₱100 entrance fee per player; there is an air-conditioned café, paddle rental and six parking slots.

| Fact | Value | Source or basis |
|---|---|---|
| Name | The Dink Loft | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Address | 7th Street, Brgy Santo Nino, Marikina City | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Sports | Pickleball | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Courts | 6 professional-grade courts | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Surface | Acrylic | Estimate. The site says only 'Smooth and professional court surfaces'. Nearby sourced comparable Dink & Shot, Marikina uses 'Hard acrylic · silica sand' (venue site, 2026), and Neopolitan Brittany Pickleball Club, QC uses an acrylic top layer (Shopee blog, 2026-04-14). |
| Setting | Indoor | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Hours | Open 24 hours a day, 7 days a week | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Rate per hour | PHP 600 per court per hour, plus a PHP 100 entrance fee per person | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Run by | The Dink Loft, Inc. | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Open now | Live court booking on the venue site in November 2026 | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Parking | Six on-site parking slots | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Restrooms | Fully air-conditioned restrooms | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Café | An air-conditioned café | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Equipment rental | Paddle rental | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Lights | Well-lit courts | [The Dink Loft (venue website)](https://thedinkloft.com/), accessed 2026-11-27 |
| Amenity: Seating | Private lounge area | Estimate. Inference from 'A private lounge area' listed among the facility's amenities (thedinkloft.com FAQ). |

<a id="sm-active-hub-pickleball-courts-sm-center-muntinlupa"></a>
## SM Active Hub Pickleball Courts – SM Center Muntinlupa, Muntinlupa

2nd Level, Expansion Area, SM Center Muntinlupa, National Road, Tunasan, Muntinlupa City. Four indoor permanent pickleball courts in the 2nd-level expansion area of SM Center Muntinlupa, opened by SM with Paloo and open 10 AM to 9 PM.

| Fact | Value | Source or basis |
|---|---|---|
| Name | SM Active Hub pickleball courts at SM Center Muntinlupa | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Address | 2nd Level, Expansion Area, SM Center Muntinlupa | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Address | National Road, Tunasan, Muntinlupa 1773 (the mall's street address) | [OpenStreetMap way 131228339 (SM Center Muntinlupa)](https://www.openstreetmap.org/way/131228339) |
| Sports | Pickleball | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Courts | 4 indoor permanent courts | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Surface | Acrylic | Estimate. SM does not publish court surfaces. Sourced dedicated pickleball courts in this research use acrylic (Dink & Shot, Marikina; Neopolitan Brittany, QC). SM also mentions a 'modular court approach' (SM, 2026-01-07), so modular tiles are possible. |
| Setting | Indoor | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Hours | 10:00-21:00 | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Hours | Daily, 10:00-21:00 (the mall's opening-hours tag) | [OpenStreetMap way 131228339 (SM Center Muntinlupa)](https://www.openstreetmap.org/way/131228339) |
| Rate per hour | PHP 450 per court per hour | Estimate. No rate published for this mall. Published SM Active Hub and Paloo court rental rates: SM City Sta. Mesa and SM City Marikina PHP 450 per hour (SM, 2025-05-02); SM City Bicutan, Parañaque PHP 450 per hour (SM, 2025-06-10); Four E-Com Center, Pasay PHP 600 per hour (a premium six-court venue, SM, 2026-05-04). Median PHP 450. |
| Run by | SM Supermalls (SM Sports and Lifestyle Center), opened in partnership with Paloo | [SM Supermalls expands its nationwide presence for Pickleball (SM Supermalls)](https://www.smsupermalls.com/whats-new/entertainment/sm-supermalls-expands-its-nationwide-presence-for-pickleball), 2026-01-07 |
| Map position | 14.377299, 121.0451252 (centre of the mall) | [OpenStreetMap way 131228339 (SM Center Muntinlupa)](https://www.openstreetmap.org/way/131228339) |
| Open now | Opening of the courts cited in SM's 29 May 2026 release | [SM Active Hub Leads the Philippine Pickleball Boom with 86 Courts Nationwide (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-active-hub-leads-the-philippine-pickleball-boom-with-86-courts-nationwide), 2026-05-29 |
| Amenity: Lights | Lit indoor courts | Estimate. Inference: indoor mall courts operating until 9 PM need artificial lighting. |

<a id="courtside-alley"></a>
## Courtside Alley, Muntinlupa

The Terminal, 2 Starmall Service Road, Alabang, Muntinlupa, 1780 Metro Manila. Two outdoor pickleball courts at The Terminal, the former Starmall Alabang, booked online. Court rental starts at ₱450 an hour, and the venue posted its welcome announcement in August 2026.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Courtside Alley (location name: Courtside Alley - Alabang) | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |
| Address | The Terminal, 2 Starmall Service Road, Alabang, Muntinlupa, 1780 Metro Manila | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |
| Sports | Pickleball | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |
| Courts | 2 outdoor courts | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |
| Surface | Acrylic | Estimate. The venue lists 'Surface TBD'. Sourced dedicated pickleball courts in this research use acrylic: Dink & Shot, Marikina ('Hard acrylic · silica sand') and Neopolitan Brittany, QC (acrylic top layer, Shopee blog, 2026-04-14). |
| Setting | Outdoor | [Pickle Court 1 — Courtside Alley](https://courtsidealley.com/courts/pickle-court-1), accessed 2026-11-27 |
| Hours | Open every day | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |
| Hours | 07:00-22:00 (opening times) | Estimate. Opening times not published. Sourced comparables: Picklelines, Las Piñas (near Alabang) 7:00 AM-11:00 PM (versailles.com.ph, 2026); Berty Courts outdoor courts, Marikina 6:00 AM-10:00 PM (venue site, 2026); SM Center Muntinlupa 10:00 AM-9:00 PM (SM Supermalls). Median 07:00-22:00. |
| Rate per hour | From PHP 450 per court per hour | [Pickle Court 1 — Courtside Alley](https://courtsidealley.com/courts/pickle-court-1), accessed 2026-11-27 |
| Map position | 14.4169213, 121.0464039 (centre of The Terminal; the court position within it is not mapped) | [OpenStreetMap relation 10768878 (The Terminal, formerly Starmall Alabang)](https://www.openstreetmap.org/relation/10768878) |
| Open now | Welcome announcement published 3 August 2026 | [Welcome to Courtside Alley! — Courtside Alley](https://courtsidealley.com/announcements/1), 2026-08-03 |
| Amenity: Lights | Court lighting | [Book Pickleball Courts Online — Courtside Alley](https://courtsidealley.com/), accessed 2026-11-27 |

<a id="dink-and-shot"></a>
## Dink & Shot, Marikina

41 Savoy St., Majestic Subd., Marikina, 1807 Metro Manila. Pickleball club in Majestic Subdivision, Marikina, with six covered acrylic courts, a gear shop and an on-site coffee bar. Open Thursday to Monday, 10 AM to 10 PM; courts are ₱600 an hour plus a ₱100 entry pass per player.

| Fact | Value | Source or basis |
|---|---|---|
| Name | Dink & Shot | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Address | 41 Savoy St., Majestic Subd., Marikina, 1807 Metro Manila | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Sports | Pickleball | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Courts | 6 courts, up to 10 players per court | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Surface | Hard acrylic with silica sand | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Setting | Covered | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Hours | Thursday to Monday 10:00-22:00 (closed Tuesday and Wednesday) | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Rate per hour | PHP 600 per court per hour, plus a PHP 100 entry pass per player | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Open now | Booking site live with six bookable courts (copyright 2026) | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Amenity: Pro shop | Gear shop | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Amenity: Café | Coffee bar on site | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Amenity: Coaching | Coaching and lessons | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Amenity: Lights | Well-lit | [Dink & Shot — Book a court](https://book.dinkandshot.com/), accessed 2026-11-27 |
| Amenity: Equipment rental | Paddle and ball sets for rent, PHP 250 per hour (2 paddles, 2 balls) | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |

<a id="sm-active-hub-pickleball-courts-sm-city-sta-mesa"></a>
## SM Active Hub Pickleball Courts – SM City Sta. Mesa, Quezon City

Roof Deck, SM City Sta. Mesa, R. Magsaysay cor. G. Araneta Ave., Brgy. Doña Imelda, Quezon City 1113. Four permanent pickleball courts on the roof deck of SM City Sta. Mesa, opened with Paloo in March 2025 and listed as open 3 PM to 11 PM. Court rental was set at ₱450 an hour, with open play at ₱250 per person.

| Fact | Value | Source or basis |
|---|---|---|
| Name | SM Active Hub pickleball courts, SM City Sta. Mesa | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Address | R. Magsaysay cor. G. Araneta Ave., Brgy. Doña Imelda, Quezon City 1113 | [SM City Sta. Mesa – mall directory (SM Supermalls)](https://www.smsupermalls.com/mall-directory/sm-city-sta-mesa/information), accessed 2026-11-27 |
| Address | Courts on the Roof Deck | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Sports | Pickleball | [Pickleball is here! SM Supermalls introduces permanent courts for everyday fun (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/pickleball-is-here-sm-supermalls-introduces-permanent-courts-for-everyday-fun), 2025-05-02 |
| Courts | 4 | [Pickleball is here! SM Supermalls introduces permanent courts for everyday fun (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/pickleball-is-here-sm-supermalls-introduces-permanent-courts-for-everyday-fun), 2025-05-02 |
| Surface | Acrylic | Estimate. SM does not publish court surfaces. Sourced dedicated pickleball courts in this research use acrylic: Dink & Shot, Marikina, and Neopolitan Brittany, QC (Shopee blog, 2026-04-14). |
| Setting | Outdoor (roof deck) | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Hours | 15:00-23:00 (SM's May 2025 release said 1 PM-10 PM; the current table is used) | [SM Active Hub Pickleball Courts \| SM Supermalls](https://www.smsupermalls.com/sm-active-hub-pickleball-courts), accessed 2026-11-27 |
| Hours | Daily | [Where to Play Pickleball Near Me: Guide to 10 Metro Manila Courts (Shopee PH blog)](https://shopee.ph/blog/where-to-play-pickleball-near-me/), 2026-04-14 |
| Rate per hour | PHP 450 per court per hour; open play PHP 250 per person (May 2025, the latest published rate for this mall) | [Pickleball is here! SM Supermalls introduces permanent courts for everyday fun (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/pickleball-is-here-sm-supermalls-introduces-permanent-courts-for-everyday-fun), 2025-05-02 |
| Run by | SM Sports and Leisure Center (SLC) | [Pickleball is here! SM Supermalls introduces permanent courts for everyday fun (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/pickleball-is-here-sm-supermalls-introduces-permanent-courts-for-everyday-fun), 2025-05-02 |
| Run by | Opened in partnership with Paloo | [SM City Sta. Mesa opens roof deck pickleball court (Daily Tribune)](https://tribune.net.ph/2025/03/29/sm-city-sta-mesa-opens-roof-deck-pickleball-court), 2025-03-29 |
| Map position | 14.6042111, 121.0187499 (centre of the mall) | [OpenStreetMap way 32973134 (SM City Santa Mesa, formerly SM Centerpoint)](https://www.openstreetmap.org/way/32973134) |
| Open now | Featured in SM's 29 May 2026 release | [SM Active Hub Leads the Philippine Pickleball Boom with 86 Courts Nationwide (SM Supermalls)](https://www.smsupermalls.com/whats-new/lifestyle/sm-active-hub-leads-the-philippine-pickleball-boom-with-86-courts-nationwide), 2026-05-29 |
| Amenity: Lights | Night play under lights | Estimate. Inference: open-air roof-deck courts operating until 11 PM must be lit. |
| City | Quezon City | [SM City Sta. Mesa opens roof deck pickleball court (Daily Tribune)](https://tribune.net.ph/2025/03/29/sm-city-sta-mesa-opens-roof-deck-pickleball-court), 2025-03-29 |
