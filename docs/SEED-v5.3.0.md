# SUNRISESOFTWARE-SITE-SEED v5.3.0

**Project:** Sunrise Software, company website, the sunrise generation as a story scrolled through (site V7)
**URL:** https://sunrisesoftware.app/
**Owner:** Petri Korhonen / Sunrise Software Oy
**Created:** 2026-12-06 (v5.0.0, and v5.1.0, v5.2.0 and v5.3.0 the same day, when the three sections of V7 were built); v4.0.0 on 2026-11-11 and v4.1.0 on 2026-11-13, when the first sub-page was built
**Supersedes:** v5.2.0, v5.1.0 and v5.0.0 (all 6.12.2026, in `docs/archive/`) and v4.1.0 (13.11.2026), the spec of V6, archived on 6.12.2026 when V7 went live; v4.0.0 and v3.0.0 are in `docs/archive/` as well
**Status:** The spec for the revision V7, the page as a story scrolled through (adr.sws.026): its big lines were decided on 6.12.2026 (round AY). Its first section was built together with Petri the same day and is live since then (PR #45): the glass, the light bodies, the chapter numeral, the sun rail and the §02 stage. The hero's portrait fades in once its image has arrived (round BA.1, PR #47, live the same evening; sections 3.3 and 5.5). Its second section, the §03 carousel, was built together with Petri the same day (section 0.1) and is live since then (PR #49). Its third and last section, the §04 timeline with its five pictures and the CASSINI entry, was built together with Petri the same day (this version, section 0) and is live since then (PR #55). Production serves V7 since 6.12.2026. The pages V6 brought stand as they were: the front page carried the V6 changes of PR B (12.11.2026); `/silent-context/` is live since 13.11.2026 (PR #9); `/rooms/` is live since 13.11.2026 (PR #11); `/reviewglass/` is live since 13.11.2026 (PR #13); `/hometeam/` is live since 13.11.2026 (PR #16). Nothing here is built until it is built together with Petri (CLAUDE.md).

---

## 0. MINOR VERSION NOTICE (v5.2.0 to v5.3.0)

The third and last section of V7 was built into `index.html` together with Petri on 6.12.2026: §04 as a timeline of three dated entries on a line the sun travels, each on a glass card with its pictures, in place of the two rows on hairlines, with the chapter numeral `04` and the section's two light bodies. The entry of the CASSINI Hackathon is new (round AZ); the two older entries keep every word. What the mockup still carried as proposals was decided in round BG: the new entry's date, the three event lines, its pill to the demo and the five alt texts (copy-v4-pages 4.12 to 4.23). Building it narrowed section 3.7 in these places:

- **The names in the page.** The list is `div.tl` holding the fill, the sun and an `ol`; an entry is `li.tl-item` with its `time` and `article.tl-card.glass`; the pictures are `button.tl-pic` in `div.tl-media`. The fill and the sun are not list items, as they were in the mockup.
- **The styles are the still page.** As written, the line is full, every node is lit and the cards lie flat. The script marks the list `.live` only when the page moves, and only then do the travelling fill, the sun, the unlit nodes and the tilt exist. So the page without JavaScript, with reduced motion and in static capture needs no rule of its own for the timeline.
- **A picture is a button**, so the keyboard reaches it: Enter or Space opens the lightbox and Escape closes it. The carousel's pictures are still reached only by a pointer.
- **Three sizes of picture card**: 206 px for a photograph or a capture, 188 px for a landscape certificate, 128 px for a tall one. v5.2.0 said 158 px for a certificate.
- **The card on the page is a small file**, twice its widest drawn size (420, 380 or 260 px), and the lightbox opens the full picture named in `data-full`. Every picture is lazy, so the first load carries none of them.
- **The lightbox falls back to the small picture** when the full one does not arrive. It is the page's one lightbox, so this holds for the ReviewGlass card too. Found in the build: one failed fetch left the lightbox dark with only its caption.
- **Under 1000 px an entry's two pictures stay side by side** under its text, each at its own height. The mockup let them wrap under one another on a phone.
- **The section's light bodies sit by rule**, not by inline style: the sun at the upper right, the sea at the lower left.

Measured on 6.12.2026 before anything was committed: section 5.5. Nothing else changed.

## 0.1 MINOR VERSION NOTICE (v5.1.0 to v5.2.0)

The second section of V7 was built into `index.html` together with Petri on 6.12.2026: §03 as a carousel of eight glass cards with one detail panel, in place of the eight drawers and their preview, with the chapter numeral `03` and the section's two light bodies. Every text of §03 is as it was: the names, the status tags, the one-line descriptions, the paragraphs, the facts and the links were carried from the drawers by a script, not retyped. Building it narrowed section 3.7 in the places below, and round BB (`docs/design/look-2026-12.md`) decided four things found on the way.

- **The names in the page.** A card is `article.gcard` with `gcard-media`, `gcard-body` (the mono row `gcard-meta`, the h3, the one-liner) and `gcard-more` (the paragraph, the facts, the links); the row is `car-track`, the panel `car-detail`. The script reads a card's name and state from the card itself, so each is written once. The facts check reads the cards (section 5.8).
- **The name list stands on one row** from 1024 px (the mockup's 760 px box wrapped the eighth name), and is not shown under 1000 px, as in the mockup.
- **Without JavaScript** the two buttons, the names and the panel are not shown, because they are the script's, and the row starts at the page's left edge.
- **The lightbox opens the full-size picture.** A card whose picture has smaller widths (ReviewGlass) shows the 820 px one and names the full one in `data-full`.
- **The lightbox's caption spans the screen**, centred. It was a box hung from the middle, so a caption as long as a card's wrapped at half the width on a phone; the cryo chamber's short captions look as they did.
- **Pictures are fetched ahead only once the reader turns the row**: then the two cards either side of the middle one. Before that every picture is lazy, so the first load carries none of them.
- **The row does not snap while it travels** to a card (a button, a name, an arrow key, the end of a drag); snapping returns when the scroll ends.
- **The canvas sketches are gone.** The drawers' preview drew Salpa's sealed box on a canvas; with the preview gone no sketch is left, and the script's permanent frame loop that drew them went with them. The cryo chamber's fog is the page's only canvas.
- **The previews' captions are the lightbox captions.** Salpa's (`salpa defence · access denied`) has no place: its picture does not open, and the stamp says it.
- **Two pictures were cut again** (BB.1, BB.2). Opened at full size, Ultra Gravel's capture showed the application's build string in its panel header, and SpectralForge's the signed-in account's address in its top bar. Both rows are cut off the top (`docs/mockups/carousel-pictures.py`), the new files have new names (`images/shot-ultragravel-loop`, `images/product-spectralforge-view`), and the old files, with Ultra Gravel's unused preview crop, are removed. A picture's small print is read at the size the reader can open it at (LESSONS 6.12.2026).
- **The hero clips its portrait's glow** (BB.3, `overflow-x: clip` on `.hero`). The glow is 120 % of the portrait's width, and on a 375 px phone it reached 4.5 px past the right edge, so the page was laid out 380 px wide. It had been so since V6. On a phone the page is now as wide as the screen.
- **The wordings the fact reading put in doubt are not changed here** (BB.4): they are decided product by product in their own pull request (BUILD_INFO `next`).

Measured on 6.12.2026 before anything was committed: section 5.5. Nothing else changed.

## 0.2 MINOR VERSION NOTICE (v5.0.0 to v5.1.0)

The first section of V7 was built into `index.html` together with Petri on 6.12.2026: the glass, the light bodies, the chapter numeral of §02, the sun rail and the §02 stage. Building it narrowed section 3.7 in these places:

- **The stage is used only when the tallest product fits on it.** Besides 1000 px of width and 680 px of height, the script measures the tallest product (its text, or its video with the pile above it) against the room between the nav and the track. Where it does not fit, the page is the column of plates. The plates' area takes the height that product needs, not a share of the screen: at 1280 by 720 the fixed share let Atlas's second button run into the track.
- **The plate videos no longer move with the scroll.** V6's parallax (22 px either way, scaled 1.06) went with the old frames, so every plate's video is shown whole, as the two captioned ones have been since round AS. One video plays at a time: the plate in front on the stage, the plate nearest the middle of the screen in the column.
- **The light bodies are clipped horizontally** (`overflow-x: clip`). They are wider than a phone, and without the clip the page was laid out 647 px wide on a 375 px screen (LESSONS 6.12.2026).
- **A chip blurs its backdrop only on the stage**, where it floats over the video's edge. In the column it sits on its card's own glass.
- **The rail names the current chapter only from 1500 px**, where the name clears the text column. Under that the names show while the pointer is on the rail.
- **The reading light goes to the product in front** while the stage covers the reader's eye line (section 3.3).
- **The names in the page.** The article keeps the class `plate`, which the facts check reads, with `plate-media`, `plate-screen` and `plate-text` inside `.plates`. The stage's script is part of the page's one scroll loop.

Measured on 6.12.2026 before anything was committed: section 5.5. Nothing else changed.

## 0.3 MAJOR VERSION NOTICE (v4.1.0 to v5.0.0)

The page becomes a story the reader scrolls through (Petri, 6.12.2026, adr.sws.026), so a major version. His brief: the product presentation had grown a little old-fashioned; glass morphism, floating cards and a card carousel, more futuristic motion, a page that lives as it is scrolled. The big lines were decided in round AY from the mockup `docs/mockups/flow-5.html` (`docs/design/look-2026-12.md`). Between v4.1.0 and v5.0.0:

- **Glass over the morning light.** A new surface: frosted glass cards over blurred bodies of light, warm for the commercial products and cool for the instruments (section 3.7).
- **§02 is a stage** (AY.1). The section sticks to the screen and the four products take it in turn.
- **§03 is a carousel** (AY.2) with one detail panel, in place of the eight drawers.
- **§04 is a timeline** (AY.3), and an entry carries a picture: a certificate, a diploma or a capture.
- **The page shows where the reader is** (AY.4): a sun rail on wide screens and the chapter numerals behind the section heads. Motion is full, on the condition of section 5.5.

What survives from v4.1.0: every text of the front page and the sub-pages, the palette and the type (sections 3.1 and 3.2), the sky and the reading light, the hero, §01, the cryo chamber, the approach and the shore, the sub-pages' frame, the structured data, the checks, and every rule for copy. The one morning the page tells (section 1.1) is the story; v5 makes the reader's place in it visible.

Like v4.0.0, this version is written before the page is built and is narrowed while building.

## 0.4 MINOR VERSION NOTICE (v4.0.0 to v4.1.0)

The first sub-page, `/silent-context/`, was built together with Petri on 13.11.2026 (rounds I and J in `docs/design/copy-v4-pages.md`), and building it narrowed section 3.6 in five places:

- **A vertical video gets a 9:16 frame at every width** when it has no 16:9 cut (I.3), at most 420 px wide and centred in the column.
- **A §04 entry shows a poster only when its video is 16:9** (I.4); an entry whose video is vertical carries the pill alone.
- **A status line that is a result**, not a word from the product scale, carries the sun dot (J.3).
- **The sub-page nav under 420 px** shows the sun mark without the wordmark, because the mark and the back link do not fit on one row (J.2).
- **The foot of a sub-page** is the water, the back pill and the footer line, without the front page's correspondence block (J.1).

CI checks every page the sitemap names (section 5.8). Nothing else changed.

## 0.5 MAJOR VERSION NOTICE (v3.0.0 to v4.0.0)

The site stops being one page (Petri, 11.11.2026, adr.sws.018), so a major version. Between v3.0.0 and v4.0.0:

- **The site has pages.** The front page keeps short pieces and each thing worth presenting gets its own address: `/rooms/`, `/reviewglass/`, `/silent-context/`, `/hometeam/`. Every page carries the same frame and a button back to the front page. Still static files on Cloudflare Pages with no build step (adr.sws.001, adr.sws.008 hold).
- **The site answers for itself** (adr.sws.017). Until 11.11.2026 every unknown address answered `200` with the whole front page, so `/favicon.ico`, `/apple-touch-icon.png` and any typo were soft 404s with HTML in them. There is now a `404.html`, and the icons a crawler, a browser and a phone ask for by name are real files at the root, drawn from the same sun mark by `scripts/icons.py`.
- **A dated section for what happened** (§04 Recent). The page had no place for an event, so two hackathon results had nowhere to go. Entries are dated, newest first, and each may lead to its own page.
- **The structured data names the products** (adr.sws.019, amending the decision of 18.9.2026). `WebSite`, `Organization.sameAs` for the product domains, and a `SoftwareApplication` entity for each product the page marks live, so an answer engine asked what Sunrise Software makes finds a list rather than prose.
- **Video is a form the site uses.** The lab's rule (`adr.sf3d.010`) holds here too: the site plays its own file and embeds no third-party player, and the long evidence stays where it was published.

What survives from v3.0.0: the whole visual design system (section 3, unchanged), the numbered sections, first person singular, restraint (no hero statistics, no generic adjectives, no em dashes), dated statuses with no product version numbers (adr.sws.004, adr.sws.015), the one status scale, the withheld employer names (adr.sws.006), and the founder data.

---

## 1. VISION AND THE READER

### 1.1 Positioning

Software for people, built by someone who spent twenty years understanding them. The page is one morning: the first ray at the top, clear morning paper for the work, the open sea at the bottom. Its ideology stands in one line near the end: *Imagination is the limit. Build, then enjoy the world.*

### 1.2 The readers

1. **A serious buyer or collaborator**: reads the headline, §01 and the products, writes an email.
2. **A technical reader**: in ten seconds the page answers what is shipped and live (dated statuses, links), whether there is code (GitHub in the nav and the meta row), how the work is done (§04's method block) and what the instruments behind it are. From 11.11.2026 that reader can also go one level deeper without leaving the site, because the deep things have their own pages.
3. **A machine answering a question about the company**: finds a `WebSite`, an `Organization` with its product domains, a `Person`, and a `SoftwareApplication` per live product, plus one page per subject with its own title and description.

### 1.3 Principles

- One glance and the understanding comes without reading: every product plate shows the product doing its thing.
- Nothing on the page that is not the real product, except a drawn instrument where the product has no public surface.
- Interactions are inviting and responsive: things grow as the pointer nears, previews park where the hand is, drawers pull.
- Dated, never relative: no "coming soon", "recently", "within the month".
- **The front page stays short.** A subject that needs more than a paragraph gets its own page; the front page says the one line and links to it.
- **The same fact lives in one place.** A page here links to the evidence where it was published rather than copying it.

---

## 2. SITE ARCHITECTURE (V6, with the forms of V7 marked v5)

```
/                               the front page (V5's architecture, with §04 added)
├─ SKY (fixed layer)            dawn gradient + drifting orbs; the reading light; the sea rising at the end
├─ NAV (fixed, blur on scroll)  Sunrise Software · Products · Recent · Approach · Blog · Contact · GitHub ↗
├─ SUN RAIL (fixed, wide)  v5   the chapters as ticks, the sun at the reader's place (section 3.7)
├─ HERO                         kicker · headline · lede · meta row · portrait cutout
├─ §01 The connection           title · intro · four disciplines
├─ §02 Products                 v5 the stage: "Commercial products": MasterForge, Luviamo
│                               "Tools and research instruments": Somnus, Atlas
├─ §03 Also in production       v5 the carousel, eight cards: Virustutka, Ultra Gravel, TilastoSilta, SF3D AI Lab,
│                               ReviewGlass, HomeTeam, Salpa Defence, SpectralForge
├─ §04 Recent            NEW    v5 the timeline: dated entries, newest first, each with a picture; an entry may lead to its own page
├─ Before the software · SF3D   claim · lead · button "Open the cryo chamber" · the chamber (unfolds)
├─ §05 Approach                 title · three rules · the creed · method (Build, Gate, Run, Record) · the line to the blog
├─ §06 Correspondence           "Let's talk." · body · email · link list
└─ FOOTER (inside the shore)    company · Est. 2025 · Revised <date>

/rooms/                  NEW    Atlas decision rooms: the video, how a room is built, what is measured
/reviewglass/            NEW    ReviewGlass: the video or the mockup, what it does, the open repository
/silent-context/         NEW    Silent context and Since AI 2026: what it does, the vertical video, the repository
/hometeam/               NEW    HomeTeam: what the family application does, where it runs
/blog/                   NEW    The blog (adr.sws.031, 29.12.2026): an index and dated posts at /blog/<slug>/, written as
                                Markdown under docs/blog/ and built by scripts/blog.mjs; the spec is docs/design/blog-v1.md

/404.html                NEW    served for every unknown address
/favicon.ico /icon-192.png /icon-512.png /icon-maskable-512.png /apple-touch-icon.png /site.webmanifest
/robots.txt /sitemap.xml /_headers
/scc/                           the SCC2 install icons (adr.sws.016), not part of this site's navigation
```

Every section of the front page is a `<section class="sec">` on `z-index:1` over the fixed sky. Section marks stay decorative and navigational.

### 2.1 What a sub-page is

A sub-page is one `index.html` in its own directory, so the address has no `.html` in it and ends in a slash. It is a static file like the front page: inline CSS and JS, no build step, no framework (adr.sws.001, adr.sws.008).

Each sub-page carries, in this order:

1. **The frame**: the same `<head>` rules as the front page (description, canonical to its own address, Open Graph with its own title and image, the icon links, JSON-LD for that subject), the sky layer and the nav, with the wordmark linking home.
2. **A back button**, `Back to the front page`, in the nav row and again at the foot of the page, so the reader never has to use the browser's own button.
3. **A title block**: the mono subject mark, the h1, a one-paragraph lede, and a dated status line on the one scale.
4. **The lead medium**: the video where there is one, played from this site's own file with a poster, `preload="none"`, controls, captions where they exist; otherwise the subject's real capture or its drawn instrument.
5. **The body**: short sections, each a heading and one or two paragraphs. No section without something checked behind it.
6. **Evidence and links**: the repository, the live address, and the longer writing where it was published (for the rooms, the sf3d.fi articles).
7. **The shore and the footer**, as on the front page, with the page's own revision date.

A sub-page carries no hero statistics, no generic adjectives, and no product version numbers, exactly as the front page.

### 2.2 The first four sub-pages

| Page | Subject | Lead medium | Evidence it links to |
|---|---|---|---|
| `/rooms/` | The Atlas decision rooms, told with the names the field uses; **copy decided 13.11.2026** (rounds K to O, R.1 to R.15), media round P, **built 13.11.2026 (PR D)**, round Q | `media/rooms-en.mp4` (16:9) copied from `sf3d-ai-lab/media/publish/rooms/`, with its 9:16 cut where the layout is narrow, and the lab's `rooms-en.vtt` as its captions | the sf3d.fi articles `the-room-that-disagreed` and `decision-rooms-in-a-minute` (13.11.2026, K.3: `blind-to-anything-taken-away` is a Somnus article and had come into this list by its title; `why-i-built-atlas` waits for Atlas's own page) |
| `/reviewglass/` | What the glass does during an AI-assisted coding session; **copy decided 13.11.2026** (rounds S to W, RG.1 to RG.15), **built 13.11.2026 (PR E)**, round X | the ReviewGlass canvas instrument from §03, enlarged by the page's own copy of its code (X.1); since PR G (14.11.2026) ReviewGlass's own windows, drawn by its own code with a staged core, over a staged screen (round AE, adr.sws.021; built in round AG) | `github.com/Sunrisesoftware-app/reviewglass` (Apache-2.0) |
| `/silent-context/` | Silent context and the Since AI 2026 result; **built 13.11.2026 (PR C)** | `media/silent-context-916.mp4`, the vertical cut re-encoded to 720x1280 | `github.com/pkorrrhonen-cmd/silent-context`, tag `submission`; the hosted demo `silent-context.pkorrrhonen.workers.dev` (decided 12.11.2026) |
| `/hometeam/` | The family application in production; **images decided 13.11.2026** (round Y, adr.sws.020), **copy decided 13.11.2026** (rounds Z to AC, HT.1 to HT.16), **built 13.11.2026 (PR F)**, round AD | screens cut from the HomeTeam design mockups: the child's and the adult's Today side by side, then Wallet, the weekly scoreboard and the treasure island; Finnish with English captions; nicknames only, `Hei, Petri!` may stay | none public: `app.hometeam.fi` admits only allowed addresses |

### 2.3 The names the rooms page uses

The vocabulary comes from Atlas `ATLAS-HUONEET-KAR-ARV-20261031` v1 (31.10.2026, 28 sources), which is the record of how the field reads what a room does. The page may use, and must use correctly:

- **multi-agent debate** for the setting, and **model heterogeneity** for why the participant models come from two model families
- **blind sealed first votes**, revealed together, then rounds
- **devil's advocate** and **dialectical inquiry** for the challenger (Schweiger, Sandberg & Ragan 1986; Schwenk 1990; Nemeth, Brown & Rogers 2001)
- **LLM-as-a-judge** and **judge calibration** for the judge, with the known leniency and the narrowed scale said plainly
- **pre-registration** for the plan locked before the room opens
- **maximin** for the room's score, the lower of the participant models' final weights
- **sycophancy** and **conformity** for the failure the setting is built against

The word **Delphi** does not go on the page until a source for it is recorded here, even though sealed first votes revealed together and iterated rounds are that method's shape (decided 11.11.2026).

---

## 3. VISUAL DESIGN SYSTEM

### 3.1 Palette A′ (adr.sws.010, exactly as in Flow 4)

```
PAPER
  --base        #F9F7F1   page paper
  --paper       #FFFDF9   cards, pills, lifted surfaces
  --paper-2     #F1ECE3   plates behind images, drawer images

TEXT (the sea, deep)
  --text        #20303C   primary
  --text-2      #50606C   body
  --text-meta   #66717B   labels, years, captions (4.65:1 on --base; #8B96A0 until 17.11.2026, adr.sws.024)

RULES
  --rule        rgba(32,48,60,.10)
  --rule-strong rgba(32,48,60,.22)

SUN (one warm accent family)
  --sun         #E8A54E   the mark, live dots on dark, the hover glow, the nav sun
  --sun-deep    #C57A2C   the coloured clause of display text 24 px and over, lines, marks, the plus
  --sun-ink     #9E5F1E   the sun as text under 24 px: tags, links, section marks, kicker, labels (4.77:1, adr.sws.024)
  --sun-soft    rgba(232,165,78,.16)

SEA (secondary, cool)
  --sea         #627F92   secondary accent, infra status dots
  --sea-mid     #3D5A6C   the shore's mid tone, html background below the page
  --sea-shore   #6F8FA3   the water at the shore
  --sea-deep    #243B4A   lightbox backdrop

LIGHT
  --glow        rgba(244,186,116,.42)   the hero light
  --live        #4E987C   live status dot
  --ember       #D96B3A   SF3D only (the section mark before the chamber)

CRYO (the chamber only)
  --cryo        #0B1520   --cryo-2 #122233   --ice #8FD8FF   --ice-dim #3E93BD   --frost #DFF3FF

DARK PLATES (MasterForge, Somnus, drawer captures on dark): #0F171F base, ice and sun accents.
SALPA (its own brand, the drawer only): Kuusi #0A1810 background, Messinki #C9A227 stamp.
```

### 3.2 Typography (adr.sws.012)

```
DISPLAY:  Familjen Grotesk 400 (500 for the wordmark), tracking -0.03em, no italics.
          h1 clamp(36px,5vw,66px) lh 1.02 · h2 clamp(28px,3.4vw,48px) lh 1.06 · h3 clamp(28px,3.2vw,42px) lh 1.02
          §01 items 18px · rules clamp(20px,2.3vw,28px) · the creed clamp(32px,4.6vw,60px), centred, max 22ch
          the email in §05 clamp(22px,2.6vw,30px)
BODY:     Public Sans 300 (paragraphs) / 400 / 500 (nav, buttons) / 600; 15 to 17px, lh 1.55
LABELS:   JetBrains Mono 400/500, 10 to 12px, tracking .12 to .2em, uppercase:
          section marks, group labels, kicker, meta row, status lines, spec strips, facts, years, captions, footer
EMPHASIS: colour only (--sun-deep on display text 24 px and over, --sun-ink under it); the coloured clause inside a heading or a rule is the emphasis.
Self-hosted (adr.sws.025): fonts/, the variable woff2 files of Google Fonts (Familjen Grotesk 400 to 600 v11, Public Sans 300 to 600 v21,
JetBrains Mono 400 to 500 v24), latin and latin-ext, @font-face inline in each page, the latin files preloaded (the front page preloads only the display and body faces, round AW.2).
```

### 3.3 The sky and the light (motion system)

- **Sky layer** (`.sky`, fixed, z 0): a dawn gradient `#FBF4EA → #F7ECDD → rgba(232,234,232,.7) → --base`, three blurred orbs left of the portrait drifting on 24 to 38 s loops, all multiplied by `--dawn = clamp(0, 1 - p·2.2, 1)` where `p` is scroll progress. A sea overlay fades in over the last quarter: `--seao = clamp(0, (p - .74)/.26, 1)`.
- **The reading light**: a 1500×1100 warm ellipse (blur 44px, opacity `1 - dawn`) that eases toward the heading of the section nearest 42 % of the viewport. The mist parts and the sun lights what is read. While the §02 stage covers that line, the light goes to the name of the product in front (v5.1.0).
- **The cursor light** (fine pointers only): an 880 px warm radial that follows the pointer with lag in the hero, and switches off over the portrait column.
- **The nav sun**: a 22 px SVG; the disc sits below a horizon line and rises with `p` (translateY −11px at the bottom of the page) with a growing glow. On the shore the nav darkens (`.on-sea`).
- **Posters**: a §02 video plate fetches its poster when it comes within 800 px (`data-poster`, round AW.1).
- **Reveals**: only under `.js` on `<html>` (set in `<head>`; without JavaScript everything shows, round AT.4); `[data-reveal]` fades and rises 20 px; the hero lede does not fade (it is the largest paint, round AU.3); the portrait is not one of these reveals: its fade starts only once its image has arrived and been decoded and the page has shown its first paint, two frames later and with its 0.15 s delay, so that the image is drawn once while the figure is still clear (the figure is on a layer of its own until then), so that a late image is never drawn in the middle of a fade and counted as the largest paint (round BA.1, 6.12.2026); headings split into words that rise one by one (40 to 50 ms stagger); §01 items draw their top rule; rules draw their bottom line. The first screen never waits for the observer.
- **Parallax**: the portrait moves at 3 % of scroll; each plate's media at ±22 px around the viewport centre, scaled 1.06 (V6; on V7's stage the plate videos do not move, section 0.2).
- **Reduced motion**: everything visible, nothing moves, videos do not autoplay (`.reduced`). Static capture mode (`?static=1`) does the same for screenshots.

### 3.4 Components

In V7 the plate (§02), the group label and the drawer (§03) below are replaced by the stage and the carousel of section 3.7, and the §04 entry of section 3.6 by the timeline. The texts below describe production until V7 is live.

**Hero.** Grid 1.2fr / .8fr, min-height 88vh. Left: kicker, headline (the second clause coloured), lede, a four-cell meta row over a hairline. Right: the portrait cutout (`petri-cutout.webp`, 4:5, max 440 px), `object-fit: contain`, a soft warm radial glow behind the shoulders (clipped at the hero's sides since v5.2.0, so it does not widen the page on a phone), the body fading into the paper at the bottom (the cutout's own alpha), caption under it in mono. No mask, no blend, no overlay (Petri: the whole person visible).

**Section head.** Mono section mark in `--sun-deep`, display title max 22ch, optional intro (Public Sans 300, 16.5px, max 52ch).

**§01 grid.** Four columns (two at 900 px, one at 520 px). Each item: a 2 px sun rule drawn on reveal, mono label, an 18 px display sentence with the coloured clause.

**Plate (§02).** Grid 1.05fr / .95fr, alternating sides (`.flip`). The frame: 16:10, radius 8, `--paper-2`, a long soft shadow, hover lifts the shadow and shows the pill. Inside: a canvas sketch and, for clip plates, a `<video>` over it that fades in on `canplay` and plays only in view (`.frame.clip`). Caption top-left in mono. Pill bottom-right: `Visit ↗` on paper, or the quiet `Access-protected` pill (Atlas). Beside it: status line (mono, a live or infra dot), h3 name, tagline in `--sun-deep`, body, spec strip (mono, three items, no technology names), button (dark pill, arrow slides on hover) or the quiet button.

**Group label (§02).** Mono, `--text-meta`, over a hairline, 44 px above the first plate of the group.

**Drawer (§03).** A row: year (mono) · name + mono status tag · one-line description · the plus. The row slides 12 px right on hover. The plus is a 48 px disc that scales from 0.62 to 1.4 as the pointer nears (within 320 px) and gets a paper disc and a shadow when near. On hover a 540 px preview parks at the row's right edge beside the plus (never follows the pointer), showing the product's real capture or its living canvas. Click opens the body (`grid-template-rows` 0fr → 1fr): paragraph, three facts, link, and one big image or canvas (16:9, max 820 px). One drawer open at a time.

**Cryo chamber.** Above it: the section mark in `--ember`, the claim (h2), the lead, and the button (a dark pill with a pulsing ice dot, `Open the cryo chamber`). The chamber unfolds below: `--cryo` gradient, ice hairlines, a fog canvas (drifting radial gradients), a top bar with the label and Close, the title, two paragraphs, three records (ice left rules), four readouts (Coolant, Lowest probe reading, HWBot Pro League, Principal sponsors), then a draggable strip of eight 4:3 photo cards in a cold treatment (desaturated, ice captions), each opening the lightbox.

**Approach.** Title, three rules (mono index left, display sentence with the coloured clause, a line drawn on reveal), the creed (centred, 200/400 weights, the second sentence coloured), then the method: four columns (Build, Gate, Run, Record) with mono labels and 14 px body.

**The shore (§05 and footer).** No box: a gradient from transparent through `rgba(111,143,163,.35)` and `--sea-shore` to `--sea-mid`, three animated glints and a sun path on the water above the text, 30vh of water before the content. Left: section mark in `#FFD79A`, title, body, the email. Right: the link list in two columns (name over address, hairlines). The footer line inside the shore: company · Est. 2025 · Revised date, mono. `html` background is `--sea-mid` so the page ends in the sea.

**Lightbox.** Dark cryo backdrop with blur, image max 86vh, mono caption, close on backdrop click or Escape.

**Strips.** Horizontal, scroll-snap, dragged with the mouse (pointer capture; a drag over 4 px suppresses the click).

### 3.5 The living plates and the drawn instruments (`docs/design/apps-v3.md`)

| Plate | Media | Fallback |
|---|---|---|
| MasterForge | `media/masterforge-chain.mp4` since 14.11.2026 (rounds AH to AJ): the chain in 16:10 from MasterForge's own compositor, 16.7 s, 2.3 MB, muted while in view, a click plays it from the start with sound (as Luviamo's), poster the raw-against-mastered scene; before that the Pro Master EQ capture | none: the poster is the fallback |
| Luviamo | the intro video from luviamo.app with its poster; muted autoplay in view; click restarts with sound | the poster |
| Somnus | the rack panel canvas: two GPU load meters, a six-row live job list (AUDIO SEPARATION, RESEARCH FUNNEL, ATLAS COMPUTE, SALPA PROCESSOR, LOCAL INFERENCE, RESEARCH ENGINE), `LOCAL AI SERVER · ALWAYS ON · COST ≈ 0 €` until 15.11.2026; since then `media/somnus-explainer.mp4` (rounds AO to AR, adr.sws.022): a 16:10 site cut of the sf3d.fi lab's explainer B1 "What Somnus Does", 67.1 s, Petri's voice, captions in a band, caption `What Somnus does · 1 min` | none: the poster is the fallback |
| Atlas | `media/atlas-explainer.mp4` since 15.11.2026 (rounds AK to AN, adr.sws.022): a 16:10 site cut of the sf3d.fi lab's explainer A1 "Why I Built Atlas", 63.8 s, 2.1 MB, Petri's voice, the captions in a band under the picture, muted while in view, a click plays it from the start with sound; caption `Why I built Atlas · 1 min`; before that the workspace board canvas | none: the poster is the fallback |

Drawers: Virustutka (map capture, preview and drawer), Ultra Gravel (Petri's planned-loop captures), TilastoSilta and SF3D AI Lab (front-page captures), ReviewGlass (its own windows over a staged screen, `images/reviewglass-mockup.webp`, since PR G 14.11.2026, adr.sws.021; before that the interface mockup canvas), Salpa Defence (the horizontal brand mark on Kuusi; `ACCESS DENIED` stamp in Messinki on hover), SpectralForge (the UI screenshot). In V7's carousel each card shows its drawer's picture and the previews are gone; Ultra Gravel's and SpectralForge's captures were cut again without their header rows (section 0.1).

---

---

### 3.6 Components added in v4.0.0

**§04 Recent (front page).** Section head as everywhere. Under it, entries in a single column, newest first, each one a row on a hairline: the date in mono (`8 Nov 2026`, never relative), the event's name as an h3, one or two sentences, and where there is a page for it, the pill `Read the whole thing ↗` in the §02 pill style. An entry whose video is 16:9 shows its poster frame at the left on wide screens, stacked above the text on a phone; an entry whose video is vertical shows no poster and carries the pill alone (decided 13.11.2026, I.4). The video itself plays on the entry's own page, not here. At most five entries on the front page; older ones live on their pages and in the sitemap.

**Sub-page frame.** The sky layer and the nav exactly as the front page, with the wordmark linking to `/`. In the nav row, in place of the section links, a single `← Back to the front page` in the nav's 500 weight. Under 420 px the wordmark's text is hidden and the sun mark alone goes home, because the two do not fit on one row (J.2). The page's content column is `max-width: 820px` inside the usual `.wrap`, narrower than the front page because it is read rather than scanned.

**Sub-page title block.** Mono subject mark in `--sun-deep`, h1 at the front page's h2 size (`clamp(28px,3.4vw,48px)`), the lede in Public Sans 300 at 17px, max 58ch, and the status line in the §02 style with its dot: green for Live, the sea for infrastructure, and the sun when the line is a result rather than a word from the product scale (J.3). The column sits on the left edge of `.wrap`, on the wordmark's line, as the front page's headings do (J.2).

**Video block.** A 16:9 frame in `--paper-2` with radius 8 and the plate's long shadow, holding a `<video controls preload="none" playsinline>` with its poster and, where a `.srt` exists, a `<track kind="captions">` converted to WebVTT. Under it, a mono caption: what it shows and its length. On a phone the vertical cut is used where one exists, in a 9:16 frame at most 420 px wide, centred; on `/rooms/` the phone is a viewport up to 600 px, a short script picks the cut and its poster once at load, and without JavaScript the 16:9 cut plays everywhere (Q.1). The caption sits on the column's left edge under a 16:9 frame and is centred under a 9:16 one. A page whose only video is vertical uses that 9:16 frame at every width, centred in the column (I.3); a 16:9 frame would shrink it to a strip between black bars. On `/reviewglass/` the same 16:9 frame holds the §03 drawing instead of a video (X.1): the page's own copy of the front page's canvas code, the front page's still at once, the glass moving only while the frame is on screen and the still alone under reduced motion or `?static=1`; its mono caption says it is a drawing.

**Evidence block.** A hairline, a mono label `Evidence`, and a list of links in two columns on wide screens: the name over the address, exactly as the shore's link list. This is where a page sends the reader for the long version.

**Foot of a sub-page.** The shore's water, glints and sun path as on the front page, then the back button repeated as a paper pill, then the footer line with the page's own revision date. No correspondence block: the contact is on the front page's shore (J.1).

### 3.7 Components and motion added in v5.0.0 (adr.sws.026, round AY)

The measures are the mockup's (`docs/mockups/flow-5/style.css` and `script.js`). Since 6.12.2026 the glass, the light bodies, the chapter numerals, the sun rail, the stage, the carousel and the timeline are in `index.html`, which is the truth for them; the mockup is the record of what was decided from, and its builder stands on the page as it was before V7 (`main 8dbf29e`). Where this section and sections 3.4 and 3.6 describe the same part (the §02 plate, the §03 drawer, the §04 entry), this section is the spec for the revision.

**Glass.** A lifted surface with radius 24 (22 on carousel cards, 20 on panels): a 135° gradient from `rgba(255,255,255,.74)` to `rgba(255,253,249,.44)`, `backdrop-filter: blur(22px) saturate(1.55)`, a bright inner edge (1 px of white at .72 and a full white line on the top edge) and a long shadow tinted with `--sea-deep`. A fixed sheen crosses the upper left corner; on fine pointers a soft light follows the pointer across the card. Text on glass uses the page's own text tokens and `--sun-ink` (adr.sws.024). Chips and round buttons are the same glass at .78 to .8 white with a 12 to 14 px blur.

**Light bodies.** Glass needs something to bend. Each of the three sections carries two or three blurred discs (420 to 560 px, blur 64 px) behind its cards, in the sun's warm tones and the sea's cool one, drifting on 22 to 31 s loops. Their box clips them horizontally, because they are wider than a phone. On the stage the warm bodies fade and the cool one rises as the reader passes from the commercial products to the instruments.

**The stage (§02, AY.1).** The section head scrolls as before. Under it the section is one screen plus three stretches of 0.9 screen plus a half screen tall, and its stage is `position: sticky` at the top, a full screen high. The four products are stacked in one place; the reader's own scrolling moves through them, and nothing takes the scroll away. A product rests for the first 56 % of its stretch and hands over during the rest: the front card is lifted off to the left with a 7° turn and fades, its text rises out, the next card comes forward and its text rises in. The cards waiting behind sit 34 px higher and 6 % smaller each, so their mono captions show like index tabs. Each card is glass with a 12 px rim around the 16:10 video (radius 14); the video plays muted while its card is in front and a click gives it sound, as in V6; one video plays at a time, and none moves with the scroll. The spec strip's three items are glass chips around the video (one on the upper right corner, two hanging under the card, the left one on its lower edge and the right one a row lower, so that no chip lies over the picture: round BC.1, 6.12.2026) that arrive one after another and float 10 px on 7 s loops; a chip blurs what is behind it only here. Above the stage a mono row names the group (it rolls from `Commercial products` to `Tools and research instruments`) and counts `01` to `04`; under it a track of the four names fills in the sun's gradient as the reader goes, and a name is a button that scrolls to its product.

**The stage's fallback.** Under 1000 px of width, under 680 px of height, where the tallest product does not fit between the nav and the track, with reduced motion and in static capture the stage does not stick: the same markup is a column of glass plates with the group labels between them, alternating sides on wide screens, the chips in a row under the video. With motion each plate tilts up into place as it is scrolled to (11° to 0, 54 px to 0) and its text fades in with it, and the plate nearest the middle of the screen plays its video.

**The carousel (§03, AY.2).** A full-width row with native horizontal scrolling and `scroll-snap`, so touch, trackpad and keyboard work as the browser gives them; its side padding lets the first and the last card reach the middle. A card is glass, `clamp(270px, 31vw, 400px)` wide: the product's capture at 16:10 (radius 13), a mono row with the year and the status tag behind a dot (green for live, the sea otherwise), the name as an h3 and the one-line description. The card nearest the middle faces the reader; the others turn away 15° per place, sink 20 px, shrink 8.5 % and fade 24 % per place, up to 2.4 places. The mouse drags the row; a click on a card that is not in the middle brings it there, and a click on the middle card's picture opens it in the lightbox at its full size, under the caption the drawer's preview carried. Under the row: a previous and a next button in glass, and between them the eight names in mono on one row, the current one on a glass pill, each a button; under 1000 px of width the names are not shown and the two buttons stand alone. Under that, one glass panel at most 1000 px wide carries the middle card's name and state, its paragraph on the left and its three facts and its links on the right (one column under 1000 px), and changes with a 200 ms fade. Salpa Defence keeps its brand mark on Kuusi and the `ACCESS DENIED` stamp, and its picture does not open. Behind the row the section carries two light bodies, a warm one at the right and a cool one at the left, and the chapter numeral `03` stands behind its head. Without JavaScript each card shows its own paragraph, facts and links, the row starts at the page's left edge, and the buttons, the names and the panel are not shown.

**The timeline (§04, AY.3).** One hairline 148 px from the left edge (7 px under 1000 px), filled in the sun's gradient down to where the reader is, with the sun as a 14 px disc at the end of the fill. Each entry: its date in mono left of the line (above its card under 1000 px), a node on the line that lights when the sun reaches it, and a glass card with a mono event line behind a sun dot (a result, section 0.4), the h3, the paragraph, the pill to the entry's page or demo, and at the right its pictures (under the text and side by side under 1000 px). A picture is a small tilted card that opens in the lightbox, and a button, so the keyboard reaches it: 206 px wide for a photograph or a capture, 188 px for a landscape certificate, 128 px for a tall one. Each card tilts up into place as it is scrolled to (9° to 0, 44 px to 0, its opacity from .25 to 1). At most five entries, newest first, as in v4.

**The sun rail (AY.4).** On screens 1180 px and wider, fixed at the right edge and centred: a hairline at most 360 px tall with a tick per chapter (the connection, the products, also in production, recent, before the software, the approach, the correspondence) at the chapter's place along the page, and a 12 px sun at the reader's place. From 1500 px of width the current chapter's name shows beside its tick; under that, and for the other chapters, the names show while the pointer is on the rail. A tick scrolls to its chapter. On the shore the rail turns light with the nav. The rail is hidden from assistive technology: the nav is the navigation.

**Chapter numerals (AY.4).** Behind the heads of §02, §03 and §04 the chapter's number in the display face, `clamp(120px, 19vw, 270px)`, drawn as a 1 px hairline of `--sun-deep` at .26 with no fill, drifting against the scroll at 16 % of its speed. Not shown under 900 px.

**Reduced motion and static capture.** Everything is visible and still: no sticking stage, no tilt, no floating, the timeline's line full and every node lit (so also without JavaScript), the carousel flat with native scrolling, its buttons and names moving the row at once.

---

## 4. CONTENT

The front page's copy is decided item by item in **`docs/design/copy-v3.md`**, which stays the source of every text on it; the sub-pages' copy is decided the same way in **`docs/design/copy-v4-pages.md`** when they are built. This section indexes both.

| Part | What | Source items |
|---|---|---|
| Frame | title, meta description, nav, kicker, headline, lede, meta row, portrait caption | copy-v3 0.1 to 0.10 |
| §01 | `Four disciplines. One shared method.`, intro, four items | copy-v3 1.1 to 1.11 |
| §02 | `Products people pay for, and the instruments behind them.`, groups, MasterForge, Luviamo, Somnus, Atlas | copy-v3 2.1 to 2.34 |
| §03 | `More products, tools and instruments.`, eight rows (HomeTeam added in v4) | copy-v3 3.1 to 3.39, copy-v4-pages 3.40 to 3.57 (3.47 to 3.57: the wordings corrected in rounds BD to BF, 6.12.2026) |
| §04 Recent | the section title, the Since AI 2026 entry, the AMD ACT III entry | copy-v4-pages 4.1 to 4.9 |
| §04 Recent, the timeline | the CASSINI Hackathon entry (GridGuard), the three event lines, and the alt text and caption of every picture | copy-v4-pages 4.12 to 4.23 (rounds AZ and BG, 6.12.2026) |
| SF3D | claim, lead, button, chamber label, title, two paragraphs, records, readouts, captions | copy-v3 4.1 to 4.11 |
| §05 Approach | `How the work gets done.`, three rules, the creed, method | copy-v3 5.1 to 5.11 |
| §06 and footer | `Let's talk.`, body, email, link list, footer | copy-v3 6.1 to 6.8 |
| `/rooms/` | mark, h1, lede, status, video caption, body sections, evidence list, the Atlas plate's button | copy-v4-pages R.1 to R.15 |
| `/reviewglass/` | the same shape, and the drawer's link and fact | copy-v4-pages RG.1 to RG.15, X.1 to X.3 |
| `/silent-context/` | the same shape | copy-v4-pages SC.1 to SC.14 |
| `/hometeam/` | the same shape | copy-v4-pages HT.1 to HT.16 (rounds Y onwards) |
| Shipped with the site | OG title and description per page | copy-v4-pages 7.1 to 7.n |

Rules for copy, on every page of the site: English, first person singular, no em dashes, no relative time, every status dated and no product version numbers (adr.sws.015), one status scale (Live, In use, Closed beta, Pre-alpha, Venture), no hero statistics, no generic adjectives, the company name only in the footer and the structured data, no employer's product names (adr.sws.006), no technology names in spec strips. A claim about another project is checked from that project's repository or its live service in the same session, never from memory.

---

## 5. TECHNICAL

### 5.1 Stack

Static files with inline CSS and JS, `images/`, `media/`, `fonts/` (self-hosted, adr.sws.025), Cloudflare Pages with Git integration (adr.sws.001; the React migration is off the roadmap, adr.sws.008). The front page is `index.html`; each sub-page is `index.html` in its own directory. No build step and no shared template file: the frame is copied into each page, and `scripts/check-site.mjs` is what keeps the copies honest.

### 5.2 Assets shipped with the site

| Asset | Source | Page file |
|---|---|---|
| Portrait cutout | `images/Petri.jpg` (16.8.2026), cut out 18.9.2026 | `images/petri-cutout.webp` + `.png`, two sizes (880 and 440 px) |
| MasterForge chain video | MasterForge's compositor, `MF_LAYOUT=landscape python render_ad.py variant_site` in `masterforge/data/video creation/src_video/` (local), encoded CRF 22 + AAC 128k | `media/masterforge-chain.mp4` (2.3 MB) + `media/masterforge-chain-poster.jpg`; the EQ clip removed 14.11.2026 (AJ.4) |
| Luviamo video | `luviamo.app/media/luviamo-esittely-v2.mp4`, copied 19.9.2026 | `media/luviamo-intro.mp4` (5.1 MB) + poster; both clips `preload="none"` |
| Rooms video | `sf3d-ai-lab/media/publish/rooms/rooms-en.mp4` (1920x1080, 118 s, 6.4 MB) and `rooms/rooms-en-916.mp4` (1080x1920, 5.9 MB), local renders the lab's git ignores; captions `sf3d-ai-lab/site/public/video/rooms-en.vtt` | `media/rooms-en.mp4`, `media/rooms-en-916.mp4` (copied as they are, P.1), `media/rooms-en.vtt` (on by default, P.4) + `media/rooms-en-poster.jpg` and `media/rooms-en-916-poster.jpg`, the `BLIND` card at 23 s (P.2); made 13.11.2026 |
| Silent context video | `sinceai2026/silent-context-third-place-9x16-captions.mp4` (1080x1920, 77.8 s, 15.7 MB) | `media/silent-context-916.mp4` (720x1280, H.264 CRF 25, AAC 128 kb/s, faststart, 5.55 MB, made 13.11.2026) + `media/silent-context-916-poster.jpg`, the frame at 1.5 s (I.1) |
| Drawer captures, the carousel's pictures since V7 | `docs/mockups/shots/` | `images/shot-*.webp` with JPG fallbacks. Ultra Gravel's is `images/shot-ultragravel-loop.webp` since 6.12.2026 (1640x882): the capture of 18.9.2026 without its panel's header row, which carried the application's build string (round BB.1, `docs/mockups/carousel-pictures.py`); the old file and its unused preview crop are removed |
| HomeTeam | screens cut from its design mockups (adr.sws.020, 13.11.2026, replacing the drawn instrument of 11.11.2026); captured from a copy outside the repository with the names swapped for nicknames | `images/hometeam-*.webp` with PNG fallbacks; the drawer's `images/shot-hometeam.webp` (PR F, 13.11.2026); the canvas sketch removed |
| ReviewGlass | its own windows (the glass, the diff window, the halo, the dock) rendered from its public `main` with a staged core, over a staged screen re-enacting this site's version-guard fix (commit `2aef4d2`), light Windows theme (adr.sws.021, round AE, 14.11.2026); `docs/mockups/reviewglass-mockup.py`, made outside the repository | `images/reviewglass-mockup.webp` (1640x922) with a JPG fallback, the lead medium of `/reviewglass/` and the §03 drawer's image (PR G, 14.11.2026, round AG); the 2x source `source-assets/ReviewGlass mockup 2x.png`; the canvas sketches removed |
| SpectralForge | `source-assets/spectralforge.png` (2389x1065) | `images/product-spectralforge-view.webp` with a JPG fallback since 6.12.2026 (1600x676): the screenshot without its top bar, which carried the signed-in account's address (round BB.2, `docs/mockups/carousel-pictures.py`); the old file is removed. The source still carries the bar |
| Salpa mark, SF3D photographs | as in v3.0.0 | unchanged |
| §04 timeline pictures (v5) | Petri's sources of 6.12.2026, kept outside the repository: the team photograph from the CASSINI Hackathon, the Since AI certificate (PDF), a screenshot of the AMD ACT III certificate page; a still of the public GridGuard demo; the title frame of `AMD act3/video/final/as-prescribed-demo.mp4`. What is taken out of each is written in `docs/mockups/flow-5/pictures.py` | in the mockup `docs/mockups/flow-5/media/*.webp`; on the page as `images/recent-*.webp`, each with a JPG fallback and a small card file (`docs/mockups/timeline-pictures.py`; `docs/design/apps-v3.md`, section F) |
| OG image, front page | generated 18.9.2026, 1200x630 | `images/og-cover.jpg` |
| OG image, per sub-page | `docs/mockups/og-<page>.html` (the subject mark and the h1 on the dawn sky, in `og-cover.jpg`'s build, with the site's own fonts) rendered by `docs/mockups/shoot.py` | `images/og-<page>.jpg`, 1200x630; `og-silent-context.jpg` made 13.11.2026 (I.2), `og-rooms.jpg` made 13.11.2026 (P.3), `og-reviewglass.jpg` made 13.11.2026 (X.3) |
| Icons | `scripts/icons.py`, drawn from the sun mark | `/favicon.ico` (16, 32, 48), `/icon-192.png`, `/icon-512.png`, `/icon-maskable-512.png`, `/apple-touch-icon.png`, `/site.webmanifest` |
| Favicon, inline | the sun mark as an SVG data URI | kept as the first `<link rel="icon">` in every `<head>` |

### 5.3 Head, SEO and GEO

Every page: `<meta name="description">` written for that page, canonical to its own address, `theme-color #F9F7F1`, Open Graph and Twitter card with that page's title, description and image, `og:image:alt`, and `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`. The icon links come in the order: the SVG data URI, `/favicon.ico`, `/icon-192.png`, `/apple-touch-icon.png`, `/site.webmanifest`.

`robots.txt` allows all and disallows `/docs/`, `/source-assets/` and `/scripts/`. `sitemap.xml` names every page of the site with its own `lastmod`, and CI checks the front page's `lastmod` against `BUILD_INFO.updated`.

Structured data (adr.sws.019, amending the decision of 18.9.2026) in the front page's `@graph`:

- `WebSite` with `name`, `url` and `publisher` pointing at the Organization
- `Organization` as today, with `sameAs` naming `masterforge.app`, `virustutka.app`, `ultragravel.app`, `tilastosilta.fi`, `sf3d.fi` and the GitHub profile; not `luviamo.app`, which is Innovasystems Oy's (round BQ.1, 29.12.2026)
- `Person` as today
- one `SoftwareApplication` per product anyone can open (five: MasterForge, Luviamo, Virustutka, Ultra Gravel, TilastoSilta), each with `name`, `url`, the page's own one-line description, `applicationCategory`, `operatingSystem`, `author` pointing at the Person and `publisher` pointing at the Organization, except Luviamo's, which is Innovasystems Oy with its own address, as the plate says (adr.sws.019, amended 29.12.2026)
- SF3D AI Lab as a `WebSite`, because it is a research lab site and not an application
- `logo` on the Organization, the sun mark at `/icon-512.png`

A sub-page carries only what it is about: `WebPage` with `isPartOf` the WebSite, plus the one `SoftwareApplication`, `SoftwareSourceCode` or `CreativeWork` the page describes, and a `VideoObject` for the page's own video where it has one. No entity on a sub-page that the front page does not also know, except that video (adr.sws.019, amended 12.11.2026). `/silent-context/` carries `WebPage`, `SoftwareSourceCode` and `VideoObject`, and the front page's graph gains the same `SoftwareSourceCode`.

### 5.4 The site answers for itself (adr.sws.017)

`404.html` at the root, so Cloudflare Pages answers `404` for an unknown address instead of serving the front page with `200`. The icons and the manifest are real files at the root with their own `_headers` cache rules. `scripts/check-site.mjs` fails when any of them is missing.

### 5.5 Performance

Targets: Lighthouse 95+, LCP under 2 s, CLS under 0.05. No video loads before it is asked for: every clip is `preload="none"` with a poster, and the clips on sub-pages have `controls` rather than autoplay. All images `loading="lazy"` except the portrait; WebP first with a JPG fallback. A sub-page carries only its own media.

V7's condition (AY.4, adr.sws.026): the front page keeps what it measured live on 17.11.2026 (Lighthouse mobile 100/100/100/100, LCP 1.1 s, CLS 0). Each section of V7 is measured the same way before it is merged (three runs or more on a compressing local server, then the preview), and where a number falls, motion or glass is cut. Every movement is a transform or an opacity; `backdrop-filter` sits only on the cards, and the stage's and the timeline's pictures are fetched when their section comes near, as the posters are.

Measured for the first section on 6.12.2026, before anything was committed (Lighthouse 13.7.0, mobile, a compressing local server, the built page and `main` in turn): accessibility, best practices and SEO 100 and CLS 0 in every run of both; performance 99 or 100 on both; FCP 0.94 to 0.99 s on the built page against 0.91 to 0.98 s on `main`; the page weighs 213 kB against 208 kB. The largest paint is the hero's lede at about 0.95 s in most runs and the hero's h1 at 2.1 s in some (three of twelve runs of the built page, two of nine of `main`): the h1's words rise after the first paint, and when a run counts them the paint is late. That is V6's own behaviour, not the stage's, and it is a question for the hero (BUILD_INFO). Lighthouse measures the load, not the scrolling: how the glass scrolls on a real phone has not been measured.

Measured live after the deploy (6.12.2026, five runs): 100/100/100/100, FCP and LCP 1.10 to 1.16 s and CLS 0 in four runs; performance 99 and LCP 2.13 s in one, where the portrait was the largest paint. The previous deployment and the new one measured in turn on their own Cloudflare addresses, fourteen runs each, gave the same picture: the portrait was the largest paint in one run of the old and two of the new. On Cloudflare it is the portrait and on a local server the h1; both are faded in by the script after the first paint, and both are the hero of V6.

Round BA.1 (6.12.2026) measured five variants of the hero in turn, five local runs each (`docs/mockups/hero-lcp/build.mjs`): without the fade the portrait is the largest paint in every run (LCP 1.73 s), because it is then the largest thing on the screen and arrives after the text; with the portrait's fade waiting for its image the lede is the largest paint in every run (0.89 to 0.97 s). Petri chose the second. It does not bring the portrait to a person sooner: it takes the chance out of the measurement. Built the same evening: six local runs 100/100/100/100, LCP 0.88 to 0.99 s, the lede in each. Forced on the pull request's preview by holding the image back: the current page counts the portrait whenever its image is late (at 0.74 s and 1.66 s for 0.6 s and 1.5 s of delay); the third build counts the lede whether the image comes at once or late (twenty-four loads of twenty-four). Two earlier builds each left a hole that only this forced test showed. Live since 6.12.2026 (PR #47): on the live page the portrait was the largest paint in none of twenty-four forced loads, and six Lighthouse runs gave 100/100/100/100, LCP 1.06 to 1.16 s and CLS 0. The h1 can still be the largest paint when the browser drops frames while its words rise (once in those twenty-four loads); that is left as it is.

Measured for the second section on 6.12.2026, before anything was committed (Lighthouse 13.7.0, mobile, the built page and `main` copied to the same folder and served by the same compressing server, six runs each in turn): accessibility, best practices and SEO 100 and CLS 0 in every run of both; performance 99 or 100 on the built page (one run at 99) and 98 to 100 on `main`; FCP and LCP 0.89 to 1.01 s on the built page, the lede the largest paint in every run; on `main` 0.89 to 1.02 s with the lede in five runs and 2.1 s in one, where the h1 was the largest paint (the known case, BUILD_INFO `next`); the page weighs 209 kB against 210 kB. The main thread works no longer on the built page (1.25 s against 1.34 s under Lighthouse's throttle in this batch), and the script less (82 ms against 107 ms): the sketches' frame loop is gone. This batch is of the page as committed, on `main` `f7b66f2`, which had gained the hero's change of round BA.1 during the session. Three batches earlier the same day, against `main` as it was before that change, gave the same picture: the page as built before round BB in seven runs (100 in each, 0.88 to 0.97 s, and the hero's clip alone the same), after round BB in six (0.93 to 1.00 s, one run at performance 99) and with the lightbox's caption in six (100 in each, 0.88 to 0.94 s). Two earlier batches are not counted: the built page was served from the working tree on another drive than `main`, and that server answered slowly in some runs (the document in 370 to 840 ms, the fonts in 2.5 s), which read as a first paint at up to 3.9 s (LESSONS 6.12.2026). The hero's occasional late paint appeared only in runs served that way. On a phone `innerWidth` is the device's 375 px (380 px on `main`, the hero's glow). How the carousel's glass scrolls on a real phone has not been measured.

Measured live after the deploy of the second section (6.12.2026, five runs): 100/100/100/100 in each, FCP and LCP 1.11 to 1.20 s with the lede the largest paint in each, CLS 0, 223 kB. The preview measured the same before the merge (five runs, LCP 1.10 to 1.16 s), with best practices 96 and SEO 69 from the preview address itself: the analytics beacon's post is refused from it, and Cloudflare marks previews `noindex`.

Measured for the third section on 6.12.2026, before anything was committed (Lighthouse 13.7.0, mobile, the built page and `main` `528bfa0` copied to the same drive, each served at the root of its own instance of the same compressing server, in turn; three batches, twenty-four runs each): accessibility, best practices and SEO 100 in every run of both, and CLS 0 as Lighthouse shows it. `main`: performance 100 in all twenty-four, FCP and LCP 0.88 to 0.97 s, the lede the largest paint in each. The built page: performance 100 in twenty-two, FCP and LCP 0.89 to 0.97 s with the lede in each of those, and two runs at 97 and 99 with LCP 2.10 s and the h1 as the largest paint. The page weighs 215 kB against 212 kB, and the first load carries none of the timeline's pictures. The main thread works about as long (a median of 1.09 s against 1.03 s under Lighthouse's throttle) and the script the same (74 ms against 72 ms). The two slow runs are the hero's known case, and their own record says what it is: the web fonts arrived after the first paint (the lede shifted by 0.0002, cause `Web font loaded`; the fonts were asked for at 35 and 77 ms instead of 15 ms), so the h1 was painted again in its own face and counted late. That is a race between the fonts and the first paint in the hero, which the timeline has no part in; it showed on `main` in one run of six earlier the same day. Sampling does not say whether the built page meets it more often (two of twenty-four against none), so it was also counted directly from the browser's own `largest-contentful-paint` entries, thirty loads of each page in turn, with the CPU as it is and slowed four times: the lede in thirty of thirty for both pages, both ways. A first batch of this measurement was thrown away: both pages were served from sub-folders of one server, so their root paths (the fonts, the manifest) answered 404 and both measured LCP 1.95 s and best practices 96, which are not `main`'s numbers (LESSONS 6.12.2026).

Measured live after the deploy of the third section (6.12.2026, six runs): 100/100/100/100 in each, FCP and LCP 1.09 to 1.14 s with the lede the largest paint in each, CLS 0, 226 kB. Before the merge the preview and the live page were measured in turn, eight runs each: the live page at performance 100 and LCP 1.11 to 1.17 s in all; the preview at LCP 1.11 to 1.21 s with performance 100 in seven runs and 99 in one; the lede the largest paint in all sixteen. With the third section live, V7 holds its condition: the front page measures what it measured on 17.11.2026.

### 5.6 Accessibility

Reduced motion honoured. Every interactive element is a button or a link with `aria-expanded` where it opens something; `:focus-visible` outline in `--sun`; the lightbox is a dialog closed by Escape. On a sub-page the back button is a real link to `/`, reachable first by keyboard. A video has captions where a caption file exists, and its caption text says what it shows.

In V7: the stage never takes scrolling from the reader, and its track's names are buttons. The carousel is a labelled region (`aria-roledescription="carousel"`) whose row takes focus and answers the left and right arrow keys; its two buttons and its names are buttons, the button at an end of the row is disabled, the current name carries `aria-current`, and the detail panel is a polite live region. With JavaScript a card's own paragraph, facts and links are not rendered, so a screen reader meets them once, in the panel. The lightbox is reached with a pointer or a touch only, as the cryo chamber's photographs are. A picture in the timeline is a button to the lightbox with an alt text that says what the picture shows. The sun rail and the chapter numerals are hidden from assistive technology.

### 5.7 Analytics

Cloudflare Web Analytics, once the token is fetched from the dashboard (open in BUILD_INFO).

### 5.8 CI

`scripts/check-site.mjs` on pull requests and `main`: local file references exist, required head elements, no em dashes in copy, forbidden strings (the employer's product names, `2008-2016`, "Launching within the month", "coming soon", "within the month", "recently"), no product version numbers (with a self-test, so a broken pattern cannot pass silently again), the footer `data-revised` equals `BUILD_INFO.updated`, the GitHub link appears at least four times, `sitemap.xml` `lastmod` equals `BUILD_INFO.updated` and names the canonical address, and the site's own files exist (`404.html`, the five icons, the manifest). Since 13.11.2026 the checks run over every page the sitemap names, each against its own canonical address and its own `lastmod`; a sub-page on disk that the sitemap does not name, or that the front page does not link, fails the gate, and a sub-page must carry its back button. Since 15.11.2026 (adr.sws.014) every product's status on the front page (group, state words, year, address, licence) and on its sub-page is checked against `docs/facts.json`, the one source the page shares with the profile README; a product on the page without a fact fails, and a decided fact the page does not carry yet is a pending record the check prints on every run. The check's self-test lives with it in `scripts/facts.mjs`. Since 6.12.2026 (the carousel) the facts check reads §03's products from the cards (the name from the card's h3, the year and the state from its mono row; the place is `card` in `docs/facts.json`), no longer from the drawers; its self-test gained cases for the card and one that proves a page still carrying drawers fails. The file check also follows `data-full`, the full-size picture a card names for the lightbox, with its own line in the reference self-test.

---

## 6. FOUNDER DATA (authoritative)

```
Name:       Petri Korhonen
Role:       Full-stack AI Developer; founded Sunrise Software Oy, Tampere, Finland, in 2025
Email:      pete@sunrisesoftware.app
GitHub:     github.com/pkorrrhonen-cmd
Alias:      SF3D (extreme overclocking 2006 to 2016; SF3D AI Lab, sf3d.fi, 2026)
Day work:   digital health software to clinical and regulatory standards
```

---

---

## 7. DESIGN ITERATION LOG

| Version | Date | Key changes | Status |
|---|---|---|---|
| V4.5 | 2026-04-18 | cabinet dark, Fraunces, SF3D section (SEED v2.0.0) | published, superseded |
| Look 1 | 2026-09-17 | three sunrise palettes on one screen; A shifted toward C chosen (adr.sws.010) | done |
| Flow 1 | 2026-09-17 | elements, motion, flow; "exactly the right direction" (adr.sws.011) | done |
| Flow 2 | 2026-09-18 | Petri's answers applied: tighter, cutout portrait, reading light, parked previews, growing plus, lighter shore, cryo chamber, living plates | done |
| Type 1 | 2026-09-18 | six pairs; Familjen Grotesk + Public Sans chosen (adr.sws.012) | done |
| Flow 3 | 2026-09-18 | the decided copy (copy-v3.md); two headings and the cryo text re-decided | done |
| Flow 4 | 2026-09-18 | the decided app views (apps-v3.md) | accepted (adr.sws.013) |
| V5 | 2026-09-18 | `index.html` rewritten to Flow 4 with the page assets; check-site green | live 18.9.2026 (PR #1) |
| V5 feedback | 2026-09-19 | 14 items from chat's reading of the live page (`docs/design/feedback-v5.md`) | done, decided with Petri |
| V5 dates | 2026-09-20 | every product version number removed; a status carries a date (adr.sws.015) | live 20.9.2026 (PR #4) |
| Site files | 2026-11-11 | `404.html`, the icon files and the manifest, the sitemap's date, the version guard repaired (adr.sws.017) | **PR A, no page change** |
| V6 spec | 2026-11-11 | the site gains pages (adr.sws.018), §04 Recent, HomeTeam's drawer, the structured data names the products (adr.sws.019) | spec written |
| V6 front page | 2026-11-12 | PR B: §04 Recent with two entries, Approach and Correspondence renumbered, the nav's Recent, HomeTeam's drawer with its drawn instrument, the icon links, `max-image-preview`, `og:image:alt`, the structured data | PR B, live 12.11.2026 (PR #7) |
| V6 /silent-context/ | 2026-11-13 | PR C: the first sub-page, its video, poster and share image; the front page's entry 1 pill and `SoftwareSourceCode`; CI over every page | PR C, live 13.11.2026 (PR #9) |
| **V6 /rooms/** | 2026-11-13 | PR D: the decision rooms page, its two cuts with captions on by default, posters and share image; the Atlas plate's button in §02 | **PR D, live 13.11.2026 (PR #11)** |
| **V6 /reviewglass/** | 2026-11-13 | PR E: the ReviewGlass page with the §03 drawing enlarged and its share image; in §03 the drawer's link to the page and its corrected fact, and the code entity in the front page's graph | **PR E, live 13.11.2026 (PR #13)** |
| **V6 /hometeam/** | 2026-11-13 | PR F: the family application's page with five screens cut from its design mockups (names swapped outside the repository, adr.sws.020) and its share image; the HomeTeam drawer's screen and link in §03 | **PR F, live 13.11.2026 (PR #16)** |
| MasterForge video | 2026-11-14 | rounds AH to AJ: the §02 plate's EQ strip replaced by the chain in 16:10 (measures, repairs, masters, raw against mastered), sound on a click; the video plates share one script | built in PR H |
| ReviewGlass mockup | 2026-11-14 | round AE: ReviewGlass's own windows drawn by its own code with a staged core, over a staged screen, replacing the drawing on `/reviewglass/` and in §03 (adr.sws.021) | decided (AE, AF), built in PR G (round AG) |
| **V7, §02** | 2026-12-06 | the glass, the light bodies, the chapter numeral, the sun rail and the stage built into `index.html` with Petri; section 3.7 narrowed in seven places (section 0.2) | **live 6.12.2026 (PR #45), SEED v5.1.0** |
| **V7, §03** | 2026-12-06 | the carousel of eight glass cards with one detail panel in place of the drawers, and the chapter numeral 03, built into `index.html` with Petri; two pictures cut again and the hero's glow clipped (round BB); section 3.7 narrowed (section 0.1) | **live 6.12.2026 (PR #49), SEED v5.2.0** |
| **V7, §04** | 2026-12-06 | the timeline of three dated entries on a line the sun travels, with five pictures that open in the lightbox, the CASSINI entry and the chapter numeral 04, built into `index.html` with Petri (rounds AZ and BG); section 3.7 narrowed (section 0) | **live 6.12.2026 (PR #55), SEED v5.3.0** |
| **Flow 5** | 2026-12-06 | the page as a story scrolled through: glass over bodies of light, the §02 stage, the §03 carousel, the §04 timeline with pictures, the sun rail and the chapter numerals (`docs/mockups/flow-5.html`, `docs/design/look-2026-12.md`) | **big lines decided (round AY, adr.sws.026); §02 and §03 built, §04 not** |

---

## 8. NEXT STEPS

For V7 (decided 6.12.2026, nothing built; nothing that touches a page is built alone, CLAUDE.md):

1. **Done 6.12.2026:** Petri gave the result's address (`cassini.eu/hackathons/Finland`: `2nd place: Team GridGuard`), his pictures and his word on names and permissions; the timeline's five pictures are made (section 5.2).
2. **Round AZ** (`docs/design/look-2026-12.md`, copy-v4-pages 4.12 to 4.22): the CASSINI entry's heading and body, the pictures of the three entries, and the correction of the live page's sentence on As Prescribed, which is public and is said not to be.
3. **Build, a section at a time, each measured before it is merged.** Built 6.12.2026: the glass, the light bodies, the chapter numeral of §02, the sun rail and the stage (section 0.2), the carousel (§03, section 0.1), and the timeline (§04, section 0) with its pictures and the CASSINI entry decided in rounds AZ and BG. With the timeline every section of V7 is built.
4. **The sub-pages**: whether they take the glass (the video block, the evidence block) is asked after the front page.

The steps of V6, as they stood in v4.1.0. The order is the order of the decisions taken on 11.11.2026.

1. **Done 11.11.2026, PR A, no page change:** `404.html`, `favicon.ico` and the four PNG icons from `scripts/icons.py`, `site.webmanifest`, the `_headers` rules for them, `sitemap.xml` `lastmod`, the repaired version guard with its self-test, and the two new checks in `check-site.mjs`.
2. **Read before any copy is written:** the `hometeam` repository's README and BUILD_INFO for the drawer and its page, the live SpectralForge beta gate (A7), and the profile README against the page (A10, the session routine).
3. **`docs/design/copy-v4-pages.md`**: every new text as a numbered item, decided with Petri through decision boxes, four a round. The front page's items were decided 11.11.2026 (rounds A to C); `/silent-context/` was decided 12.11.2026 (rounds E to H, items SC.1 to SC.14); `/rooms/` 13.11.2026 (rounds K to O, items R.1 to R.15); `/reviewglass/` 13.11.2026 (rounds S to W, items RG.1 to RG.15).
4. **The media**: done 13.11.2026 for `/silent-context/` (the video, its poster, the share image). Done 13.11.2026 for `/rooms/` (round P: the two cuts and their captions copied, two posters, the share image). Done 13.11.2026 for `/reviewglass/` (round X: the share image; its lead medium is the §03 drawing). **Petri 13.11.2026:** real mockups of the applications have to get onto the pages in place of the drawn instruments, and ReviewGlass's is built some other way than a screen capture, because the glass excludes itself from capture (only the dock and its drawer are visible to one, ReviewGlass adr.rg.025); the method is decided with Petri, one product at a time, and gets a decision file. HomeTeam is the first product under that line (round Y, 13.11.2026, adr.sws.020): screens cut from its design mockups, nicknames only. ReviewGlass is the second (round AE, 14.11.2026, adr.sws.021): its own windows drawn by its own code with a staged core over a staged screen; its copy was decided in round AF and it was built in PR G (round AG), 14.11.2026. Atlas and Somnus are the third and fourth (round AK, 15.11.2026, adr.sws.022): the sf3d.fi lab's explainer videos, each as a 16:10 cut made for its plate, Atlas's site cut of A1 first, then Somnus's B1. Done 13.11.2026 for `/hometeam/` (PR F, round AD): five screens and the drawer's 16:9 image cut from a name-swapped copy outside the repository, and the share image.
5. **Built 12.11.2026, PR B, the page**: §04 Recent with the two entries, the HomeTeam drawer, the nav's Recent link, the icon links and `max-image-preview` in `<head>`, `og:image:alt`, and the structured data of adr.sws.019. Checked on the preview URL at desktop and phone width before merging.
6. **PR C and after, one sub-page at a time**: `/silent-context/` built 13.11.2026 (PR C, with the front page's entry 1 pill), `/rooms/` built 13.11.2026 (PR D, with the Atlas plate's button), `/reviewglass/` built 13.11.2026 (PR E, with the drawer's link and fact), `/hometeam/` built 13.11.2026 (PR F, with the drawer's screen and link), each with its sitemap entry and its own `check-site` pass.
7. **Still open from before:** Cloudflare Web Analytics token, Lighthouse and the HTML validator on the live site, and the promotion of the Atlas model proposals (sent 15.11.2026 for adr.sws.003 to 022 and the modules; `BUILD_INFO.atlas_proposals_2026_11_15`). Done 15.11.2026: the static-bearer removal recorded as done (the entries were gone since 20.9.2026), adr.sws.014 accepted and built (`docs/facts.json`, the generator and the check), and the employer's names out of the profile README (`docs/design/profile-readme.md`).

---

## 9. DOCUMENT RULES

- Author name always "Petri Korhonen"; the company name only in the footer and the structured data.
- No em dashes in copy or documents; en dashes only in year ranges.
- Front page copy lives in `docs/design/copy-v3.md`, sub-page copy in `docs/design/copy-v4-pages.md`, app views in `docs/design/apps-v3.md`; this SEED indexes them and holds the design system.
- The site is edited only together with Petri (CLAUDE.md); a change to the design system is a new SEED version.
