# Apps v3: how each product is shown

**Purpose:** the application-view round. For every product on the page: what the visitor sees
(the plate, the drawer image, the preview), where the media comes from, and what the drawn
sketch is a stand-in for. Decided item by item with Petri, four at a time, like the copy. When
every item is `OK`, Flow 4 is built with the real media and SEED v3.0.0 can be written.

**Rules from Petri (18.9.):** one glance and the understanding comes without reading anything,
so every plate shows the product doing its thing. And in the drawers nothing that is not the real
product: real captures where the product is public, the brand mark where it is not (Salpa), a
mockup of the real interface where a screenshot would have to be blurred (ReviewGlass). Drawn
sketches remain only on the §02 plates for Somnus and Atlas, which have no public surface.

**Status legend:** `draft` (proposal) · `OK` · `edit` · `drop`. **Status 18.9.2026 evening: every item decided; the Ultra Gravel route capture received from Petri.**

**Media on hand (18.9.2026):**

| Product | What exists | Where |
|---|---|---|
| MasterForge | Pro Master UI screenshot (V4.5 cover); real UI capture clips from the ad-video work: EQ (3.4 MB, 12.5 s), compressor (1.6 MB, 12.3 s), AI artifact suppressor (2.0 MB, 7.5 s), plus vertical cuts; feature screenshots (EQ, limiter, de-esser, report, batch, export) | `images/product-masterforge.webp`; `masterforge/data/video creation/captures/`; `masterforge/images/features/` |
| Luviamo | intro video (5 MB, 16:9) and its poster; product landing screenshot (V4.5 cover) | `media/luviamo-intro.mp4` (copied from luviamo.app 19.9.2026, 5.1 MB, feedback item 7); `images/product-luviamo.webp` |
| Somnus | no public image; four blog figures (U-curve, beta phase, collapse, funnel) in the repo | `somnus/docs/blog/images/` |
| Atlas | viewer and Connect are access-protected; no cleared screenshot | drawn schematic only |
| SpectralForge | UI screenshot (V4.5 featured cover) | `images/product-spectralforge.webp` |
| Virustutka, Ultra Gravel, TilastoSilta, SF3D AI Lab | live-site front-page captures (17.9.2026) | `docs/mockups/shots/` |
| ReviewGlass | nothing public (pre-alpha desktop app); the glass, its halo and the finder exclude themselves from any capture (ReviewGlass adr.rg.025). Its source is public (Apache-2.0) | its own windows drawn by its own code over a staged screen since PR G, 14.11.2026 (adr.sws.021, `docs/mockups/reviewglass-mockup.py`): `images/reviewglass-mockup.webp` on `/reviewglass/` and in the drawer |
| Salpa Defence | demo behind Cloudflare Access; nothing public | sketch |
| HomeTeam | production behind a list of allowed addresses; a capture would carry the family's own data. 21 design mockups in `hometeam/mockups/` (private repository), some with real names | mockup screens since PR F, 13.11.2026 (adr.sws.020): `images/shot-hometeam.webp` in the drawer, five screens on `/hometeam/` |
| SF3D archive | ten photographs (in git) | `images/sf3d-*` |

---

## A. §02 plates (the four big products)

Each plate: a 16:10 frame that moves, a small caption over it, an "Open ↗" pill on hover, and
the plate's link. The visitor should get the product in one glance.

| # | Product | Now (Flow 3) | Proposal | Status |
|---|---|---|---|---|
| A.1 | MasterForge plate | canvas sketch: gold meters and an EQ curve breathing | **The EQ capture on loop** (`captures/eq/eq.mp4`, 12.5 s, 3.4 MB), muted, cropped to 16:10, autoplays in view, poster frame from the clip, shown from the first paint (19.9.2026: the video was invisible until `canplay`, so a phone that refuses `play()` showed the sketch; now the poster shows at once and play is retried on the first touch or scroll); the sketch stays beneath as the last fallback. Caption `Pro Master · EQ, live`. **To be replaced** (Petri 14.11.2026, round AH in `copy-v4-pages.md`): the EQ strip alone does not say what the application is. A 16:10 cut made for the plate, the chain (measures, repairs, masters, raw against mastered, the mark), from MasterForge's own ad compositor with a landscape layout, muted in view with the real raw-to-mastered sound on a click. **Replaced 14.11.2026** (round AJ): `media/masterforge-chain.mp4` (16.7 s, 2.3 MB), poster the raw-against-mastered scene, caption `Auto-Master · measure, repair, master` (AI.2); the sketch fallback removed | OK (18.9.), replaced (AJ, 14.11.) |
| A.2 | MasterForge plate: alternative | | keep the sketch | drop |
| A.3 | Luviamo plate | the real intro video, muted, plays in view, poster | keep; a click restarts it with sound; caption `Intro · luviamo.app` | OK (18.9.) |
| A.4 | Somnus plate | canvas sketch: formulae drifting inside a box | **Rack panel** (draft 3 of `docs/mockups/somnus-plate.html`, chosen 18.9.): an instrument's front panel on dark: two GPU load meters on the left (GPU 0 R9700 32 GB, GPU 1 7900 XT 20 GB), a six-row live job list on the right, one row running with a percentage, the others queued or done. Rows: AUDIO SEPARATION (stems for MasterForge and SpectralForge), RESEARCH FUNNEL (candidates screened locally), ATLAS COMPUTE (validation runs, ideas tested), SALPA PROCESSOR (local models for defence), LOCAL INFERENCE (every project, day and night), RESEARCH ENGINE (what Quaesitor did, now local). Status line `LOCAL AI SERVER · ALWAYS ON · COST ≈ 0 €`. Petri's direction: Somnus is the workhorse; the funnel is one task among many; clinical style. **To be replaced** (Petri 15.11.2026, round AK in `copy-v4-pages.md`, adr.sws.022): the sf3d.fi lab's explainer B1, made on its explainer kit with Petri's voice, as a 16:10 site cut; it shows the machine as it runs now, a server for the computing, checking and work of every project and a research instrument (AK.3). **Replaced 15.11.2026** (rounds AO to AR): `media/somnus-explainer.mp4` (1280x800, 67.1 s, 2.3 MB, Petri's voice, captions in a band), poster the three lanes at 18.5 s, caption `What Somnus does · 1 min` (AR.3); the rack panel removed | OK (18.9.), replaced (AR, 15.11.) |
| A.5 | Somnus plate: alternative | | the blog funnel figure | drop |
| A.6 | Atlas plate | the SVG schematic (model in the middle, three doors, gates) | **Workspace board**: three columns (Projects, Waiting on, Decided) with cards that slide in, a partner avatar and a phone outline, a small library shelf below; the doors and gates go. Caption `Atlas · the workspace`. Card data 20.9.2026: `MasterForge · free tier rebuilt` and `Virustutka · autumn season` replace the two cards that carried a version (adr.sws.015). **To be replaced** (Petri 15.11.2026, round AK in `copy-v4-pages.md`, adr.sws.022): a 16:10 site cut of the lab's explainer A1 "Why I Built Atlas", rendered again from its scenes without the lab's eyebrow, counts read on the day, Petri's voice; first of the two (AK.4). **Replaced 15.11.2026** (rounds AL to AN): `media/atlas-explainer.mp4` (1280x800, 63.8 s, 2.1 MB, captions in a band of the picture's colour), poster at 29.5 s, caption `Why I built Atlas · 1 min` (AL.4); the board drawing removed | OK (edit 20.9.), replaced (AN, 15.11.) |
| A.7 | Atlas plate: alternative | | relabelled schematic | drop |
| A.8 | The hover pill | on hover, every plate | `Visit ↗` on the three that link out; on Atlas `Access-protected` | OK (edit 18.9.) |
| A.9 | Plate captions | mono, top-left of the frame | keep; MasterForge `Pro Master · EQ, live`, Luviamo `Intro · luviamo.app`, Somnus `Somnus · local AI server · always on`, Atlas `Atlas · the workspace` | OK |

## B. §03 drawers (the seven rows)

Each drawer: on hover a parked preview (540 px) beside the plus; on open a paragraph, three
facts, a link and one big image or living canvas (16:9, up to 820 px).

**Since V7 (6.12.2026, adr.sws.026; round BB in `look-2026-12.md`):** the drawers are the cards of a
carousel. Each card shows one picture at 16:10, the drawer's own, and a click on the middle card opens
it at full size in the lightbox. The parked preview is gone, and with it Ultra Gravel's preview crop and
Salpa's drawn preview. Two pictures were cut again, because the full size showed a row that does not
belong on the page: Ultra Gravel's is `images/shot-ultragravel-loop.webp` (B.2, without its panel's
header row) and SpectralForge's `images/product-spectralforge-view.webp` (B.7, without its top bar),
both made by `docs/mockups/carousel-pictures.py`. The rows below keep the decisions of 18.9.2026 as
they were taken, with the file names of that day.

| # | Product | Now (Flow 3) | Proposal | Status |
|---|---|---|---|---|
| B.1 | Virustutka | live-site capture (the map) in the drawer; sketch (blob map pulsing) as the preview | **Real product only** (Petri 18.9.: nothing that is not the real product): the live map capture in both the preview and the drawer; a fresh capture at drawer size; the sketch dropped | OK (edit 18.9.) |
| B.2 | Ultra Gravel | live-site capture; sketch (a route drawing) as the preview | **Real product only**: Petri's capture of a planned 67 km loop around Tampere (816 m climb, 79 % gravel, elevation profile), 18.9.2026, cropped 16:9 to `docs/mockups/shots/ultragravel.png` (drawer) and `ultragravel-preview.png` (preview) | OK (18.9.) |
| B.3 | TilastoSilta | live-site capture, both | keep; a fresh capture of a chart view rather than the front page if one is reachable by URL | OK |
| B.4 | SF3D AI Lab | live-site capture, both | keep | OK |
| B.5 | ReviewGlass | sketch: a magnifier drifting over text lines | **Mockup of the real thing** (Petri 18.9.: a screenshot would need every line of text blurred): a text pane drawn as blurred lines, a rectangular viewing area (the glass) and the reading frame over the text columns, in the app's own proportions; no real text. **Superseded 14.11.2026** (round AE, adr.sws.021): ReviewGlass's own windows (the glass, the diff window, the halo, the dock) drawn by its own code with a staged core, over a staged screen that re-enacts this site's version-guard fix with its real diff (commit `2aef4d2`); light Windows theme | OK (edit 18.9.), superseded (14.11.) |
| B.6 | Salpa Defence | sketch: a sealed box, dots that cannot leave | **The brand mark from the Salpa brand guide** (`salpa defence/docs/salpa-brand/logo/`, copied to `docs/mockups/media/`): the horizontal logo on the brand's Kuusi `#0A1810` dark with Messinki `#C9A227` as the accent; on hover an `ACCESS DENIED` stamp appears over it, in the brand's mono register | OK (edit 18.9.) |
| B.6b | HomeTeam (added 12.11.2026, SEED v4.0.0) | none | **A drawn instrument**, the Today view: five generic tasks ticking off one by one, each sending a coin to a wallet with a HomeCoin count and a savings-goal bar; no names, no real data (`docs/design/copy-v4-pages.md` 3.46, B.3). **Superseded 13.11.2026** (round Y.4, adr.sws.020): the child's Today screen from the design mockups, nicknames only, built in PR F (round AD.4) | OK (12.11.), superseded (13.11.) |
| B.7 | SpectralForge | the V4.5 UI screenshot in the drawer; the MasterForge sketch reused as the preview | **Real product only**: the UI screenshot (`images/product-spectralforge.webp`) in both the preview and the drawer; no sketch | OK (edit 18.9.) |
| B.8 | Drawer image size | 16:9, max 820 px | keep | OK |
| B.9 | Preview size and parking | 540 px, parked beside the plus | keep (decided in Flow 2) | OK |

## C. The cryo chamber strip

| # | Item | Now | Proposal | Status |
|---|---|---|---|---|
| C.1 | Photos in the strip | eight: LN₂ session, −234 °C, SuperPi, HWBot, Taiwan, Las Vegas, Triple Point EVO, Critical Point | keep all eight | OK |
| C.2 | Order | as above | LN₂ session, Taiwan, −234 °C, SuperPi, HWBot, Las Vegas, Triple Point EVO, Critical Point | OK |
| C.3 | Treatment | cold: desaturated, blue cast, ice captions | keep | OK |

## D. The SF3D portrait and the hero

| # | Item | Now | Proposal | Status |
|---|---|---|---|---|
| D.1 | Hero portrait | the cutout (`media/petri-cutout.webp`) | keep; export for the page at two sizes (WebP + JPG fallback) | OK |
| D.2 | Taiwan portrait | in the cryo strip only | keep it there | OK |

## E. What ships with the images

| # | Item | Proposal | Status |
|---|---|---|---|
| E.1 | Alt texts | one per image, describing the screen (rule in CLAUDE.md); written with the page edit | OK |
| E.2 | Structured data | Organization and Person only (Petri 18.9.: no SoftwareApplication entries) | OK (edit 18.9.) |
| E.3 | Open Graph image | 1200×630: the headline on the sunrise paper with the sun mark, no portrait; generated with the page assets | OK |
| E.4 | Clip weight | any clip on the page is under 4 MB, muted, autoplay only in view, with a poster; the MasterForge EQ capture (3.4 MB) fits and is copied to `docs/mockups/media/masterforge-eq.mp4` | OK |

## F. §04 timeline pictures (V7, built 6.12.2026)

Five pictures on three entries, decided in round AZ.3 (`docs/design/copy-v4-pages.md`, items 4.17 to 4.19; the
alt texts in 4.23, round BG.4). Each is a small tilted card on its entry, a button that opens the picture in the
lightbox. Made by `docs/mockups/timeline-pictures.py` from the edited pictures of the mockup
(`docs/mockups/flow-5/media/`, made by `docs/mockups/flow-5/pictures.py`, which lists what was taken out of each
source; the sources stay outside this public repository). Every picture was looked at again at its full size
before the build, because the lightbox opens it there (LESSONS 6.12.2026): none shows a certificate number, an
account name, a signature, an address or a build string. The team's badges show three first names, and the body
names all four by Petri's decision (AZ.2).

| # | Entry | Picture | Files under `images/` | Caption in the lightbox | Status |
|---|---|---|---|---|---|
| F.1 | CASSINI, 29 Nov 2026 | the team in front of the organiser's backdrop, cut to the four | `recent-cassini-team.webp` 864x548, `.jpg`, card `-420.webp` | `The GridGuard team at the CASSINI Hackathon · Espoo` | OK (AZ.3) |
| F.2 | CASSINI, 29 Nov 2026 | a still of the public demo's control room, cut below its header | `recent-gridguard-control-room.webp` 1200x750, `.jpg`, card `-420.webp` | `gridguard.sunrisesoftware.app · the control room` | OK (AZ.3) |
| F.3 | Since AI, 8 Nov 2026 | the certificate of achievement without its number and signature blocks | `recent-since-ai-certificate.webp` 1300x919, `.jpg`, card `-380.webp` | `Since AI 2026 · certificate of achievement` | OK (AZ.3) |
| F.4 | AMD ACT III, 18 Oct 2026 | the title frame of the As Prescribed demo video | `recent-as-prescribed-title.webp` 1280x720, `.jpg`, card `-420.webp` | `As Prescribed · the demo video's title frame` | OK (AZ.3) |
| F.5 | AMD ACT III, 18 Oct 2026 | the certificate of completion, cut to its face | `recent-amd-act3-certificate.webp` 465x523, `.jpg`, card `-260.webp` | `AMD Developer Hackathon ACT III · certificate of completion` | OK (AZ.3) |

The card on the page is the small file (twice its widest drawn size); the lightbox opens the full one, named in
`data-full`, and falls back to the small one if the full one does not arrive.

---

## Open questions the list raises

- All decided 18.9.2026, captures in hand. Next: Flow 4 with the real plates and drawer images, reviewed as a whole page, then SEED v3.0.0.
