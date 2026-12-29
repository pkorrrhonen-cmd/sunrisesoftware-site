# Copy for V6: the new texts (11.11.2026)

Every text that SEED v4.0.0 adds, one numbered item each, decided with Petri through decision
boxes (`decision-method.md`), four a round. **This file is the truth, the conversation is not.**
Each row carries its state: `draft` (written here, not asked yet), `decided` (the row says what),
`edit` (decided otherwise, the row says how), `dropped`.

`docs/design/copy-v3.md` stays the source of every text already on the front page. This file holds
only what is new, and when a V6 text replaces a V3 one the row names the item it replaces.

Order follows SEED v4.0.0 section 8: the front page first (PR B), then one sub-page per pull
request. The sub-page sections below carry the checked facts and the page's skeleton; their prose
is drafted in the round that builds them, from those facts and not from memory.

Rules, unchanged and binding on every page: English, first person singular, no em dashes, no
relative time, every status dated and no product version numbers, one status scale (Live, In use,
Closed beta, Pre-alpha, Venture), no hero statistics, no generic adjectives, the company name only
in the footer and the structured data, no employer's product names (adr.sws.006).

---

## A. The front page (PR B)

### A1. The nav and the head

| # | Where | Now | Proposal | State |
|---|---|---|---|---|
| 0.11 | Nav | `Sunrise Software · Products · Approach · Contact · GitHub ↗` | `Sunrise Software · Products · Recent · Approach · Contact · GitHub ↗`, Recent linking `#recent` | decided 11.11.2026 |
| 0.12 | `<head>` icons | the inline SVG data URI only | the data URI first, then `/favicon.ico`, `/icon-192.png`, `/apple-touch-icon.png`, `/site.webmanifest` | decided 11.11.2026 (the files shipped in PR A) |
| 0.13 | `<head>` robots | absent | `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">` | decided 11.11.2026 |
| 0.14 | `og:image:alt` | absent | `Sunrise Software: Understand the human first. Then build the better product for them.` | decided 11.11.2026 |

### A2. Section 04 Recent

| # | Where | Proposal | State |
|---|---|---|---|
| 4.1 | Section mark | `§04 Recent` | decided 11.11.2026 |
| 4.2 | Section title (h2) | `What I have been building, with dates.` | decided 11.11.2026 |
| 4.3 | Section intro | none. The entries carry themselves, and an intro would repeat the title | decided 11.11.2026 |
| 4.4 | Entry 1, date | `8 Nov 2026` | decided 11.11.2026 |
| 4.5 | Entry 1, name (h3) | `Third of fifteen at Since AI 2026` | decided 11.11.2026 |
| 4.6 | Entry 1, body | `Elisa's challenge in Turku, built alone over three days with AI tools. Silent context reads a maintenance conversation and binds every claim to the words it came from, with two clocks on each one, so you can ask what was known at any moment. The code is public.` | decided 11.11.2026 |
| 4.7 | Entry 1, link | pill `Read the whole thing ↗` to `/silent-context/`; the repository link lives on that page | decided 11.11.2026, lands with that page |
| 4.8 | Entry 2, date | `18 Oct 2026` | decided 11.11.2026 |
| 4.9 | Entry 2, name (h3) | `As Prescribed, for the AMD Developer Hackathon` | decided 11.11.2026 |
| 4.10 | Entry 2, body | `Five days on the health track. It turns a physiotherapy session into the patient's home program in the patient's own language, and it checks the therapist's prescription rather than the patient: every line is traced back to the words in the session, checked against the restrictions already on file, and translated back before anyone sees it. A conflict stops the program. Synthetic data only, and it was never opened to the public.` | decided 11.11.2026; the last sentence replaced on 6.12.2026 by 4.20 |
| 4.11 | Entry 2, link | none: there is no public surface and no public repository | decided 11.11.2026; **the reason is wrong** (checked 6.12.2026, below), see 4.21 |
| 4.12 | Entry 0 (the newest, V7's timeline), date | `29 Nov 2026`, the Sunday the winners were announced | **decided 6.12.2026 (BG.1)**: the day of the result, as in the other two entries |
| 4.13 | Entry 0, event line (mono, behind the sun dot) | `12th CASSINI Hackathon · Espoo` | **decided 6.12.2026 (BG.2)** |
| 4.14 | Entry 0, name (h3) | `GridGuard, second place at the CASSINI Hackathon in Finland` | **decided 6.12.2026 (AZ.1)** |
| 4.15 | Entry 0, body | `One weekend in Espoo, every line written there. GridGuard watches the power grid's line corridors on every free satellite pass. Public registers explain the changes that are already known, so a crew or a paid satellite image is used only where nothing explains a change. Of the teams on Fingrid's challenge, ours was placed first. I built the data and the engine, Janne Piiroinen the service and the interface, and Timo Oiva and Sami Malmi the pitch.` | **decided 6.12.2026 (AZ.2)**, with the sentence on Fingrid's challenge and the three names. The source of that sentence is Petri's word of 6.12.2026: the organiser's page does not carry it |
| 4.16 | Entry 0, link | pill `Try the demo ↗` to `https://gridguard.sunrisesoftware.app` | **decided 6.12.2026 (BG.3)**; the address answered 200 the same day |
| 4.17 | Entry 0, pictures | the team in front of the organiser's backdrop (caption `The GridGuard team at the CASSINI Hackathon · Espoo`) and a still of the demo's control room (caption `gridguard.sunrisesoftware.app · the control room`) | **decided 6.12.2026 (AZ.3)**; the captions as shown in the mockup |
| 4.18 | Entry 1, picture | the Since AI certificate of achievement without its number and its signature blocks (caption `Since AI 2026 · certificate of achievement`) | **decided 6.12.2026 (AZ.3)** |
| 4.19 | Entry 2, pictures | the title frame of the As Prescribed demo video (caption `As Prescribed · the demo video's title frame`) and the AMD ACT III certificate of completion, cut to its face (caption `AMD Developer Hackathon ACT III · certificate of completion`) | **decided 6.12.2026 (AZ.3)** |
| 4.20 | Entry 2, body, last sentence | now `Synthetic data only, and it was never opened to the public.`, which is wrong. Proposal: `Synthetic data only. The code is public, and so is the demo.` | **decided 6.12.2026 (AZ.4)** as proposed; built into the front page the same day |
| 4.21 | Entry 2, link | now none. Proposal: pill `Try the demo ↗` to `https://asprescribed.sunrisesoftware.app`; the repository `github.com/Sunrisesoftware-app/as-prescribed` as the second choice | **decided 6.12.2026 (AZ.4)**: the pill to the demo; built into the front page the same day |
| 4.22 | Entries 1 and 2, event lines (V7's timeline) | `Since AI 2026 · Turku` and `AMD Developer Hackathon ACT III` | **decided 6.12.2026 (BG.2)** |
| 4.23 | The five pictures' alt texts | the team: `The GridGuard team: four men wearing event lanyards, side by side in front of the organiser's backdrop`; the still: `GridGuard's control room: counts of spans with a change, explained and unexplained, a maintenance queue, and a map with one power line drawn in grey with green and red marks`; the Since AI certificate: `A dark certificate of achievement from Since AI 2026, made out to Petri Korhonen: place 3 in Elisa's challenge for Silent context, Turku, 6 to 8 November 2026`; the title frame: `The title frame of the As Prescribed demo: its name and one sentence on a dark green ground, and three cards marked supported, conflict and proposal`; the AMD certificate: `A dark blue certificate of completion for the AMD Developer Hackathon ACT III, awarded to Petri Korhonen` | **decided 6.12.2026 (BG.4)**: the team's alt names the team (my proposal, chosen), the other four as in the mockup |

Checked for 4.4 to 4.11 on 11.11.2026, from Atlas `SINCEAI-2026-HACKATHON-TAKEAWAY` v1 and the
`as-prescribed` system description, and from GitHub:

- Since AI 2026, Turku, 6 to 8 November 2026. Elisa's own top three of fifteen teams: 1. Kaiku,
  2. Knownstate, 3. Silent context. The result came on 8.11.2026. The judging criteria were
  usability, binding accuracy, time validity and overall readiness.
- `github.com/pkorrrhonen-cmd/silent-context` is public, pushed 8.11.2026; the submitted commit
  `f36d5b1` carries the tag `submission`, and the commits after it (the result, the vertical video,
  the retrospective) do not touch product code.
- As Prescribed: AMD Developer Hackathon ACT III, Health track, built 14. to 18.10.2026. Evaluation
  run 2 passed false alarms, latency and the round gate, and failed recall. Never deployed in
  public; the hosted demo was planned and not built.

Open questions for the boxes: whether the money (250 euros) is named, whether the two beaten-by
teams are named, and whether entry 2 says plainly that its recall gate failed, which the page's
own honesty rule argues for and no reader would ask for.

Checked for 4.12 to 4.22 on 6.12.2026:

- `https://www.cassini.eu/hackathons/Finland` (the address Petri gave, read on 6.12.2026). The page's
  title is `12th CASSINI Hackathon | Finland | EU Space for Peace and Resilience`; the event is
  on-site in Espoo on `27 - 29 November`, organised by Ultrahack and funded by EUSPA. Under
  `12th CASSINI Hackathon Finland Winners`: `1st place: Team Baltic Shield`, **`2nd place: Team
  GridGuard`**, `3rd place: Team Moonshot`, `Honorary Mention: Team Revisit`. GridGuard's line
  there: `GridGuard watches every kilometre of the power grid on every free satellite pass. Open
  data registers explain the known changes, so crews and paid satellite images are used only where
  a change cannot be explained.` The winners were announced on Sunday 29 November at 18:00.
- **Fingrid's challenge.** The page names Fingrid as one of the four makers of the local
  sub-challenge `Resilient Finland` and as a sponsor, and one of that sub-challenge's questions is
  about monitoring electricity transmission infrastructure from satellite imagery. It does not say
  which team won which challenge. That GridGuard was placed first among the teams on Fingrid's
  challenge, of which there were more than ten, is Petri's word of 6.12.2026. Atlas `cassini-2026`
  does not record the result either: its thread ends on 29.11.2026 at 13:44Z, before the pitches.
- The team and its parts, from Atlas `cassini-2026.KUVAUS` v1 (25.11.2026): Petri Korhonen the data
  and the engine, Janne Piiroinen the service and the interface, Timo Oiva and Sami Malmi the
  pitch, the video and the presentation. Petri on 6.12.2026: the permissions are in order, and the
  team photograph has been published by all four.
- `https://gridguard.sunrisesoftware.app` answers (302 to its own welcome tour).
- **As Prescribed is public, and the page says it is not.** The reading of 11.11.2026 above came
  from Atlas's description of the system. As Prescribed's own repository says otherwise
  (`docs/BUILD_INFO.json`, session 4, 16.10.2026): `github.com/Sunrisesoftware-app/as-prescribed`
  is public under MIT, and the demo is at `https://asprescribed.sunrisesoftware.app`. Both answer
  on 6.12.2026: GitHub's API gives `"private": false` (pushed 18.10.2026), and the demo address
  answers 200 with the title `As Prescribed`. The live page's `it was never opened to the public`
  (4.10) and the reason of 4.11 are wrong since 12.11.2026; 4.20 and 4.21 propose the correction.
- The pictures and what was taken out of each: `docs/mockups/flow-5/pictures.py`.

### A3. The HomeTeam drawer in section 03

Checked 11.11.2026 from the hometeam repository (`docs/BUILD_INFO.json`, `prod_state` verified
10.10.2026) and from the live hosts:

- In production at `app.hometeam.fi` since 29.9.2026, current build deployed 10.10.2026. Every
  production release is manual and by Petri's decision.
- **Sign-in is restricted to allowed addresses** (`ALLOWED_EMAILS`, verified 403 for any other
  address on 29.9.2026), so a visitor cannot use it. `hometeam.fi` is a landing image with
  `noindex`. On the page's scale this is `In use`, not `Live`, exactly as Somnus and Atlas are.
- What it is: the family's shared Today view (tasks, calendar, meals, shopping list; **corrected
  13.11.2026: meals and the shopping list are not built**, see section E), an economy
  each family sets for itself (HomeCoin or euro, weekly allowance, loan, rewards, savings goal) and
  an optional game layer. Adults sign in with an email code; children use nickname profiles on
  devices an adult has paired. Installable web app. Changes appear on the other devices at once.
- Data lives in the EU (D1 in the EU, the family's room in the EU jurisdiction). Private repository.

| # | Where | Proposal | State |
|---|---|---|---|
| 3.40 | Year | `2026 →` | decided 11.11.2026 |
| 3.41 | Name and status | `HomeTeam` · `in use · my own family` | decided 11.11.2026 |
| 3.42 | One-line description | `The application my family runs the week on.` | decided 11.11.2026 |
| 3.43 | Body (its sentence on signing in is `Adults sign in through an email sent to their address; ...` since 6.12.2026, item 3.55, round BF.1) | `A shared Today view for the day's tasks and the family calendar, and an economy each family sets for itself: HomeCoin or euros, a weekly allowance, a loan, rewards, a savings goal. Adults sign in with a code sent to their address; children use nickname profiles on devices an adult has paired. A change appears on the other devices at once.` | decided 11.11.2026; amended 13.11.2026 (Z.1): meals and the shopping list are not built, so they left the text |
| 3.44 | Three facts (the first is `Installable on a phone, a tablet or a computer` since 6.12.2026, item 3.56, round BF.2) | `Installable, works on every device` · `Children sign in without an address` · `The family's data stays in the EU` | decided 11.11.2026 |
| 3.45 | Link | none. The application is behind a list of allowed addresses, and `hometeam.fi` is a landing image | decided 11.11.2026 |
| 3.46 | Image | A **drawn instrument** in the §03 style (the Today view with its coins), as with ReviewGlass and Somnus. No real family data, nothing to keep up to date, and the rule allows it where the product has no public surface | decided 11.11.2026 |

---

### A4. Section 03, the wordings the fact reading of 6.12.2026 put in doubt

The carousel (PR #49) kept every text of §03, and the reading of the eight products' facts that went with
it put wordings of five cards in doubt (`docs/design/look-2026-12.md`, round BB.4). They are decided here,
product by product, Salpa Defence first. Each item replaces the copy-v3 or copy-v4 item it names.

What a product's own repository says in place of a wording is not written into this public repository.
A row says what the page claims, where it was read, and whether the product's documents still carry it.

**Salpa Defence.** Read 6.12.2026 from `origin/main` after a fetch: `salpa-defence` `b7e507a` (`README.md`,
`docs/product.md`, `docs/architecture.md`, `docs/BUILD_INFO.json`) and `salpa-demo` `5c76a5e` (`README.md`,
`docs/product.md`). The second sentence of the paragraph (`The vendor never touches the customer's classified
material.`) and the facts `Runs inside the customer's network` and `The vendor never sees inside` are still
carried by those documents and are not asked.

| # | Where | Now | Read | Proposal | State |
|---|---|---|---|---|---|
| 3.47 | Salpa Defence, one-line description (copy-v3 3.25) | `Local AI appliance for environments cloud services cannot legally reach.` | not carried by the product's documents as read | `Local AI for companies whose material cannot leave the building.` | decided 6.12.2026 (BD.1) |
| 3.48 | Salpa Defence, paragraph, first sentence (copy-v3 3.26) | `Finnish defence subcontractors first.` | not carried by the product's documents as read | `Meant for smaller companies; a defence subcontractor is the strictest case.` | decided 6.12.2026 (BD.2) |
| 3.49 | Salpa Defence, paragraph, last sentence (copy-v3 3.26), and the same sentence in the profile README's row (`docs/facts.json`) | `Sales demo in production since August 2026; product core under way.` | the demo's own record dates its production to July 2026; the second half is not carried by the product's documents as read | `Sales demo in production since July 2026. The product's final form is not decided.` | decided 6.12.2026 (BD.3) |
| 3.50 | Salpa Defence, second fact (copy-v3 3.27) | `No outbound connection` | not carried by the product's documents as read | `Nothing leaves unchecked` | decided 6.12.2026 (BD.4) |

The state tag `venture` (copy-v3 3.25) stays in every proposal: it is the scale's word for a venture that is
not a product yet.

**The other four products and the profile README's row.** Read 6.12.2026 from `origin/main` after a fetch and
from the live sites: `tilastosilta` `61f3ae9` and the page `tilastosilta.fi` serves; `virustutka` `f0d2dfd`
(`README.md`, `docs/adr/`, `docs/CHANGELOG.md`); `spectralforge` `9902ce1` (`README.md`, the application's
controls) and `spectralforge-api` `2fe2524`; `hometeam` `1e6e2bb` (`docs/BUILD_INFO.json`,
`docs/architecture.md`, `docs/adr/`). The site's own page `/hometeam/` carries neither of HomeTeam's two
wordings, so it does not change.

| # | Where | Now | Read | Proposal | State |
|---|---|---|---|---|---|
| 3.51 | TilastoSilta, the count of sources: the one-liner (copy-v3 3.11), the paragraph (3.12) and the first fact (3.13) | `Free Finnish statistics visualisation from eight-plus public sources.`; `Semantic search over eight-plus public sources, ...`; `Eight-plus sources` | the linked site offers seven sources to search on 6.12.2026; `eight-plus` is not carried by the product's documents as read | without a count: `Free visualisation of Finland's official statistics and Eurostat's EU comparisons.`; `Semantic search over the official sources, ...`; `Official sources and Eurostat` | decided 6.12.2026 (BE.1); the one-liner also in the structured data |
| 3.52 | TilastoSilta, the export formats in the paragraph (copy-v3 3.12) | `shareable SVG, CSV and PNG export` | the linked site offers PNG, CSV and Excel downloads on 6.12.2026 | `PNG, CSV and Excel export` | decided 6.12.2026 (BE.2) |
| 3.53 | Virustutka, the paragraph's sentence on the light (copy-v3 3.4) | `The light was redefined in September 2026 from a four-season backtest.` | September holds; the count of seasons is not carried by the product's documents as read | `The light was redefined in September 2026 from a backtest over three seasons.` | decided 6.12.2026 (BE.3) |
| 3.54 | SpectralForge, the count of repair stages: the paragraph and the second fact | `Four repair stages and a Surgical De-tone panel for stubborn artifacts.`; `Four-stage repair pipeline` | no document states the count; the card's own picture shows four stages switched on | keep both | decided 6.12.2026 (BE.4): kept |
| 3.55 | HomeTeam, the body's sentence on signing in (3.43) | `Adults sign in with a code sent to their address; children use nickname profiles on devices an adult has paired.` | a code is no longer the only way in for an adult | `Adults sign in through an email sent to their address; children use nickname profiles on devices an adult has paired.` | decided 6.12.2026 (BF.1) |
| 3.56 | HomeTeam, the first fact (3.44) | `Installable, works on every device` | installable holds; `every device` is not carried by the product's documents as read | `Installable on a phone, a tablet or a computer` | decided 6.12.2026 (BF.2) |
| 3.57 | Salpa Defence, the profile README's row (`docs/facts.json`, `text`) | `A local AI appliance and software layer for environments cloud services cannot legally reach. Sales demo in production since August 2026; product core under way.` | follows 3.47 and 3.49 | `Local AI for companies whose material cannot leave the building. Sales demo in production since July 2026. The product's final form is not decided.` | decided 6.12.2026 (BF.3); the README is written again from it and pushed on Petri's word after the page's pull request is merged |

## B. `/silent-context/` (PR C)

Skeleton as SEED v4.0.0 section 2.1. The items are numbered `SC.n` so they cannot be mistaken for
the rows of decision round B below.

**Checked on 12.11.2026** from the public repository `github.com/pkorrrhonen-cmd/silent-context`
(README, `docs/CHANGELOG.md`, `docs/hosting.md`, the tag list and the commit list), the removed
retrospective read from the repository's history (`docs/retrospective.md` at `da250e8`), Atlas
`SINCEAI-2026-HACKATHON-TAKEAWAY` v1, the video file itself, and HTTP requests:

- The challenge, in Elisa's words: *Capturing and Linking Human-Generated Contextual Metadata for
  Autonomous Network Operations*. What field engineers and network experts learn stays in their
  conversations and emails; capture it without extra work for those people, tie it to the right
  network entities with its source and period of validity, and let an agent use it the next time a
  similar case appears.
- What it does: capture from unchanged Teams and email exports (nobody writes anything down for the
  system); bind each piece of advice as a claim to graph entities, with its source, the wording of
  its scope and two clocks (when it holds in the world, when it was learned); evidence as dated
  events (told, success, failure, disputed, superseded); in a similar case the agent proposes the
  expert's step before hardware is replaced or a unit rebooted, shows the source, and says when it
  does not know. A policy on who acts: by default the agent proposes and a person acts; a reboot or
  a hardware replacement never goes to the agent; no write path to any device. When it does not
  know, it drafts the question for the person on call, who sends it. A ticket export and a Finnish
  Teams thread become the same kind of claim, in the speaker's own words and language.
- Measured: 160 tests, run without a model or a key from the recorded answers; the truth set of 13
  sources found 13 of 13; the held-out set of 16 synthetic sources the rule author never read, 1 of
  16 confidently wrong in the recorded run and 0, 0, 0, 1, 1 in five repeats. Not tested: extraction
  on real conversations, outcomes from real chat, the class binding on anything but synthetic data.
- Built alone with AI tools at the event, 6 to 8 November 2026; commit 1 (4.11.) is a scaffold made
  before it. The judged commit is `f36d5b1`, tag `submission`, 8.11.2026 09:25. MIT licence.
- The result: Elisa's own top three of fifteen, announced 8.11.2026, Silent context third. The
  reviewers held one bar: usability, linking precision, time validity, overall readiness.
- **The retrospective is no longer in the repository.** It was added on 8.11. evening and removed
  the same evening (`f1b893a`) as material made after the result and not part of the entry. The page
  cannot link it; section SC.12 is written in my own words instead.
- The hosted copy `silent-context.pkorrrhonen.workers.dev` answered 200 and `/health` answered
  `{"status":"ok"}` on 12.11.2026. It runs on Cloudflare Containers (Workers Paid), one shared
  instance kept awake by a cron, recorded answers, no model and no key; about ten seconds to wake.
- The video `sinceai2026/silent-context-third-place-9x16-captions.mp4`: 1080x1920, H.264 and AAC,
  77.8 s, 15.7 MB, captions burnt in, nine scenes. Scene 3 is a photo of the closing ceremony's big
  screen, which shows the three placings **with the other two teams' names and the prize sums**. The
  map of Finland is marked in the picture as "an illustration, not Elisa's network". The photos are
  marked "my photos".
- The event's own site is `sinceai.ai` (answers 200; `sinceai.fi` redirects there).

### SC.1 to SC.4, the head and the title block

| # | Where | Proposal | State |
|---|---|---|---|
| SC.1 | `<title>` and `og:title` | `Silent context, third at Since AI 2026 · Petri Korhonen` | decided 12.11.2026 |
| SC.2 | `description` and `og:description` | `My entry in Elisa's challenge at Since AI 2026: an agent that binds every piece of maintenance advice to the words it came from. Third of fifteen.` | decided 12.11.2026 |
| SC.3 | `og:image` and its alt | an image of its own, made in the media step; alt `Silent context: an agent that knows where its advice came from.` | decided 12.11.2026 |
| SC.4 | Subject mark (mono) | `Since AI 2026 · Elisa's challenge` | decided 12.11.2026 |
| SC.5 | h1 | `An agent that knows where its advice came from.` | decided 12.11.2026 |
| SC.6 | Lede | `Silent context reads what field engineers and network experts write to each other, binds every piece of advice to the words it came from and to the part of the network it is about, and lets an agent use it the next time the same fault appears. I built it alone over three days with AI tools, for Elisa's challenge at Since AI 2026 in Turku.` | decided 12.11.2026 |
| SC.7 | Status line | `Built 6 to 8 Nov 2026 · third of fifteen` | decided 12.11.2026 |

### SC.8, the lead medium

| # | Where | Proposal | State |
|---|---|---|---|
| SC.8 | Video block | `media/silent-context-916.mp4`, re-encoded to 720x1280 at 4 to 6 MB, with a poster; captions are in the picture, so no track. Mono caption: `The result in 78 seconds. Captions in the picture; the photos are mine, from Turku.` `aria-label`: `A vertical video: the event in Turku, the challenge, the result on the closing ceremony's screen, and what Silent context does, drawn on a map of Finland.` | decided 12.11.2026 |

### SC.9 to SC.12, the body

| # | Heading | Proposal | State |
|---|---|---|---|
| SC.9 | `What Elisa asked` | `Elisa runs a large part of Finland's telecom network, and more of it runs itself every year. What the field engineers and network experts learn about it stays in their conversations: a chat thread, an email, someone's head. The challenge was to capture that knowledge without giving those people any extra work, tie it to the right part of the network with its source and the time it holds, and let an agent use it the next time a similar case appears.` | decided 12.11.2026 |
| SC.10 | `What Silent context does` | `It reads the Teams and email exports as they are; nobody writes anything down for it. Each piece of advice becomes a claim in the expert's own words and language, tied to the units it is about, with the wording of its scope kept as it was said and two clocks: when it holds in the world, and when it was learned. Evidence arrives as dated events, so a claim can be confirmed, disputed or replaced, and you can ask what was known at any moment.` ¶ `When the same fault appears on another unit, the agent proposes the expert's step before anyone replaces hardware or reboots, shows where the advice came from, and says when it does not know. A policy decides who acts: by default the agent proposes and a person acts, a reboot or a hardware replacement never goes to the agent, and there is no write path to any device. When the agent does not know, it drafts the question for the person on call, who sends it.` | decided 12.11.2026 |
| SC.11 | `What I measured, and what I did not` | `160 tests run without a model or a key, from the recorded answers. On a truth set of 13 sources it found all 13. On a held-out set of 16 sources that the rule author never read, it bound one confidently wrong in the recorded run, and zero or one in each of five repeats. The network and most of the data are synthetic, as the challenge allowed, so none of this shows how it reads real conversations or binds in a real network.` | decided 12.11.2026 |
| SC.12 | `Why third, in my own reading` | `Elisa's reviewers judged usability first, then linking precision, time validity and overall readiness. The two entries ahead of mine each built something a person types into, running live with real models: one answers in a text box, the other lives in the chat thread the engineers already use. Mine was a page of scenes that tells the story but cannot take a question, and it ran on recorded answers so that anyone could run it without a key. I also drew the line too tightly: I built more of the network's automation, the agent that acts under a policy, and they built more of the tool the person on call holds. The jury judged the layer people touch every day. Next time I read the brief from several sides before I draw the line, and I build the live path first.` | decided 12.11.2026, no team names and no links |

### SC.13 and SC.14, evidence and structured data

| # | Where | Proposal | State |
|---|---|---|---|
| SC.13 | Evidence block | Two links, each the name over the address with one line under it. `The code` / `github.com/pkorrrhonen-cmd/silent-context` / `MIT; the tag submission is what was judged`. `Try the demo` / `silent-context.pkorrrhonen.workers.dev` / `Recorded answers, one instance shared by everyone, about ten seconds to wake` | decided 12.11.2026 |
| SC.14 | JSON-LD | a `WebPage` with `isPartOf` the WebSite and `about` the code; a `SoftwareSourceCode` for the repository (`codeRepository`, `license` MIT, `programmingLanguage` Python, `author` the Person), which the front page's graph also gains; a `VideoObject` for the page's own video (`name`, `description`, `thumbnailUrl` the poster, `contentUrl`, `uploadDate`, `duration` `PT1M18S`). adr.sws.019 amended 12.11.2026 to allow a sub-page's own video | decided 12.11.2026 |

**Not in this page's text:** the prize money, the other teams' names and repositories, and the
session cost figures. The video plays as it is: its scene 3 is my photo of the closing ceremony's
screen, which shows the three placings with the names and the sums (round G, G.1).

**Lands with this page:** the pill `Read the whole thing ↗` on the front page's entry 1 (item 4.7),
and the page's `<url>` in `sitemap.xml`.

## C. `/rooms/` (PR D)

Skeleton as SEED v4.1.0 section 2.1. The items are numbered `R.n`; the decision rounds for this page
are K onwards, after `/silent-context/`'s E to J.

**Checked on 13.11.2026**, in this session and not from memory:

- **The four articles**, read from the lab repository's `origin/main` (`site/content/12` to `15`) and
  each answering 200 at `sf3d.fi/blog/<slug>`:
  - `the-room-that-disagreed`, *The Room That Disagreed With Me*, 24.10.2026: the article of the
    page's video. Room R-G (`huo_52e72a47d72a441e`), 17.10.2026: the owner chose which secret scanner
    the coding workbench's security gate uses, and from its final release; the room had the scanner's
    releases page fetched, found that release did not exist yet (only a release candidate), and chose
    the same scanner on a condition (pin the release candidate and its rule file's hash together, the
    gate fails closed on anything it cannot read, move to the final release only after an acceptance
    test and a Windows measurement), at maximin `0.15` under the bar `0.6` declared in its
    pre-registration three hours before; `2 min 10 s`; the owner took the condition 41 minutes after
    the close (row 98); the gate's first commit the next day pinned the release candidate and the
    rule file's hash and fails closed (checked from the workbench repository's `origin/main`,
    commit `c392dfb`, 18.10.2026). Seats Claude and GPT, judge Jev from TypeSafe scoring arguments
    and not votes, Clef a second judge on trial and not counted.
  - `decision-rooms-in-a-minute`, 25.10.2026: the one-minute explainer, told with another room
    (R-F, 16.10.2026: plan A at `0.50` before the room, `0.03` in it, the room's condition at `0.80`;
    the maximin rule, Wald 1950).
  - `why-i-built-atlas`, 29.10.2026: Atlas as the shared record AI sessions write in and read from;
    the rooms behind its counts.
  - `blind-to-anything-taken-away`, 27.8.2026, tag `somnus`: **not about the rooms.** It is the
    Somnus audio detector that misses faults which take something away. It came into the list on
    11.11.2026 by its title; see K.3.
- **The vocabulary**, Atlas `ATLAS-HUONEET-KAR-ARV-20261031` v1 (31.10.2026, 28 sources), read in
  full: multi-agent debate, where published comparisons find debate often no better than asking one
  model several times and mixed model families doing better (Smit et al. 2024; Zhang et al. 2025);
  sycophancy and conformity as the failure; sealed first votes as Atlas's control against
  conformity; devil's advocate and dialectical inquiry better than plain consensus (Schweiger,
  Sandberg & Ragan 1986), and an assigned devil's advocate bolstering the view it attacks while a
  genuine minority did better (Nemeth, Brown & Rogers 2001); judges lenient and using a narrowed
  scale (Thakur et al. 2024; Mukherjee et al. 2026); maximin as an aggregator unlike the mean. **The
  word Delphi is not in it**, so the page does not use it (SEED section 2.3).
- **How a room is built**, from Atlas's decisions: the room with sealed first votes, pseudonymous
  seats, maximin and a separate judges' table (`adr.atlas.043`, 22.9.2026); the first measured
  confirmation room and the protocol switched on, so every recorded decision that is hard to reverse
  goes to a room, and a room that deviates sends the decision back to the owner with its reasons
  (`adr.atlas.072`, 15.10.2026); the challenger, a third seat that never votes, writes up to three
  challenges against the leading option each round, the judges read whether each bears, every seat
  answers a bearing one before its final vote, and it is the same model family as the Claude seat and
  shares its blind spots (`adr.atlas.116`, 30.10.2026; a room takes one when its queue row asks).
- **The counts**, `atlas_decision_calibration` (limit 500) read 13.11.2026 about 11.15 local: over all
  closed queue rows, rooms returned a choice on `335` decisions, confirmed `245` and deviated on
  `90` (about one in four; on 24.10.2026 it was `30` of `147`, about one in five). The first
  pre-registered check (H1, `ATLAS-HUONE-KALIBRAATIO-HYPOTEESI` v2) has read its 20 world outcomes:
  15 inside its confidence range and 5 outside, none overturned in either group, so its prediction
  did not hold and it could not separate them. The stricter H1 v4, locked 27.10.2026, counts only
  30-day outcomes recorded after the lock and had `0` of `20`; Atlas's status of 13.11. expects its
  first phase about 22.11.2026. The judges over 69 rooms with a challenger and 309 challenges: Jev
  read `272` as bearing, Clef `238`, their readings correlate at `0.28`. **These numbers are read
  again on the day the page is built**, and the page carries that day's date.
- **The videos**, ffprobe 13.11.2026. **The path in SEED section 5.2 and `BUILD_INFO.next` was
  short a folder** (both corrected 13.11.2026): the renders are `sf3d-ai-lab/media/publish/rooms/rooms-en.mp4` and
  `.../rooms/rooms-en-916.mp4`, and `media/` is ignored by the lab's git (`.gitignore` line 26), so
  they are local renders, also served at `sf3d-media.pages.dev/rooms/` (200, `video/mp4`).
  - `rooms-en.mp4`: 1920x1080, H.264 High 4.0, 30 fps, AAC 48 kHz stereo, 118.08 s (1:58),
    6 448 529 bytes.
  - `rooms-en-916.mp4`: 1080x1920, the same codecs and length, 5 855 181 bytes, the scenes laid out
    again for the vertical frame, not a crop.
  - No captions in the picture. The lab ships `site/public/video/rooms-en.vtt` (27 cues, the
    narration word for word, numbers spelled as spoken: "zero point one five").
  - Recorded 24.10.2026: room R-G replayed from its own record at four times speed, the real room in
    Atlas Connect (held in Finnish), narration in Petri's own voice generated with HeyGen from the
    script. The workbench's name **AvoQ** is on screen and in the narration; AvoQ is not on the site
    (`BUILD_INFO.next`, review-2026-11 A4); see K.4. The picture's counts (147 and 30, the first check
    at 9 of 20) are dated 24.10.2026 in the picture.
- **Not written on the page:** model version names (the families only, adr.sws.015's reason), the
  scanner's version numbers (the version guard would also catch them), token counts and costs.

### R.1 to R.7, the head and the title block

| # | Where | Proposal | State |
|---|---|---|---|
| R.1 | `<title>` and `og:title` | `Atlas decision rooms: a second opinion from AI models · Petri Korhonen` | decided 13.11.2026 (M.4) |
| R.2 | `description` and `og:description` | `Before I settle how my software is built, two AI models from two model families argue the decision blind, two judge models score the arguments, and I decide.` | decided 13.11.2026 (M.4); changed 29.12.2026 (BO.21, `profile-site.md`) |
| R.3 | `og:image` and its alt | an image of its own, the subject mark and the h1 on the dawn sky in `og-cover.jpg`'s build (as I.2), made in the media step; alt `Atlas decision rooms: before I settle how my software is built, I ask a panel of AI models for a second opinion.` | decided 13.11.2026 (N.2) |
| R.4 | Subject mark (mono) | `Atlas · decision rooms` | decided 13.11.2026 (N.1) |
| R.5 | h1 | `Before I settle how my software is built, I ask a panel of AI models for a second opinion.` | decided 13.11.2026 (L.1) |
| R.6 | Lede | `When I have to decide how a feature or a part of my software is built, and the choice would be hard to undo, I ask a decision room: a structured debate between AI models from different model families about the decision I have made, scored by judge models. Two participant models get the facts and the options, but never my choice. Each seals its first vote before it reads the other's, they argue in rounds, and two judge models score the arguments. If the room disagrees with me, the decision comes back with its reasons, and I decide again. The rooms are part of Atlas, the control plane and shared record of everything I build.` | decided 13.11.2026 (L.2); changed 29.12.2026 (BO.22, `profile-site.md`) |
| R.7 | Status line | `In use · 2026 →`, the sea dot of infrastructure, the same line as the Atlas plate in §02 | decided 13.11.2026 (K.2) |

### R.8, the lead medium

| # | Where | Proposal | State |
|---|---|---|---|
| R.8 | Video block | `media/rooms-en.mp4` (16:9) with a poster, `media/rooms-en-916.mp4` in the 9:16 frame on a phone, captions `media/rooms-en.vtt` from the lab as `<track kind="captions" srclang="en" label="English">`. Mono caption: `One room in two minutes: R-G of 17 Oct 2026, replayed from its own record at four times speed, with the real room in Atlas Connect, the phone app for partners and me. Recorded 24 Oct 2026; the narration is my voice, generated from my script.` `aria-label`: `A video: a decision about which secret scanner a security gate should use, the decision room it went to blind, two AI models voting and arguing in two rounds, the room's answer on a condition, the code that followed it, and the decisions the rooms had checked by 24 Oct 2026.` | decided 13.11.2026 (M.3, the video as it is and the caption; O.1, the `aria-label`; O.3, the lab's `.vtt` as it is); changed 29.12.2026 (BO.26, BO.27, `profile-site.md`) |

### R.9 to R.12, the body

| # | Heading | Proposal | State |
|---|---|---|---|
| R.9 | `How a room is built` | `A room is a multi-agent debate with rules against the way such debates go wrong. Language models in a panel tend to agree with each other instead of checking each other, which the field calls sycophancy and conformity, and published comparisons find that a debate often does no better than asking one model several times, with mixed model families doing better. So the two participant models come from two families, Claude and GPT, and each seals its first vote before it can read the other's; the votes are revealed together. Then come two rounds of arguments, in which a participant model can have a web page fetched and kept as evidence. Between the rounds two judge models score the arguments, not the votes: Jev, a fast judge model from TypeSafe, whose score counts, and Clef, on trial, whose readings are kept but not counted.` ¶ `The room does not average its participant models. It reads each option at the model that supports it least, and that weakest support is the option's score. The room picks the option whose score is highest. That is the maximin rule (Wald, 1950): one enthusiastic model cannot carry an option the other barely accepts, and a low score is the room saying it is unsure.` | decided 13.11.2026 (L.3); changed 29.12.2026 (BO.23, BO.24, `profile-site.md`) |
| R.10 | `The room in the video` | `On 17 Oct 2026 I decided which secret scanner the security gate of my coding workbench should use, and from which release. The room had the scanner's releases page fetched and found that the release I had chosen did not exist yet, only a release candidate. It chose the same scanner on a condition: pin the release candidate and its rule file together, and let the gate refuse anything it cannot read. Its score was only 0.15, far under the bar of 0.6 written down before the room ran, so I read it as a warning rather than as the room knowing better. I took the condition 41 minutes after the room closed, and the gate's first code, the next day, was pinned exactly as the room asked.` | decided 13.11.2026 (L.4; the workbench unnamed, K.4); changed 29.12.2026 (BO.24, `profile-site.md`) |
| R.11 | `The challenger` | `Since 30 Oct 2026 a room can take a third participant model that never votes. Each round this challenger writes up to three objections to the option in the lead, the judges read whether each one carries weight, and both of the others have to answer every one that does before their final vote. It is the devil's advocate, close to dialectical inquiry, two devices that group-decision research found better than plain consensus (Schweiger, Sandberg and Ragan, 1986). The same research carries a warning I keep in view: an assigned devil's advocate can harden the view it attacks, and a genuine minority did better (Nemeth, Brown and Rogers, 2001). My challenger also comes from the same family as one of the two and shares its blind spots, so whether it helps is measured over the rooms, not assumed.` | decided 13.11.2026 (M.1); changed 29.12.2026 (BO.25, `profile-site.md`) |
| R.12 | `What the record shows, and what it cannot` | `Every room leaves a record, and every decision it checks is counted. By 13 Nov 2026 the rooms had checked 335 of my decisions and disagreed with me on 90, about one in four. Who was right shows only when the world answers, so each outcome is recorded as it arrives. The first test I pre-registered has read its twenty outcomes: none of those decisions was overturned, so it could not tell a confident room from an unsure one. A stricter test, locked on 27 Oct 2026, counts only outcomes thirty days old, and on 13 Nov 2026 it had none. The judges need the same scrutiny: Jev found weight in 272 of 309 objections, the leniency known from work on LLM-as-a-judge, so that reading separates little. Until the outcomes come in, a room is a second opinion I can show, not one I can prove right.` (the numbers and their date read again on the build day) | decided 13.11.2026 (M.2) |

### R.13 to R.15, evidence, structured data and the front page

| # | Where | Proposal | State |
|---|---|---|---|
| R.13 | Evidence block | Two links, each the name over the address with one line under it. `The Room That Disagreed With Me` / `sf3d.fi/blog/the-room-that-disagreed` / `The room in the video, its arithmetic and its record, 24 Oct 2026`. `Decision Rooms in a Minute` / `sf3d.fi/blog/decision-rooms-in-a-minute` / `Another room in one minute, 25 Oct 2026`. Not `why-i-built-atlas` (Atlas gets a page of its own later) and not `blind-to-anything-taken-away` (Somnus, not the rooms). Atlas itself is not linked: it is access-protected | decided 13.11.2026 (K.3, the two articles; N.3, the lines) |
| R.14 | JSON-LD | a `WebPage` with `isPartOf` the WebSite and `author` the Person with its name, title and address; a `VideoObject` for the page's own video (`name` `The Room That Disagreed With Me`, the title it was published under on sf3d.fi; `description` the decided `aria-label`; `thumbnailUrl` the poster; `contentUrl`; `uploadDate` the day the file comes to this site, as J.4; `duration` `PT1M58S`). No `SoftwareApplication`: Atlas has none on the front page (round C.3) | decided 13.11.2026 (O.2); changed 29.12.2026 (BO.15, `profile-site.md`) |
| R.15 | The front page's link to this page | the plates' dark button `How the decision rooms work →` (the arrow in its `arr` span, as `Lab notes · sf3d.fi →` on Somnus) on the Atlas plate in §02, before the quiet `Access-protected · shown to partners`, which stays; the plate's own text does not change. check-site fails a sub-page the front page does not link | decided 13.11.2026 (N.4) |

## D. `/reviewglass/` (PR E)

Skeleton as SEED v4.1.0 section 2.1. The items are numbered `RG.n` (not `G.n`, which would read as
round G of `/silent-context/`). The rounds for this page are S onwards; R is skipped, because `R.n`
are the items of `/rooms/`.

**Checked on 13.11.2026**, in this session and not from memory, from the repository's `origin/main`
(`README.md`, `docs/BUILD_INFO.json` session 10 of 12.11.2026, `docs/CHANGELOG.md`, `docs/NAME-CLEARANCE.md`,
the ADR files), the GitHub API and Atlas `reviewglass.STATUS` v38 (12.11.2026):

- **What it is**, in the README's words: a Windows 11 desktop companion for Claude Code sessions. The
  glass is an always-on-top magnifier, 150 to 400 %, pixels only and no OCR (adr.rg.006), with Follow
  (a halo marks the cursor), click-lock to a Code pane (read from the app's UI Automation tree; the
  arrow keys step to the next pane), Lock here (the glass keeps its place across restarts), Lens (the
  glass rides on the cursor) and Still (the picture stops). The dock is a small always-on-top strip
  with the quota gauge and the glass's switches; its drawer holds Sessions (every running session,
  Desktop tab or terminal), Quota (the account-wide 5-hour and 7-day quota with the burn rate and a
  Windows notification before a set threshold; account quota and per-session share are never blended,
  adr.rg.007) and Diff (the agent's edits as a live `git diff` per file, grouped by session, the whole
  file around a hunk, the latest edit's lines highlighted). The diff window shows the locked pane's
  session's diff beside the glass (glued to a side of it since adr.rg.034, 11.11.2026). Explain, off by
  default, explains one selected diff hunk with a local model or a remote API and the user's own key.
- **The privacy posture**, from the README: screen pixels are read, scaled and shown, never kept or
  sent; session data comes only from files Claude Code already writes on the machine, opened
  read-only; the hook records which file an edit touched, never its content; only session state is
  read from a transcript, never the conversation; it never writes into a session, a repository or a
  transcript; no network listener, no localhost port, no IPC socket; no analytics and no accounts.
  **The front page's fact `Nothing leaves the machine` is true only while Explain's remote backend is
  off**: that backend is the one path out, triggered per hunk, with the exact payload shown before
  the first send and only the hunk and its immediate context sent.
- **Where it stands:** pre-alpha, in daily use by its author, no installer or release, no tags on
  GitHub. Phases built: the magnifier, the session panel, threshold alerts, the live diff with a
  whole-file view, the glass locked to a pane, Explain; started: the glass in other applications
  (P9, read for structure only, adr.rg.032). 36 decisions (adr.rg.001 to 036), 172 tests (CHANGELOG,
  12.11.2026). The latest three decisions (adr.rg.034 to 036, 11. and 12.11.2026) are "not yet seen by
  the owner".
- **GitHub:** `Sunrisesoftware-app/reviewglass` public, Apache-2.0, language Rust, created 11.9.2026,
  last pushed 2026-11-12T14:05Z, no releases and no tags. When it went public is recorded twice and
  differently: the repository's own README and CHANGELOG say 17.9.2026 (the owner's decision in the
  Atlas thread that day), this site's LESSONS of 19.9.2026 says the evening of 18.9.2026. The page
  needs no date for it.
- **Two open questions that bear on the page** (the repository's `BUILD_INFO.next`):
  - **The name** (adr.rg.008, still *proposed*; `docs/NAME-CLEARANCE.md` of 4.10.2026): trademark
    registers clear, but two unrelated e-commerce review services trade as ReviewGlass and hold the
    `.com` and the `.app`. Keep it, rename before the public release, or a professional search
    first is the owner's call. The release (installer, bundle id) waits for it; the source does not.
  - **AvoQ** (the owner, 11.11.2026): ReviewGlass may merge partly into AvoQ, which has already taken
    its Diff view as its own copy; the boundary is to be decided before more is built.
- **The README's independence line:** "ReviewGlass is an independent project. It is not made,
  endorsed or supported by Anthropic." It names Claude Code because it reads only the files Claude
  Code writes.
- **What the front page says today** (copy-v3 3.22 to 3.24b): row `2026 → · ReviewGlass · pre-alpha ·
  daily use · Windows desktop companion for AI-assisted coding sessions.`; body `A magnifier over any
  part of the screen, a panel of every running coding session with its quota and burn rate, and the
  agent's edits as a live diff. Built for my own daily use. Open source, Apache-2.0.`; facts `Magnifier
  · sessions · live diff` / `Nothing leaves the machine` / `Open source, Apache-2.0`; the repository
  link. Its image is a drawn instrument (apps-v3 B.5: a real capture would need every line blurred).

### RG.1 to RG.7, the head and the title block

| # | Where | Proposal | State |
|---|---|---|---|
| RG.1 | `<title>` and `og:title` | `ReviewGlass: a reading glass for AI coding sessions · Petri Korhonen` | decided 13.11.2026 (U.3) |
| RG.2 | `description` and `og:description` | `A Windows companion I built for my own Claude Code sessions: a glass that magnifies the pane I read, every session and the quota in one place, and the agent's edits as a live diff. Open source.` | decided 13.11.2026 (U.3) |
| RG.3 | `og:image` and its alt | an image of its own in I.2's build (the subject mark and the h1 on the dawn sky), made in the media step; alt `ReviewGlass: a glass for reading what the AI agent writes, while it is writing.` | decided 13.11.2026 (V.2) |
| RG.4 | Subject mark (mono) | `ReviewGlass · open source` | decided 13.11.2026 (U.4) |
| RG.5 | h1 | `A glass for reading what the AI agent writes, while it is writing.` | decided 13.11.2026 (T.1) |
| RG.6 | Lede | `When an AI agent writes code for me in Claude Code, its output runs in a narrow pane in small text that keeps moving, often in several sessions side by side. ReviewGlass sits on top of them on Windows: a glass that magnifies the pane I am reading, a small dock with every running session and how much of the account's quota is left, and each change the agent makes as a live diff. I built it for my own daily use, and the code is open.` | decided 13.11.2026 (T.2) |
| RG.7 | Status line | `Pre-alpha · daily use · 2026 →`, the sea dot, as the drawer | decided 13.11.2026 (U.1) |

### RG.8, the lead medium

| # | Where | Proposal | State |
|---|---|---|---|
| RG.8 | The lead medium | (S.3: the drawing) the §03 drawn instrument (apps-v3 B.5: blurred text columns, the reading frame, the glass) enlarged in a 16:9 frame, until a capture exists. Mono caption: `A drawing, not a capture: a real picture of the glass would show my code and my conversation.` `aria-label`: `A drawing of ReviewGlass: two columns of blurred text, a reading frame over the left one, and the glass moving along it at 220 percent.` | decided 13.11.2026 (S.3, the drawing; V.1, its caption and label); **the medium superseded 14.11.2026** (round AE, adr.sws.021): ReviewGlass's own windows over a staged screen. Decided again 14.11.2026 in round AF: caption `ReviewGlass's own windows over a staged session, not a capture: the glass hides itself from every capture, so that it never magnifies itself.`; the image's `alt` `ReviewGlass over two coding sessions: at the top the glass shows the newest edit at 200 percent, the diff window on its left marks the edit's nine new lines in yellow, an orange ring marks the pointer, and the dock in the corner shows the quota at 38 percent.` (AF.1, AF.2) |

### RG.9 to RG.11, the body

| # | Heading | Proposal | State |
|---|---|---|---|
| RG.9 | `What it does` | `The glass is a magnifier that stays on top of everything, at 150 to 400 percent. It shows pixels and reads no text. It can follow the pointer, ride on it as a lens, or lock to one coding pane with a single click, and a button keeps it where I put it; a still keeps an instruction on screen while I work elsewhere.` ¶ `The dock is a small strip with the quota gauge and the glass's switches. Its drawer holds every running session in one table, the account's quota with its burn rate and a warning before a limit I set, and the agent's edits as a live diff, grouped by session, with the latest edit's lines marked. The locked pane's diff can also sit in its own window, glued to the side of the glass.` | decided 13.11.2026 (T.3) |
| RG.10 | `What it keeps, and what it does not` | `The pixels on the screen are read, scaled and shown, never kept or sent. Everything else comes from files the coding tool already writes on this machine, opened read-only: which file an edit touched, never the edit itself, and the state of a session, never the conversation. ReviewGlass never writes into a session or a repository, opens no network port and has no analytics or accounts. The one way out is an explanation of a single change, off by default: with a model on the same machine nothing leaves it, and with a remote one only the change I picked is sent, and the first time I see exactly what will go.` | decided 13.11.2026 (T.4) |
| RG.11 | `Where it stands` | `Pre-alpha: I use it every day. Its first release, a Windows installer that is not code-signed, came out on 27 Dec 2026. The code is open under the Apache-2.0 licence, with every design decision and a changelog of what was measured. It works with Claude Code only, and it is my own project: Anthropic does not make, endorse or support it.` | decided 13.11.2026 (U.2); changed 29.12.2026 (BO.16, `profile-site.md`) |

### RG.12 to RG.14, evidence, structured data and the front page

| # | Where | Proposal | State |
|---|---|---|---|
| RG.12 | Evidence block | One link, the name over the address with one line under it: `The code` / `github.com/Sunrisesoftware-app/reviewglass` / `Apache-2.0; the README says what it reads and what it never keeps` | decided 13.11.2026 (V.3) |
| RG.13 | JSON-LD | a `WebPage` with `isPartOf` the WebSite and `about` the code; a `SoftwareSourceCode` `#reviewglass` (`name` ReviewGlass, `description` the h1, `codeRepository`, `license` `https://www.apache.org/licenses/LICENSE-2.0`, `programmingLanguage` Rust and Svelte, `author` the Person), which the front page's graph also gains, as with Silent context | decided 13.11.2026 (W.1) |
| RG.14 | The front page's link to this page | in the ReviewGlass drawer, before the repository link, a link `How the glass works →` to `/reviewglass/`, in the words of the Atlas plate's button; the drawer's text does not change | decided 13.11.2026 (V.4) |
| RG.15 | The front page's drawer fact (copy-v3 3.24) | `Nothing leaves the machine` becomes `Screen pixels never leave the machine`, which holds without an exception; lands with this page | decided 13.11.2026 (S.4) |

## E. `/hometeam/` (PR F)

Skeleton as SEED v4.1.0 section 2.1, the frame of `/reviewglass/`. The items are numbered `HT.n` (not `H.n`,
which would read as round H of `/silent-context/`). The rounds for this page are Y onwards, then
AA, AB and so on.

**Checked on 13.11.2026**, in this session and not from memory, from the hometeam repository's
`origin/main` `1c98b23` (last changed 10.10.2026): `docs/BUILD_INFO.json` (`prod_state`, verified
10.10.2026), `docs/product.md`, `docs/v1-reference.md`, `docs/BACKLOG.md`, `docs/architecture.md`,
`mockups/README.md`, and the code (`apps/web/src/routes.tsx`, `moduleOptions.ts`, `i18n.ts`,
`apps/api/src/family/index.ts`); the hosts `app.hometeam.fi` and `hometeam.fi` answer 200.

- **In production** at `app.hometeam.fi` since 29.9.2026, the current build deployed 10.10.2026 by
  Petri's decision. Only allowed addresses can sign in (`ALLOWED_EMAILS`). Private repository.
- **Built and in production:** sign-in with an email code, the family's guided set-up, a second
  adult by invitation or QR code, a child's phone paired by QR code (nickname, avatar, colour, no
  PIN); tasks with a weekly rhythm and flexible turns, a child's own task, the child's Today as large
  cards (a tap and a confirmation, two taps); Wallet with HomeCoins that carry a euro value or plain
  euros (chosen at set-up), withdrawal to euros, a loan paid back from half of the earnings, rewards,
  a weekly allowance, a savings goal, extra work; the adult's "waiting for you"; changes on the other
  devices at once; Web Push notifications; 13 themes and two shells (Kliini and Comic); the calendar
  with week numbers, repeats, reminders and a child's entry waiting for an adult's approval
  (6.10.2026); the electricity price card (6.10.2026); the amusement park with the wheel, once a day
  (6.10.2026); the weekly scoreboard with the adults' work (8.10.2026); the treasure island
  (8.10.2026); the bridge: a parent's message to the children from ready-made blocks, mood and the
  family's mood map (8.10.2026).
- **Not built:** meals and the shopping list. `/ruoka` is a "coming soon" placeholder in the router,
  the shopping list has a module switch but no page, and both are in the backlog under "later"
  (KOORD-2, KOORD-3). **The front page's drawer (3.43, live since 12.11.2026) named both**: the A3
  check of 11.11. read the product description, which is the plan, and not what is built.
  Corrected the same day in its own pull request (Z.1; LESSONS 13.11.2026).
- **Why it exists** (`product.md`, `v1-reference.md`): an earlier version, V1, ran the family's
  tasks, wallet and calendar until 24.9.2026, when it was taken down because it was open without
  sign-in. What V1 taught: the children lost interest in collecting coins after about two months, so
  V2 rests on what keeps its value (real money, a shared goal, content that changes, being useful
  beyond points); small lists and icons and a muddled structure made V1 heavy to use, so V2 caps a
  routine entry at two taps and every interface change starts as a mockup. The first nine mockups
  went to the family as clickable prototypes on their own phones (27.9.2026), and every member
  answered, the children included; later mockups were decided by Petri.
- **Data:** the directory database and each family's room are in the EU jurisdiction.

### HT.1 to HT.7, the head and the title block

| # | Where | Proposal | State |
|---|---|---|---|
| HT.1 | `<title>` and `og:title` | `HomeTeam: the application my family runs the week on · Petri Korhonen` | decided 13.11.2026 (AB.1) |
| HT.2 | `description` and `og:description` | `A family application I built for my own family: the day's tasks and the calendar in one Today view, and children's money that works like money, with a weekly allowance, a loan and a savings goal. In use since September 2026.` | decided 13.11.2026 (AB.2) |
| HT.3 | `og:image` and its alt | an image of its own in the build of the other pages (the subject mark and the h1 on the dawn sky); alt the h1 | decided 13.11.2026 (AC.1) |
| HT.4 | Subject mark (mono) | `HomeTeam · my own family` | decided 13.11.2026 (AB.3) |
| HT.5 | h1 | `The application my family runs the week on. My children voted on how it looks.` | decided 13.11.2026 (Z.2) |
| HT.6 | Lede | `HomeTeam keeps my family's week in one place. The children see what needs doing today and what it earns them, the adults see the whole week, and the children's money works like money: a weekly allowance, a loan to pay back, a goal to save for. I built it for my own family, and the family tried the first designs on their own phones and voted on them.` | decided 13.11.2026 (Z.3) |
| HT.7 | Status line | `In use · my own family · 2026 →`, as the drawer | decided 11.11.2026 (B.1) |

### HT.8, the lead medium

| # | Where | Proposal | State |
|---|---|---|---|
| HT.8 | The lead medium | (Y.1) the child's Today and the adult's Today side by side, cut from mockup 011 (Comic). Mono caption: `Design mockups, not captures: a child's Today and a parent's, in Finnish as the application is. A capture would show my family's own week.` Alt, child: `A phone screen in a comic style: a greeting, a progress bar and six task cards on coloured notes, each with its coin value.` Alt, adult: `A phone screen in the same style: the children's progress as three cards and the day's tasks with their check marks.` | decided 13.11.2026 (Z.4) |

### HT.9 to HT.12, the body

| # | Heading | Proposal | State |
|---|---|---|---|
| HT.9 | `What it does` | `Today is the first screen. A child sees the day's tasks as large cards: a tap and a confirmation mark one done, and its coins go straight to the child's wallet. A parent sees how far each child has got and what is waiting for an adult. The calendar holds the family's week with week numbers, and an entry a child adds waits for a parent's approval.` ¶ `Each family sets its own economy: coins with a euro value or plain euros, a weekly allowance, a loan paid back from earnings, rewards to save for and a savings goal. On top sits a game layer the family can switch on: a weekly scoreboard where the adults' housework counts too, a treasure island that rises from the sand as tasks get done, and a wheel to spin once a day.` | decided 13.11.2026 (AA.1) |
| HT.10 | `Why it exists` | `HomeTeam replaced an earlier version my family used. Two lessons from it shaped this one. The children lost interest in collecting points after about two months, so this version rests on things that keep their value: real money, a shared goal and content that changes. And small lists and icons made the old one heavy to use, so here a routine task takes two taps, and every screen starts as a mockup.` ¶ `The first designs went to the family as clickable prototypes on their own phones, and everyone voted, the children included.` | decided 13.11.2026 (AA.2) |
| HT.11 | `Where it stands` | `In use by my family since 29 September 2026. Only the addresses I have allowed can sign in, so there is no public way in, and the code is in a private repository. The family's data is kept in the EU. The application is in Finnish.` | decided 13.11.2026 (AA.3) |
| HT.12 | The row of three (Y.1), a mono caption under each | Wallet (005): `Wallet: the balance in coins and euros, a savings goal, every coin in and out.` Scoreboard (019): `The week's scoreboard: the whole family on one podium, the adults included.` Treasure island (020): `The treasure island: a chest rises from the sand as the tasks get done.` Alts describe each screen | decided 13.11.2026 (AA.4) |

### HT.13 to HT.16, evidence, structured data, credits and the front page

| # | Where | Proposal | State |
|---|---|---|---|
| HT.13 | Evidence block | No link. One line in the block's place: `No public link: the application admits only my family's addresses, and its code is private.` | decided 13.11.2026 (AB.4) |
| HT.14 | JSON-LD | a `WebPage` with `isPartOf` the WebSite, and nothing else: HomeTeam gets no `SoftwareApplication` (C.3), as no reader can open it | decided 13.11.2026 (AC.2) |
| HT.15 | The front page | the drawer gains a link `How my family uses it →` to `/hometeam/`, in the words of `How the glass works →`; its drawing becomes screen 1 (Y.4) with the caption `hometeam · a child's today, a design mockup`; the image's alt as the page's lead (HT.8, the child's screen); its body (3.43) already corrected on 13.11.2026 in its own pull request (Z.1) | decided 13.11.2026 (AC.3) |
| HT.16 | Credits | one mono line under the row of three: `Typefaces in the mockups: Bangers, Gochi Hand, Patrick Hand (SIL Open Font License). 3D images: Microsoft Fluent Emoji (MIT).` The name `Microsoft Fluent Emoji` links to `github.com/microsoft/fluentui-emoji` (MIT, read 13.11.2026) | decided 13.11.2026 (AC.4) |

---

## F. The profile README, checked against the page on 11.11.2026

The session routine requires this and it has not been done since 19.9.2026. The README
(`github.com/pkorrrhonen-cmd`, last pushed 24.9.2026) differs from the page in six places. None of
them is a page change; they are listed here so the next README session has them.

| # | Difference | Which side is wrong |
|---|---|---|
| F1 | The README names the employer and two of its applications in `Day work`. The page's CI forbids the name across the whole file (adr.sws.006) | the README, and the decision is Petri's. Open since 19.9.2026 |
| F2 | The README's product table has no HomeTeam row, although HomeTeam is in its family map | the README, once the drawer lands |
| F3 | The README says `Also live: VitalTrack`. Atlas has VitalTrack founded 22.10.2026 with its architecture plan in progress, and `health.sunrisesoftware.app` answers 200 | unclear: the host answers, the Atlas record describes planning. To be settled before either surface repeats the word |
| F4 | The README carries Quaesitor; the page dropped it on 18.9.2026 by decision | neither: a decided divergence, worth a line in the next README session so it is not read as drift |
| F5 | The README's family map says 21 systems, measured 24.9.2026. Atlas listed 25 on 11.11.2026 | the README: regenerate with `pnpm portfolio` |
| F6 | Neither surface mentions Since AI 2026 or the AMD hackathon | both, until PR B lands and the README is regenerated |

Re-checked on 13.11.2026 for PR C: the README is unchanged since 24.9.2026 (last push) and still names neither
Silent context nor Since AI 2026, while the page has had section 04 since 12.11. and now has `/silent-context/`.
F6 is therefore the README's side alone. No page change; it waits for the next README session.

---

## Decisions

Recorded here as they are taken, one row per answer.

### Round A, section 04 (11.11.2026)

| # | Question | Decision |
|---|---|---|
| A.1 | The section's heading (4.2) | **`What I have been building, with dates.`** as proposed. The mark stays `§04 Recent` |
| A.2 | Entry 1, Since AI (4.6) | **As proposed, three sentences.** The placing is in the heading and the text does not repeat it; the measured numbers stay on `/silent-context/` |
| A.3 | Entry 2, As Prescribed (4.10) | **As proposed, and the failed recall gate is not named on the front page.** The entry says what the work does; the evaluation's detail belongs to a page of its own if one is ever made |
| A.4 | The prize money and the winning teams | **Neither is named.** The placing is enough on the front page; both are in the retrospective in the `silent-context` repository |

Items 4.1 to 4.11 move from `draft` to `decided`, except 4.7 (the link to `/silent-context/`),
which stands as written and lands with that page.

### Round B, the HomeTeam drawer (11.11.2026)

| # | Question | Decision |
|---|---|---|
| B.1 | The status tag (3.41) | **`in use · my own family`**. The scale's word plus who uses it, which also says why there is no link |
| B.2 | The description and the body (3.42, 3.43) | **As proposed**, three sentences, the economy included |
| B.3 | The image (3.46) | **A drawn instrument**, the Today view with its coins, in the style of ReviewGlass and Somnus. A real capture would carry the family's own data, and a staged one would need keeping up |
| B.4 | The link (3.45) | **None.** `app.hometeam.fi` answers 403 to any address not on the list and `hometeam.fi` is a landing image, so the reader is not sent to a door they cannot open. The same answer as Salpa Defence |

### Round C, the frame and the structured data (11.11.2026)

| # | Question | Decision |
|---|---|---|
| C.1 | The nav's new item (0.11) | **`Recent`**, the same word as the section mark |
| C.2 | `og:image:alt` (0.14) | **The headline itself**: `Sunrise Software: Understand the human first. Then build the better product for them.` It is what the image says |
| C.3 | Which products get a `SoftwareApplication` entity (adr.sws.019) | **The six anyone can open**: MasterForge, Luviamo, Virustutka, Ultra Gravel, TilastoSilta, SF3D AI Lab. The entity promises an application, and the promise holds only for these. SpectralForge (closed beta), ReviewGlass (a repository), Somnus, Atlas, Salpa Defence and HomeTeam get none |
| C.4 | Where HomeTeam's drawer sits (3.40 to 3.46) | **After ReviewGlass**, so §03 keeps running from the open services to the ones built for my own use, and the two drawers without a link sit beside Salpa Defence |

**Section 04 and the HomeTeam drawer are now fully decided and ready to build as PR B**, together
with items 0.11 to 0.14 and the structured data of adr.sws.019. Nothing in section B to E of this
file has been asked yet.

### Round D, while building PR B (12.11.2026)

| # | Question | Decision |
|---|---|---|
| D.1 | SF3D AI Lab in the structured data | **`WebSite`, not `SoftwareApplication`.** Round C.3 had it as an application on my recommendation, but sf3d.fi is a research lab site and the page itself calls it one; an application entity would claim something the page does not, which adr.sws.019 forbids. Five applications remain: MasterForge, Luviamo, Virustutka, Ultra Gravel, TilastoSilta |
| D.2 | Three additions not on the list | **All three accepted:** `twitter:image:alt` with the same text as `og:image:alt`; `Organization.logo` pointing at `/icon-512.png`; `publisher` on each application pointing at the Organization, beside `author` pointing at the Person |

### How PR B was built (12.11.2026)

- Section marks keep the page's house style with a middle dot: `§04 · Recent`, and Approach and
  Correspondence renumbered to `§05 · Approach` and `§06 · Correspondence`.
- Entry 1 has no pill yet. Item 4.7 links `/silent-context/`, which does not exist until its own
  pull request, and a link to it now would answer 404. The pill lands with the page.
- Neither entry shows a poster. SEED v4.0.0 section 3.6 gives an entry with a video a poster frame,
  but the video plays on the entry's own page, which is not built yet.
- The HomeTeam instrument (item 3.46) draws a Today card with five generic tasks (no names) ticking
  off one by one, each sending a coin to a wallet with a HomeCoin count and a savings-goal bar.
  Labels in English, as the page is; the application itself is in Finnish. Its canvas carries an
  `aria-label` that describes the drawing.

### Round E, `/silent-context/`: the frame (12.11.2026)

| # | Question | Decision |
|---|---|---|
| E.1 | The h1 (SC.5) | **`An agent that knows where its advice came from.`**, what it does rather than its name or its placing. The name is in the lede and the placing in the status line |
| E.2 | The status line (SC.7) | **`Built 6 to 8 Nov 2026 · third of fifteen`**, as the skeleton had it: a result, so no word from the product scale |
| E.3 | The section on why third (SC.12) | **My own reading, no team names and no links**, as proposed. The retrospective left the repository on 8.11., so the page says it in its own words instead of pointing at it |
| E.4 | The hosted demo | **Linked**, as `Try the demo` with its limits said. The link binds the site: when the demo is switched off, the link goes in the same pull request |

### Round F, `/silent-context/`: the body (12.11.2026)

| # | Question | Decision |
|---|---|---|
| F.1 | The lede (SC.6) | **As proposed**, the name, three verbs, and who built it where and how |
| F.2 | What Elisa asked (SC.9) | **As proposed**, three sentences with Elisa's network in the first |
| F.3 | What Silent context does (SC.10) | **As proposed, two paragraphs**: what it reads and how a claim is bound; what the agent does and who acts |
| F.4 | What I measured (SC.11) | **As proposed**, the repeats included |

Round A's row A.4, and section B's evidence line as written on 11.11., said the retrospective is in
the `silent-context` repository. Both were copied from the Atlas takeaway ("the permanent version is
in the repository") and were already untrue: the file left the repository on 8.11. (`f1b893a`), eleven
minutes after the takeaway was written. The decision in A.4 stands; only its pointer was wrong
(LESSONS 12.11.2026).

### Round G, `/silent-context/`: the video and the head (12.11.2026)

| # | Question | Decision |
|---|---|---|
| G.1 | The closing ceremony's screen in the video's scene 3, with the other teams' names and the sums | **The video plays as it is.** It is my own video, published on my own channels, and the screen is the event's own. The page's text still names neither the teams nor the money |
| G.2 | The video's caption (SC.8) | **As proposed, in sentences**: `The result in 78 seconds. Captions in the picture; the photos are mine, from Turku.` |
| G.3 | `<title>` and `description` (SC.1, SC.2) | **As proposed, the result in the title**, so a search for the name or the event meets it |
| G.4 | The subject mark (SC.4) | **`Since AI 2026 · Elisa's challenge`**, as on the video's end card |

### Round H, `/silent-context/`: the share image, the evidence and the structured data (12.11.2026)

| # | Question | Decision |
|---|---|---|
| H.1 | The share image (SC.3) | **The subject mark and the h1 on the dawn sky**, in the style of the front page's image; alt `Silent context: an agent that knows where its advice came from.`, which is what the image says |
| H.2 | The evidence block (SC.13) | **The code and the demo**, each its name over its address with one line under it. The event's own site is not linked |
| H.3 | The structured data (SC.14) | **The page, the code and the video**: `WebPage`, `SoftwareSourceCode` (also on the front page) and `VideoObject`. adr.sws.019 amended so that a sub-page may describe its own video |

**`/silent-context/` is now fully decided** (SC.1 to SC.14), and ready to build as PR C once its
media exist: the video re-encoded to 720x1280 at 4 to 6 MB with a poster, and the share image.

### Round I, `/silent-context/`: the media and the video's place (13.11.2026)

Shown with `docs/mockups/silent-context/round-I-media.jpg` (the three poster frames and the share
image draft side by side).

| # | Question | Decision |
|---|---|---|
| I.1 | The video's poster (SC.8) | **B, the opening frame at 1.5 s**: my photo of the hall in Turku under the video's own title `What I built at Since AI`. It reads as a video and invites the press. Its burnt-in caption is mid-sentence, as the video's captions always are. Not A (the end card repeats the title block and looks empty in a 420 px frame), not C (small text) |
| I.2 | The share image (SC.3) | **As drafted**: the wordmark, the subject mark in its own mono, the h1 with its second clause `where its advice came from.` in `--sun-deep`, and the address `sunrisesoftware.app/silent-context/` at the foot, on the dawn sky, exactly the build of `og-cover.jpg`. Rendered with the site's own fonts (Familjen Grotesk, JetBrains Mono); the front page's image was made with Bahnschrift as a stand-in on 18.9.2026. Source `docs/mockups/og-silent-context.html` |
| I.3 | The video block's layout | **9:16 at every width**: the vertical frame at most 420 px wide, centred in the 820 px column under the title block, the mono caption under it. A 16:9 frame would shrink a vertical video to a strip between black bars. SEED v4.0.0 section 3.6 already gives a phone this frame; on this page the desktop gets it too, because there is no 16:9 cut |
| I.4 | The front page's entry 1 | **The pill only**, as item 4.7 decided. SEED section 3.6 is narrowed: an entry shows a 16:9 poster only when its video is 16:9; a vertical video gets no thumbnail on the front page, and section 04 stays a column of text rows |

### Round J, `/silent-context/`: the page as built (13.11.2026)

Shown with `docs/mockups/silent-context/round-J-page.jpg` (the built page at 1440 px and at 375 px)
and on the local server. Four choices made while building, none of them in SC.1 to SC.14:

| # | Question | Decision |
|---|---|---|
| J.1 | The shore of a sub-page | **As built**: the water, the pill `← Back to the front page` and the footer line, nothing else. The page ends in its evidence and the way back; the contact is one click away on the front page's shore, and the same text is not written twice |
| J.2 | The layout | **As built**: the 820 px column on the left edge of `.wrap`, on the line of the wordmark and the front page's headings, the video centred in the column. Under 420 px the nav shows only the sun mark, because the wordmark and `← Back to the front page` do not fit on one row; the mark still goes home and rises as the page scrolls |
| J.3 | The status line's dot | **The sun** (`--sun` with a `--sun-soft` ring). The line is a result, not a word from the product scale (E.2), so it does not wear the green dot of a live product |
| J.4 | The video's structured data | **As built**: `name` `What I built at Since AI`, the video's own title card; `description` the decided `aria-label`; `uploadDate` `2026-11-13`, the day the file comes to this site (to be moved if the merge moves) |

### How PR C was built (13.11.2026)

- The media: `media/silent-context-916.mp4` re-encoded from
  `sinceai2026/silent-context-third-place-9x16-captions.mp4` with ffmpeg (720x1280, H.264 High 3.1,
  CRF 25, BT.709, AAC 128 kb/s, faststart): 5.55 MB for 77.8 s. Small mono labels in the picture
  checked readable at this size. The poster `media/silent-context-916-poster.jpg` is the source frame at
  1.5 s scaled to 720x1280 (I.1). The share image `images/og-silent-context.jpg` is
  `docs/mockups/og-silent-context.html` rendered by `docs/mockups/shoot.py` at 1200x630 (I.2).
- The page `silent-context/index.html` copies the front page's frame (palette, sky, nav, reveals,
  the reading light, the shore) and only what it uses. Paths to images and media start from the root
  (`/media/...`), so the page needs a server to preview; `file://` does not show its media.
- Every text on the page is SC.1 to SC.14 verbatim. The evidence addresses carry no `↗`, because SC.13
  has none.
- The front page gains the pill on entry 1 (item 4.7, a static pill in the §02 pill's look) and the
  `SoftwareSourceCode` entity, the same `@id` as on the sub-page. Its footer and the sitemap move to
  13.11.2026, and the sitemap names the new page.
- `scripts/check-site.mjs` now checks every page the sitemap names (local files from the page's own
  directory or from the root, the head, a canonical to the page's own address, JSON-LD that parses,
  em dashes, version numbers, forbidden strings, the footer date against the page's own `lastmod`),
  fails when a sub-page on disk is missing from the sitemap or not linked from the front page, and
  wants a sub-page's back button. Tried against a broken copy: it caught all five planted faults.
  `--links` asks with GET when a host refuses HEAD (the demo answers 405 to HEAD, 200 to GET).

### Round K, `/rooms/`: the frame (13.11.2026)

| # | Question | Decision |
|---|---|---|
| K.1 | The h1 (R.5) | **Edit.** Not `Before AI builds something hard to undo, ...`: the page must not read as if the building were done by AI, even where AI writes the code, because the work is done to a structure. The text has to be very easy to grasp. Petri's direction, in his words: before I decide how a feature or a part of the software is to be built, I ask for second opinions from my judging panel, where two agents from different families and two judging models give their opinion. Three versions in round L |
| K.2 | The status line (R.7) | **`In use · 2026 →`**, as the skeleton and the Atlas plate on the front page |
| K.3 | The evidence (R.13) | **The two room articles only**: `the-room-that-disagreed` and `decision-rooms-in-a-minute`. `blind-to-anything-taken-away` is the Somnus audio detector and came into the list on 11.11.2026 by its title; SEED section 2.2 corrected the same day (LESSONS 13.11.2026). `why-i-built-atlas` stays off this page because **Atlas needs a sub-page of its own, and so does Somnus**: on the front page both are listed as products, but their drawn instruments and their stories do not make anyone understand them. Their texts and the products themselves are assessed as a separate piece of work when its time comes (`BUILD_INFO.next`) |
| K.4 | The workbench's name (R.10) | **Not named in the page's text**: `my coding workbench`. The video plays as it is, with AvoQ on screen and in the narration, as with G.1; the name comes to the site only when AvoQ's place on it is decided |

### Round L, `/rooms/`: the h1, the lede and the first two sections (13.11.2026)

| # | Question | Decision |
|---|---|---|
| L.1 | The h1 (R.5), three versions in K.1's direction | **`Before I settle how my software is built, I ask a panel of AI models for a second opinion.`** "Settle" rather than "decide", because the room checks a choice I have already made, blind, and I decide again when it disagrees. Not "every hard decision ..." and not the whole panel in the h1 |
| L.2 | The lede (R.6) | **The panel first**, as proposed: when I ask, who sits on the panel, what they do, what happens when they disagree, and last why the page speaks of rooms |
| L.3 | How a room is built (R.9) | **Two paragraphs with the field's names**, each after a plain sentence: sycophancy and conformity, two model families, sealed first votes, the two judges with Clef said to be on trial and not counted, and the maximin rule (Wald, 1950) |
| L.4 | The room in the video (R.10) | **The whole story**, with the workbench unnamed. The bar is "written down before the room ran" instead of the word pre-registration |

R.1 to R.3 were drafted around the first h1 and are redrafted from L.1 before they are asked.

### Round M, `/rooms/`: the challenger, the record, the video and the head (13.11.2026)

| # | Question | Decision |
|---|---|---|
| M.1 | The challenger (R.11) | **Its own section, with the names and the warning**: what the challenger does, the devil's advocate and dialectical inquiry (Schweiger, Sandberg and Ragan, 1986), Nemeth, Brown and Rogers (2001) on the assigned devil's advocate, and the challenger's own blind spot |
| M.2 | What the record shows (R.12) | **The numbers and their limits**: the counts, the first pre-registered test and why it could not separate, the stricter test, and the judge's leniency in one number. The numbers and the date are read again from Atlas on the day the page is built |
| M.3 | The video's caption (R.8) | **The voice said, the tool not named**: `One room in two minutes: R-G of 17 Oct 2026, replayed from its own record at four times speed, with the real room in Atlas Connect. Recorded 24 Oct 2026; the narration is my voice, generated from my script.` The video plays as it is, although it opens with "AI builds faster than a person can check what it decided", the framing K.1 kept out of the h1 |
| M.4 | `<title>` and `description` (R.1, R.2) | **The name and what it is**: `Atlas decision rooms: a second opinion from AI models · Petri Korhonen`, and the description in one sentence from the h1 |

### Round N, `/rooms/`: the mark, the share image, the evidence lines and the front page (13.11.2026)

| # | Question | Decision |
|---|---|---|
| N.1 | The subject mark (R.4) | **`Atlas · decision rooms`**, the system and the thing, as the title and the address |
| N.2 | The share image (R.3) | **As I.2**: the wordmark, the subject mark, the h1 on the dawn sky and `sunrisesoftware.app/rooms/` at the foot, made in the media step; alt `Atlas decision rooms: before I settle how my software is built, I ask a panel of AI models for a second opinion.`, which is what the image says. Not a frame of the video |
| N.3 | The lines under the evidence links (R.13) | **What the reader finds there, with the date it was published**: `The room in the video, its arithmetic and its record, 24 Oct 2026` and `Another room in one minute, 25 Oct 2026` |
| N.4 | The front page's link (R.15) | **The plates' dark button on the Atlas plate**: `How the decision rooms work →` before the quiet `Access-protected · shown to partners`; the plate's text does not change, and §04 gets no entry |

### Round O, `/rooms/`: the video's label, the structured data and the captions (13.11.2026)

| # | Question | Decision |
|---|---|---|
| O.1 | The video's `aria-label` (R.8) | **Scene by scene, in the panel's words**: `A video: a decision about which secret scanner a security gate should use, the blind room it went to, two AI agents voting and arguing in two rounds, the room's answer on a condition, the code that followed it, and the decisions the rooms had checked by 24 Oct 2026.` |
| O.2 | The structured data (R.14) | **As J.4**: `WebPage` and `VideoObject`, the video's `uploadDate` the day the file comes to this site (schema.org's meaning), not 24.10.2026 when it was first published on sf3d.fi |
| O.3 | The captions track (R.8) | **The lab's `rooms-en.vtt` as it is**, copied beside the video: one source, the same file sf3d.fi serves, so the copy does not drift. Its numbers are spelled as the narration speaks them |

**`/rooms/` is now fully decided** (R.1 to R.15), and ready to build as PR D together with Petri once
its media exist. What the build needs, none of it made in this session:

- **The media:** `media/rooms-en.mp4` and `media/rooms-en-916.mp4` from
  `sf3d-ai-lab/media/publish/rooms/` (re-encoded or as they are, to be decided in the media round, as
  round I did), a poster for each, `media/rooms-en.vtt` from the lab's `site/public/video/rooms-en.vtt`,
  and the share image `images/og-rooms.jpg` from `docs/mockups/og-rooms.html` (N.2).
- **The numbers in R.12** read again from `atlas_decision_calibration` on the build day, and the
  date with them.
- **Lands with this page:** the Atlas plate's button (R.15) and the page's `<url>` in `sitemap.xml`.
  SEED sections 2.2 (the evidence list of K.3) and 5.2 (the renders' path) were corrected the same day.

### Round P, `/rooms/`: the media (13.11.2026)

Shown with `docs/mockups/rooms/round-P-media.jpg` (three poster scenes from each cut and the share
image draft). Checked first: both renders already have `moov` before `mdat` (faststart), and both are
byte for byte the files `sf3d-media.pages.dev/rooms/` serves (SHA-256 compared 13.11.2026).

| # | Question | Decision |
|---|---|---|
| P.1 | The video files (R.8) | **Copied as they are**: `rooms-en.mp4` (1920x1080, 6 448 529 bytes) and `rooms-en-916.mp4` (1080x1920, 5 855 181 bytes), the same bytes and names as the lab's published files, so there is one source. Not re-encoded: they are already the size the silent-context video was brought down to, and a smaller frame would soften the room's small mono text |
| P.2 | The poster (R.8) | **B, the blind task at 0:23**, for both cuts: the queued room's card with the `BLIND` stamp, the task and the options as the room reads them, and the line `Not in the task: the owner's choice, a recommendation.` It says at a glance what the lede says. Not A (the room's result, sf3d.fi's poster scene: dense and small in an 820 px frame), not C (the end card: mostly empty at 16:9, and it shows one judge where the page says two). The workbench's name shows small in the card, as K.4 allows for the video |
| P.3 | The share image (R.3) | **As drafted**: the h1 at 58 px in four lines broken by hand, `Before I settle how my` / `software is built,` / and the second clause `I ask a panel of AI models` / `for a second opinion.` in `--sun-deep`, otherwise exactly I.2's build. Source `docs/mockups/og-rooms.html` |
| P.4 | Captions on or off (R.8) | **On by default** (`<track default>`): the video has no text in the picture, only the narration, so the captions show at once, also on a muted phone, and the viewer can turn them off. The same experience as the silent-context video, whose captions are burnt in |

### How PR D's media were made (13.11.2026)

- `media/rooms-en.mp4` and `media/rooms-en-916.mp4`: copied from `sf3d-ai-lab/media/publish/rooms/`,
  SHA-256 checked equal to the lab's files and to `sf3d-media.pages.dev/rooms/` (P.1).
- `media/rooms-en.vtt`: the lab's `site/public/video/rooms-en.vtt` from its `origin/main`, unchanged
  (27 cues, UTF-8 without BOM, LF), for both cuts, whose narration is the same (O.3, P.4).
- `media/rooms-en-poster.jpg` (1920x1080, 187 KB) and `media/rooms-en-916-poster.jpg` (1080x1920,
  169 KB): the frame at 23 s of each cut, the `BLIND` card (P.2), at the video's own size.
- `images/og-rooms.jpg` (1200x630, 71 KB): `docs/mockups/og-rooms.html` rendered by
  `docs/mockups/shoot.py` and converted with ffmpeg (P.3).
- The page, the Atlas plate's button and the sitemap entry followed the same day (round Q below).

### Round Q, `/rooms/`: the page as built (13.11.2026)

Shown with `docs/mockups/rooms/round-Q-page.jpg` (the built page at 1440 px and at 375 px, and the
Atlas plate) and on the local server. Two choices made while building, none of them in R.1 to R.15:

| # | Question | Decision |
|---|---|---|
| Q.1 | The video block | **As built**: on a desktop the 16:9 cut across the 820 px column on its left edge, the caption on the same edge under it; up to 600 px the 9:16 cut and its poster in a 420 px frame, the caption centred. A short script picks the cut once at load, before anything is fetched (`preload="none"`); without JavaScript the 16:9 cut plays everywhere |
| Q.2 | The Atlas plate's buttons (R.15) | **As built**: the dark `How the decision rooms work →` first and the quiet `Access-protected · shown to partners` beside it, 10 px apart in a `.btns` row that wraps on a phone. The link comes first because it is what the reader can do; the quiet one says why Atlas itself does not open |

### How PR D was built (13.11.2026)

- `rooms/index.html` copies the frame of `silent-context/index.html` (palette, sky, nav, reveals, the
  reading light, the shore) and changes only the status dot (the sea of infrastructure, the front
  page's `infra` look), the video block (Q.1) and one short script for the cut.
- Every text on the page is R.1 to R.14 verbatim. R.12's numbers were read again from
  `atlas_decision_calibration` at about 12.30 local on the build day and had not moved: 335 and 90,
  the first test 20 of 20 with none overturned, the stricter one 0 of 20, Jev 272 of 309.
- The vertical cut and its poster sit on the `<video>` as `data-src` and `data-poster`, so
  `check-site.mjs` checks that both files exist like any other reference. The captions are a
  `<track kind="captions" srclang="en" label="English" default>` on the lab's `.vtt` (O.3, P.4); the
  local server sends it as `text/vtt` and the browser shows its cues.
- The front page gains the Atlas plate's `.btns` row (Q.2) and one CSS rule for it; its text is
  unchanged. The sitemap names three addresses, all with `lastmod` 2026-11-13.
- Checked locally: at 1440 px the page has no horizontal scroll, no console errors, the three fonts
  load, JSON-LD parses to `WebPage` and `VideoObject`, the 16:9 video plays at 1920x1080 with its
  first cue showing; at 375 px with device emulation `scrollWidth` 375, nothing past the edge, the
  9:16 cut and its poster chosen, the nav showing only the sun mark; on the front page at 375 px the
  two Atlas buttons stack. Seeking was not tried locally, because Python's server does not answer
  range requests; it is checked on the preview.

### Round S, `/reviewglass/`: the big lines (13.11.2026)

| # | Question | Decision |
|---|---|---|
| S.1 | Build the page now, with the name and the AvoQ boundary open in the repository's records? | **Now, today's state.** Petri: the name ReviewGlass is kept and stays; the record that it is unresolved (adr.rg.008 *proposed*, `docs/NAME-CLEARANCE.md`, the repository's `BUILD_INFO.next`) is old. So the page does not say that a release waits for the name, and AvoQ is not named (K.4) |
| S.2 | Name Claude Code on the page? | **Named, with the independence said**: the lede says `in Claude Code`, and RG.11 ends `It works with Claude Code only, and it is my own project: Anthropic does not make, endorse or support it.`, as the README does |
| S.3 | The lead medium (RG.8) | **The drawing enlarged**, as CLAUDE.md and apps-v3 B.5 have it: a real capture would show code and a conversation, and a staged one would need keeping up |
| S.4 | The front page's fact `Nothing leaves the machine` (copy-v3 3.24) | **`Screen pixels never leave the machine`**, which holds without an exception; the old line was untrue while Explain's remote backend is on. Lands with this page (RG.15) |

### Round T, `/reviewglass/`: the h1, the lede and the first two sections (13.11.2026)

| # | Question | Decision |
|---|---|---|
| T.1 | The h1 (RG.5) | **`A glass for reading what the AI agent writes, while it is writing.`**, what it is in one picture, as proposed. Not the first-person variant, not the problem first |
| T.2 | The lede (RG.6) | **The problem, the three things it does, who it is for**, with Claude Code named (S.2) |
| T.3 | What it does (RG.9) | **Two paragraphs**: the glass and its ways; the dock and its drawer, the diff window last |
| T.4 | What it keeps, and what it does not (RG.10) | **The whole principle**: pixels, files, no writes, no network, and the one way out said plainly |

### Round U, `/reviewglass/`: the status line, where it stands, the head and the mark (13.11.2026)

| # | Question | Decision |
|---|---|---|
| U.1 | The status line (RG.7) | **`Pre-alpha · daily use · 2026 →`**, as the drawer, with the sea dot |
| U.2 | Where it stands (RG.11) | **Three sentences**: the state, the open code and what the repository carries, and the independence from Anthropic |
| U.3 | `<title>` and `description` (RG.1, RG.2) | **The kind in the title, the tool in the description**: `ReviewGlass: a reading glass for AI coding sessions · Petri Korhonen`, so the title does not read as Anthropic's product, and the description names Claude Code |
| U.4 | The subject mark (RG.4) | **`ReviewGlass · open source`**, the name and what sets it apart from the site's other products |

### Round V, `/reviewglass/`: the drawing's words, the share image, the evidence and the front page (13.11.2026)

| # | Question | Decision |
|---|---|---|
| V.1 | The lead medium's caption and label (RG.8) | **The drawing said to be one, and why**: caption `A drawing, not a capture: a real picture of the glass would show my code and my conversation.`; `aria-label` `A drawing of ReviewGlass: two columns of blurred text, a reading frame over the left one, and the glass moving along it at 220 percent.`, which is what the canvas draws |
| V.2 | The share image (RG.3) | **As the rooms' (N.2)**: I.2's build with the subject mark and the h1; alt `ReviewGlass: a glass for reading what the AI agent writes, while it is writing.`, what the image says. Made in the media step |
| V.3 | The evidence line (RG.12) | **The licence and the README**: `The code` / `github.com/Sunrisesoftware-app/reviewglass` / `Apache-2.0; the README says what it reads and what it never keeps`, so the reader knows where RG.10's promises can be checked |
| V.4 | The front page's link (RG.14) | **`How the glass works →`** in the drawer, before the repository link, in the words of the Atlas plate's button; the drawer's text does not change |

### Round W, `/reviewglass/`: the structured data (13.11.2026)

| # | Question | Decision |
|---|---|---|
| W.1 | The structured data (RG.13) | **`WebPage` and `SoftwareSourceCode`**, as for Silent context: the code entity `#reviewglass` with the h1 as its description, the Apache-2.0 licence and the languages Rust and Svelte (GitHub's measure on 13.11.2026: Rust 581 kB, Svelte 168 kB, TypeScript 10 kB), also in the front page's graph. Still no `SoftwareApplication` (C.3: there is no installer) |

**`/reviewglass/` is now fully decided** (RG.1 to RG.15), in five rounds (S to W, 18 questions), and
ready to build as PR E together with Petri. What the build needs, none of it made in this session:

- **The media:** only the share image `images/og-reviewglass.jpg` from `docs/mockups/og-reviewglass.html`
  (V.2). The lead medium is the §03 drawing, enlarged by the page's own copy of its canvas code (S.3).
- **Lands with this page:** the drawer's link `How the glass works →` (RG.14), the drawer's fact
  `Screen pixels never leave the machine` (RG.15, replacing copy-v3 3.24's second fact), the
  `SoftwareSourceCode` entity in the front page's graph (RG.13), and the page's `<url>` in `sitemap.xml`.
- **Read again on the build day:** the repository's README and `BUILD_INFO.json`, so that RG.9 to RG.11
  still hold (the glass's ways and the privacy posture move with the product).
- **Outside this site, done the same day:** Petri's word (S.1) that the name is kept was recorded in
  the ReviewGlass repository and in Atlas on 13.11.2026: adr.rg.008 accepted in the model (Atlas #673,
  `a757696`, both Atlas workers deployed), and the repository's README, CLAUDE.md, BUILD_INFO and
  NAME-CLEARANCE no longer say a release waits on the name (reviewglass `2654ab4`). Its spec follows
  with spec v0.5.

### Round X, `/reviewglass/`: the page as built (13.11.2026)

Shown with `docs/mockups/reviewglass/round-X-page.jpg` (the built page at 1440 px and at 375 px, the
front page's drawer at both widths, and the share image) and on the local server. Three choices made
while building, none of them in RG.1 to RG.15:

| # | Question | Decision |
|---|---|---|
| X.1 | The lead medium (RG.8) | **As built**: the front page's drawing in a 16:9 frame across the 820 px column, drawn by the page's own copy of the front page's canvas code; the front page's still at once, the glass moving only while the frame is on screen, the still alone under reduced motion or `?static=1`. On a phone the same drawing smaller, its mono labels decoration; the caption says what it is |
| X.2 | The drawer's links (RG.14) | **As built**: `How the glass works →` before the repository link, in the drawer's own link style, in one row: side by side 24 px apart on a desktop, stacked on a phone |
| X.3 | The share image (RG.3) | **As built**: the h1 at 58 px in three lines broken by hand, `A glass for reading` / `what the AI agent writes,` / and `while it is writing.` in `--sun-deep`, otherwise exactly the rooms' build (P.3). Source `docs/mockups/og-reviewglass.html` |

### How PR E was built (13.11.2026)

- `reviewglass/index.html` copies the frame of `rooms/index.html` (itself `silent-context`'s frame): the
  status dot was already the sea; the video block became the drawing block (X.1) and the cut script
  became the drawing's script.
- Every text on the page is RG.1 to RG.14 verbatim: the build script read them from this file's section
  D and stopped on any row not marked decided.
- Read again on the build day: the ReviewGlass repository's `origin/main` `2654ab4`, whose only change
  since the copy round (`45609db`) is the name record of the same day; its README (the glass at 150 to
  400 %, Follow, Lens, Still, the dock and its drawer, Explain off by default, the privacy posture, the
  independence line) and `BUILD_INFO` (session 11); GitHub: public, Apache-2.0, no releases and no
  tags, Rust 581 138 and Svelte 167 759 bytes. RG.9 to RG.11 hold as written.
- `images/og-reviewglass.jpg` (1200x630, 72 KB): `docs/mockups/og-reviewglass.html` rendered by
  `docs/mockups/shoot.py` and converted with ffmpeg at the rooms' quality (X.3).
- The front page: the drawer's second fact is `Screen pixels never leave the machine` (RG.15); the
  drawer's two links sit in a `.dlinks` row with two CSS rules (RG.14, X.2); the graph gains the
  `SoftwareSourceCode` `#reviewglass` (RG.13). Its other texts are unchanged. The sitemap names four
  addresses, all with `lastmod` 2026-11-13.
- Checked locally: at 1440 px no horizontal scroll, no console errors, the fonts load, JSON-LD parses
  to `WebPage` and `SoftwareSourceCode`, the drawing fills its 820x461 frame; at 375 px with device
  emulation `scrollWidth` 375, nothing past the edge, the nav showing only the sun mark; on the front
  page the drawer's links side by side at 1440 px and stacked at 375 px. `check-site` green over four
  pages.
- The comparison image's phone column comes from the browser pane. A first try took it with
  `shoot.py` at 375 px, which crops a wider layout (LESSONS 13.11.2026); it was caught before the round
  and `shoot.py` now refuses widths under 500 px.
- The profile README (`pkorrrhonen-cmd`, pushed 24.9.2026) still says ReviewGlass will have "later a
  live diff"; the live diff is built and the page says so. The README is Petri's; the difference is in
  `BUILD_INFO.next`.

**Petri at the close of 13.11.2026:** real mockups of the applications have to get onto the pages. For
ReviewGlass it has to be built some other way than a screen capture, because the glass vanishes from
one: the glass, its halo and the finder exclude themselves from capture (`WDA_EXCLUDEFROMCAPTURE`, so
the glass never captures itself), and only the dock and its drawer are visible to it (ReviewGlass
adr.rg.025). RG.8's drawing stays until that mockup exists; how it is made is decided with Petri.
Decided 14.11.2026 in round AE (adr.sws.021): ReviewGlass's own windows, drawn by its own code with a
staged core, over a staged screen.

### Round Y, `/hometeam/`: the mockups as its images (13.11.2026)

Petri opened the `/hometeam/` thread on 13.11.2026: the hometeam repository holds many mockups, so they
illustrate the page. Read in the session from the hometeam repository (`origin/main` `1c98b23`, last
changed 10.10.2026, so the facts under A3, checked 11.11., still hold): `mockups/README.md` and its
table of 21 mockups, each a self-contained page with the options A, B, C and the one Petri chose. Ten
were rendered at 1440 px and nine candidate screens cut from the chosen options into a contact sheet
(kept outside the repository, because some screens carry real names): 1 the child's Today (Comic,
011), 2 the adult's Today (Comic, 011), 3 Wallet (005), 4 the weekly scoreboard (019), 5 the treasure
island (020), 6 mood and the family map (021), 7 the amusement park (012), 8 the electricity card
(013), 9 the living HomeCoin (018).

Found before the round: the screens are in Finnish and the site is in English; screens 1, 2 and 8
carry `Hei, Petri!`, the family's surname and three children's first names, while the others use
nicknames (Kettu, Pöllö, Panda, Äiti, Isä); a mockup is the plan the application was built from, not
a capture of production (mood moved behind the settings on 8.10.2026, hometeam PR #35, after
mockup 021 was drawn).

| # | Question | Decision |
|---|---|---|
| Y.1 | Which screens, in what form | **The pair and a row of three**: the lead is the child's and the adult's Today side by side (1, 2); after the body, a row of Wallet, the weekly scoreboard and the treasure island (3, 4, 5). Stills cut from the chosen options at 2x, WebP with a PNG fallback |
| Y.2 | The language of the screens | **Finnish as they are, an English caption under each**, and one line on the page saying the application is in Finnish. Nothing staged |
| Y.3 | Names in the screens | **`Hei, Petri!` may stay**, as the name is already on the page. The family's surname and every child's name become the mockups' own nicknames in the copy that is captured (screen 1 `HEI, KETTU!`, screen 2 the children's tiles and `Vuorossa` line in nicknames, the surname line gone or a nickname). No screen or source file with a surname or a child's name enters this repository, which is public |
| Y.4 | The front page's drawer (3.46, B.3) | **The mockup replaces the drawing**: the drawer shows screen 1 in PR F, together with the page. adr.sws.020 records the rule's change |

**For the build:** the captures are taken from a copy of the mockup files outside this repository,
with the names replaced (Y.3) and the chosen option set, at 2x; `source-assets/` gets the name-free
captures only. **For the copy round (Z):** the captions' words (Y.2), the line saying the application
is in Finnish, and how the page says that these are the design mockups the application was built
from rather than captures of production; the fonts (OFL) and the 3D images (Microsoft Fluent Emoji,
MIT) in the screens, and whether the page credits them.

### Round Z, `/hometeam/`: the front page's error, the h1, the lede and the lead caption (13.11.2026)

Before the round, the facts of section E were read from the hometeam repository and its code. The
drawer's body (3.43, live since 12.11.2026) names meals and the shopping list, which are not built:
`/ruoka` is a "coming soon" placeholder and the shopping list has a module switch but no page
(KOORD-2 and KOORD-3 under "later").

| # | Question | Decision |
|---|---|---|
| Z.1 | The drawer's body (3.43) | **Corrected at once, in its own pull request**: `A shared Today view for the day's tasks and the family calendar, and an economy each family sets for itself: HomeCoin or euros, a weekly allowance, a loan, rewards, a savings goal. Adults sign in with a code sent to their address; children use nickname profiles on devices an adult has paired. A change appears on the other devices at once.` The rest of the drawer waits for PR F |
| Z.2 | The h1 (HT.5) | **As proposed**: `The application my family runs the week on. My children voted on how it looks.` |
| Z.3 | The lede (HT.6) | **As proposed** |
| Z.4 | The lead caption (HT.8) | **As proposed**: `Design mockups, not captures: a child's Today and a parent's, in Finnish as the application is. A capture would show my family's own week.`, in the shape of `/reviewglass/`'s `A drawing, not a capture` |
| Z.5 | The drawing in the drawer (asked while checking the preview of Z.1) | **Corrected in the same pull request**: its footer `TASKS · CALENDAR · MEALS · SHOPPING · HOMECOIN` becomes `TASKS · CALENDAR · WALLET · HOMECOIN`, and the tasks `Tacos for dinner` and `Milk, bread, apples` become `Take out the rubbish` and `Make the bed`. The drawing gives way to the mockup in PR F (Y.4) |

Open for the next rounds (AA onwards): HT.1 to HT.4, HT.9 to HT.16.

### Round AA, `/hometeam/`: the body and the row's captions (13.11.2026)

Each claim was read from the hometeam repository the same day (section E's two lists).

| # | Question | Decision |
|---|---|---|
| AA.1 | `What it does` (HT.9) | **As proposed**, two paragraphs, the game layer included |
| AA.2 | `Why it exists` (HT.10) | **As proposed**, the two lessons of the first version and the family's vote |
| AA.3 | `Where it stands` (HT.11) | **As proposed**, without the date of the latest release, which would age |
| AA.4 | The row's captions (HT.12) | **As proposed** |

### Round AB, `/hometeam/`: the head, the subject mark and the evidence (13.11.2026)

| # | Question | Decision |
|---|---|---|
| AB.1 | `<title>` and `og:title` (HT.1) | **As proposed**: `HomeTeam: the application my family runs the week on · Petri Korhonen` |
| AB.2 | `description` and `og:description` (HT.2) | **As proposed** |
| AB.3 | The subject mark (HT.4) | **`HomeTeam · my own family`**, the word of the status line and the drawer's tag |
| AB.4 | The evidence block (HT.13) | **A line in the link's place**: `No public link: the application admits only my family's addresses, and its code is private.` |

### Round AC, `/hometeam/`: the share image, the structured data, the front page and the credits (13.11.2026)

| # | Question | Decision |
|---|---|---|
| AC.1 | The share image (HT.3) | **The build of the other pages**: the subject mark and the h1 in two lines on the dawn sky, no screen; alt the h1 |
| AC.2 | The structured data (HT.14) | **A `WebPage` only**, with `isPartOf` the WebSite and `author` the Person. C.3 stands, and the front page's graph does not change |
| AC.3 | The front page (HT.15) | **`How my family uses it →`**; the drawer's image is screen 1 with the caption `hometeam · a child's today, a design mockup` |
| AC.4 | The credits (HT.16) | **One mono line under the row of three**, the Fluent Emoji name linking to its repository, where the MIT licence is |

**Every item of `/hometeam/` (HT.1 to HT.16) is now decided**, with the images of round Y. PR F builds
the page: the screens cut from a copy of the mockups outside this repository with the names swapped
(Y.3), the share image, the front page's drawer (its image, link and caption), the sitemap entry and
its own `check-site` pass.

### Round AD, `/hometeam/`: the page as built (13.11.2026)

Shown with `docs/mockups/hometeam/round-AD-page.jpg` (the built page at 1440 px, the front page's drawer
image and the share image); 375 px checked in the browser pane. Four choices made while building:

| # | Question | Decision |
|---|---|---|
| AD.1 | The lead pair (HT.8) | **As built**: the two phones side by side, up to 300 px wide on a desktop and 160 px on a phone, still side by side; the caption under them |
| AD.2 | Where the mockups differ from production | **As built**: the "Ruoka" tab of the scoreboard's chosen option (N2) is removed in the captured copy, since meals are not built and the module is off by default; the child's Today keeps its "PELI" tab, renamed Huvipuisto on 5.10.2026, as the mockup has it. The caption already says these are design mockups |
| AD.3 | The row of three (HT.12) | **As built**: after the body, three across on a desktop, stacked at 280 px on a phone; Wallet a little taller, an older prototype (24.9.2026) in another frame |
| AD.4 | The front page's drawer image (Y.4) | **As built**: the child's Today centred on the drawer's paper in 16:9 with a soft shadow, the same image as the row's hover preview |

### How PR F was built (13.11.2026)

- **The captures.** `hometeam/mockups/` and `apps/web/public/kuvat/` (origin/main `1c98b23`) were copied
  to a folder outside this repository and the copy edited (Y.3, AD.2): the child's greeting and the
  three children's tiles take their avatars' animals (Kettu, Pingviini, Pupu), the family-surname line
  is deleted, `Hei, Petri!` stays, and the scoreboard's N2 tab list loses "Ruoka". The copy was checked
  for names before capturing. `docs/mockups/hometeam-capture.py` (Playwright, Edge, 1440 px viewport,
  device scale 2) captures each `.puhelin` element of the chosen option: 011 (child, adult), 005 (A),
  019 (A, N2 clicked), 020 (the island at 5 of 12). The mockups' own outer shadow is switched off for the
  capture, because it bleeds into the corners of an element capture; the page draws its own.
- **The images.** `docs/mockups/hometeam-images.py`: five screens 720 px wide as WebP (46 to 98 KB) with
  PNG fallbacks, the 2x sources in `source-assets/`, and the drawer's 16:9 `images/shot-hometeam.webp`
  (48 KB) with a JPG fallback. `images/og-hometeam.jpg` (1200x630, 66 KB) from
  `docs/mockups/og-hometeam.html`, rendered by `shoot.py` and converted with ffmpeg; the h1 in three
  lines, the second sentence in `--sun-deep` (AC.1, in the build of X.3).
- **The page.** `hometeam/index.html` copies the frame of `reviewglass/index.html`; the drawing block
  became the phones (`.phones`, `.row3`), the drawing's script went. Every text is HT.1 to HT.16
  verbatim: the build read them from section E and stopped on any row not decided. The lead pair loads
  at once, the row lazily; alt texts describe each screen. JSON-LD a `WebPage` only (AC.2).
- **The front page.** The HomeTeam drawer: `data-peek` the new 16:9 image, the caption
  `hometeam · a child's today, a design mockup`, the link `How my family uses it →` and the image in
  place of the canvas (HT.15, Y.4); the `sketches.hometeam` drawing is removed. The sitemap names five
  addresses.
- **Checked locally:** at 1024 and 1440 px no horizontal scroll, no console errors, fonts loaded, all five
  images load, JSON-LD parses; at 375 px with device emulation `scrollWidth` 375 and nothing in `main`
  past the edge, the pair at 160 px each, the row stacked; the front page's drawer at 375 px with its link
  and image. `check-site` green over five pages and 37 local files. No surname or child's name in any
  committed text, and the images were looked at screen by screen.


### Round AE, ReviewGlass: how its mockup is made (14.11.2026)

Petri chose the thread on 14.11.2026, from the line of 13.11.: real mockups in place of the drawings, one
product at a time, ReviewGlass first. Read in the session from the ReviewGlass repository (`origin/main`
`2654ab4`, 13.11.2026): the README, `docs/BUILD_INFO.json`, `src-tauri/src/glass.rs` (the glass, the halo
and the finder call `SetWindowDisplayAffinity(WDA_EXCLUDEFROMCAPTURE)`; without it the glass would show
itself inside itself) and the SvelteKit pages `glass`, `diffwin`, `dock` and `halo`. The glass page asks
the core for frames (`glass_frame`: a 16-byte header, then the source pixels at 1:1) and zooms them on
its own canvas; every other answer also comes through Tauri's `invoke`.

**The trial (koe A).** A copy of ReviewGlass's `main` outside this repository, its dependencies linked
from the ReviewGlass checkout, served by its own Vite on another port. Each page opened in Edge with
`docs/mockups/reviewglass/tauri-mock.js` in place of the Tauri core: the glass's frames cut from a staged
screen around a staged pointer, at 200 %; the diff window fed the first hunk of this repository's commit
`2aef4d2` (the version guard's fix, 11.11.2026); the dock a quota of 38 %. The staged screen is two
session panes whose text is written for the picture and re-enacts that fix. Laid out as Windows would
(the glass at the top, the diff window on its left edge, the halo on the pointer, the dock in its corner)
and shown against the live drawing in `docs/mockups/reviewglass/round-AE-method.jpg`. Found on the way:
in the dark Windows theme ReviewGlass draws the latest edit's rows with light text on its yellow mark,
measured `#ececec` on `#fff1a8`, unreadable; the light theme is correct.

| # | Question | Decision |
|---|---|---|
| AE.1 | How the mockup is made | **ReviewGlass's own interface with staged data**: its own pages run in a browser, every answer of the core staged, the glass's picture cut from the staged screen at the real zoom. A script in `docs/mockups/` makes it again when the interface changes (`reviewglass-mockup.py`) |
| AE.2 | What the glass reads | **A staged re-enactment**: two neutral session panes, text written for the picture, telling this site's session 6 (the version guard that never fired) with the real diff of its fix, commit `2aef4d2`. No real conversation, no private code, no imitation of the Claude app's look |
| AE.3 | Where it goes | **Both places**: `/reviewglass/`'s lead medium (RG.8) and the front page's §03 ReviewGlass drawer, as HomeTeam's Y.4. The caption `A drawing, not a capture: ...` changes and is decided in the copy round (AF) |
| AE.4 | The theme | **Light now, the bug apart**: the windows in Windows's light theme, as in the trial. The dark-theme bug is ReviewGlass's own fix, in its own repository |

**Decision:** adr.sws.021 (accepted). CLAUDE.md's rule on drawn instruments names Somnus and Atlas only;
apps-v3 B.5 superseded.

**For the copy round (AF):** RG.8's caption and the image's alt text (the page says the picture is
ReviewGlass's own windows over a staged session, not a capture); the drawer's hover caption
(`reviewglass · the glass over a text pane` today) and its image's alt text; the code comment of the
lead medium. **For the build (PR G):** the composition and crop for the 820 px column and for the
drawer's 16:9, whether the halo and the dock stay in the picture, WebP with a JPG fallback and a 2x
source in `source-assets/`, the drawing's script removed from both pages.

### Round AF, ReviewGlass: the mockup's words and its crop (14.11.2026)

Shown with the trial image of round AE (`docs/mockups/reviewglass/round-AE-method.jpg`). Every claim in
the alt text was checked against the picture: the glass at the top at 200 %, the diff window on its left
with the edit's nine new lines marked (its own line `new: the first edit ReviewGlass saw of this file (9
lines)`), the halo on the pointer, the dock's quota at 38 %. The values are the staged core's, and the
caption says the session is staged.

| # | Question | Decision |
|---|---|---|
| AF.1 | RG.8's caption (mono, under the image) | **Proposal A**: `ReviewGlass's own windows over a staged session, not a capture: the glass hides itself from every capture, so that it never magnifies itself.` (the shape of `/hometeam/`'s `Design mockups, not captures: ...`) |
| AF.2 | The image's `alt`, the same image on `/reviewglass/` and in the §03 drawer | **Descriptive**: `ReviewGlass over two coding sessions: at the top the glass shows the newest edit at 200 percent, the diff window on its left marks the edit's nine new lines in yellow, an orange ring marks the pointer, and the dock in the corner shows the quota at 38 percent.` |
| AF.3 | The §03 drawer's hover caption (`data-cap`, was `reviewglass · the glass over a text pane`) | **Proposal A**: `reviewglass · its own windows over a staged session` |
| AF.4 | The crop | **The whole screen**, as in the trial: the glass, the diff window, the halo and the dock, 16:9, the same image in both places. The panes' own text is small in the 820 px column; the glass is what makes it readable |

**For the build (PR G):** the image from `docs/mockups/reviewglass-mockup.py` at 1640x922 for the page and
the drawer, WebP with a JPG fallback, the 2x source (3200x1800) in `source-assets/`; `alt` AF.2 on both;
the caption AF.1 under the page's image; `data-cap` AF.3; the drawing's canvas and its script removed
from `reviewglass/index.html` and the front page's `sketches.reviewglass`; the code comment of the lead
medium says what the image is. The image is made from ReviewGlass's `main` at build time and the build
notes name that commit.

### Round AG, ReviewGlass: the mockup as built (14.11.2026)

Shown with `docs/mockups/reviewglass/round-AG-page.jpg` (the built `/reviewglass/` at 1440 px and at 375 px
with device emulation, and the open §03 drawer at 1440 px) and `docs/mockups/reviewglass/round-AG-aim.jpg`
(where the glass aims). Petri said "Rakennetaan nyt" after PR #17 was merged.

| # | Question | Decision |
|---|---|---|
| AG.1 | `/reviewglass/` as built | **As built**: the mockup in the 16:9 frame across the 820 px column, loaded at once (it is partly in the first screen), the caption AF.1 under it, the frame's background the staged screen's `#1F1E1C` while it loads; the drawing's canvas and its script removed |
| AG.2 | The phone | **The same image**: 335 px wide at 375 px, the glass's text small; the caption and the alt say what it shows, as the drawing did (X.1), and AF.4's one image stays one image |
| AG.3 | The §03 drawer as built | **As built**: the same image as the drawer's big image (lazy) and its hover preview, `data-cap` AF.3, `alt` AF.2; both `sketches.reviewglass` drawings removed from the front page |
| AG.4 | Where the glass aims | **Two lines higher**: the pointer on the broken line, so the glass shows it, the fix's three comment lines and the new pattern. The trial's aim put the self-test's strings (`'Luviamo v0.385'`, `'Atlas v0.9'`, `'MasterForge 4.44'`) in large type in the glass; they are code, but adr.sws.015 keeps product versions off the page, so they stay only in the panes' and the diff window's small text. The alt text stays true |

### How PR G was built (14.11.2026)

- **The image.** `docs/mockups/reviewglass-mockup.py` against a copy of ReviewGlass's `origin/main` `2654ab4`
  (unchanged since round AE), its own Vite on 127.0.0.1:5179; the pointer on the broken line (AG.4, now the
  script's default). The 2x render (3200x1800) is `source-assets/ReviewGlass mockup 2x.png` (800 KB);
  `images/reviewglass-mockup.webp` (1640x922, quality 88, 171 KB) and its JPG fallback (207 KB). The WebP's
  text was looked at 1:1 before it was used.
- **`/reviewglass/`.** The `<canvas id="glass">` became `<img src="/images/reviewglass-mockup.webp" width="1640"
  height="922" alt="...">` (AF.2) with the caption AF.1; `.vframe img` fills the frame; the drawing's 43 lines of
  script (its `fit`, `drawGlass` and loop) are gone, and the page has no canvas.
- **The front page.** The ReviewGlass drawer: `data-live="reviewglass"` became `data-peek` the new image,
  `data-cap` AF.3, the big image in place of the canvas with `alt` AF.2 and `loading="lazy"`; both
  `sketches.reviewglass` (the early magnifier, already overridden, and the interface mockup of B.5) removed.
- **The revision.** `index.html` and `reviewglass/index.html` changed, so their footers and sitemap `lastmod`
  values are 2026-11-14 and `BUILD_INFO.updated` with them; the other three sub-pages keep 2026-11-13.
- **Checked locally:** at 1440 px the image loads at 820x461 under the lede and the caption reads AF.1, no
  canvas on the page; the drawer opens with the image at 820 px, the hover preview shows the image and the
  caption AF.3; no console errors. At 375 px with device emulation `scrollWidth` 375 on both pages and nothing
  in `main` past the edge, the image 335 px wide. `check-site` green over five pages and 39 local files.

### Round AH, the front page: a MasterForge video in place of the EQ strip (14.11.2026)

Petri on 14.11.2026: the MasterForge plate in §02 is ugly, because it shows only the EQ view and says
nothing of which application it is; it should show more visually what MasterForge does, as a short video.
Planned first, as the next thread.

Read in the session: the plate (apps-v3 A.1: `media/masterforge-eq.mp4`, a 1720x444 capture of the Pro
Master EQ panel, 12.5 s, 3.4 MB, caption `Pro Master · EQ, live`); the MasterForge repository
(`origin/main` `d7d27f2`, 11.11.2026): `docs/product.md` (the promise "measure first, then correct";
Starter in the browser, Pro Master, Auto-Master on the server with SpectralForge's repair and a plan) and
the local, untracked ad-video work in `data/video creation/` (`AD-VIDEO-PLAN-2026-08.md`,
`MASTERFORGE-VIDEO-SEED-v1.0.md`): a compositor (`src_video/`, 1080x1920 only) and four 28.7 s vertical
variants built from the product's own panel captures and renders, cuts on the beat and a raw-to-mastered
sound whose provenance is checked by correlation (variant A "It's the mastering", B "Stop guessing, start
seeing", C "Built for AI music", D the chain: measure, repair, master). Starter has a marketing card
(`images/features/starter-v2.png`) but no capture of the application. Shown as landscape storyboards from
the renders' own frames in `docs/mockups/masterforge/round-AH-storyboards.jpg`; their words are
placeholders.

| # | Question | Decision |
|---|---|---|
| AH.1 | The story | **1, the chain**: track in, master out: it measures first, repairs, masters (Pro Master's EQ), raw against mastered, the mark. Every picture exists (variants A and D) |
| AH.2 | The form in the 16:10 frame | **A landscape cut of its own**: made for the plate, a loop of about 15 to 18 s, one short title per scene in MasterForge's own type, MasterForge's dark plate, the mark at the end; under 4 MB (E.4), the poster the raw-against-mastered frame |
| AH.3 | Sound | **Sound on a click**: the video runs muted while in view, and a click plays the real raw-to-mastered sound, as the Luviamo frame does (click-to-sound) |
| AH.4 | Where it is made | **MasterForge's own video pipeline**: a landscape layout added to its compositor (`data/video creation/src_video/`, local and not in git), rendered and checked there (beat cuts, the sound's provenance), the result copied to this site's `media/` |

**Before the build:** the landscape layout in the compositor; the chain's three-stage sound (raw, repaired,
mastered) as in variant D; the track's rights for publishing on this site (the ads use Petri's own
generations "Endless darkness" and "Open all night"; to be confirmed). **For the copy round (AI):** the
titles in the video, the plate's caption (`Pro Master · EQ, live` today), the video's `aria-label`, the
sound button's words, and whether the plate's body (the free tier rebuilt to measure first) still matches a
video whose chain is Auto-Master's.

### Round AI, the MasterForge video: its words (14.11.2026)

Before the round the draft's words were checked against the product: the run page's stage titles and
lines (`prepare/order/index.html`, `PROC_TEXTS`: "Measuring your track", "Repairing artifacts" with
SpectralForge, "Rendering your master" with the Pro Master engine) and MasterForge's homepage ("Hear the
Difference.", "5 free masters."), MasterForge `origin/main` `d7d27f2`. Shown with draft 2
(`docs/mockups/masterforge/site-chain-draft2-sheet.jpg`).

| # | Question | Decision |
|---|---|---|
| AI.1 | The titles in the video and the close | **The product's own words**: `It measures first` / `SpectralForge repairs it` / `Pro Master finishes it` / `What came back` with `Gold added. Cyan removed.` / the close `Hear the difference.` with `Free to try at masterforge.app`. The close asks the viewer to listen, and the sound is behind a click |
| AI.2 | The frame's mono caption (A.9, was `Pro Master · EQ, live`) | `Auto-Master · measure, repair, master` (the service's own name since MasterForge 4.46.0, and the chain's three stages) |
| AI.3 | Sound and its label | **As the Luviamo frame**: the round ▶ in the middle, a click plays from the start with sound, the caption gains ` · sound on`; `aria-label` `MasterForge in 17 seconds: a track measured, repaired by SpectralForge, finished by Pro Master, and the raw and mastered spectra compared. Click to play with sound.` |
| AI.4 | The plate's body | **Unchanged**: still true, and its "measure the track first" is the video's first title; the video shows the server's chain, the body the free tier, and both measure first |

**For the build (round AJ):** draft 3 with the close AI.1; the track's rights for this site (Petri); the
frame's `Visit ↗` pill sits over the video's lockup on hover; the poster; whether the old EQ clip and its
poster leave `media/` (and `docs/mockups/media/`).

### Round AJ, the MasterForge video: the plate as built (14.11.2026)

Shown with `docs/mockups/masterforge/round-AJ-page.jpg` (the plate at 1440 px and at 375 px with device
emulation, and the poster) and the page's own video. Petri said "Aloitetaan AJ".

| # | Question | Decision |
|---|---|---|
| AJ.1 | The track's rights for this site | **Petri has them**: "Endless darkness" is his own generation, already used in MasterForge's ads; the sound is published behind the click |
| AJ.2 | The plate as built | **As built**: the dark 16:10 frame, the ▶ in the middle, the caption AI.2, muted while in view, a click plays from the start with sound and a second mutes, the poster the raw-against-mastered scene. Two fixes made while building: the video keeps 64 px from its sides, because the page scales plate media by 1.06 for its parallax and the first cut lost the end of its top-right eyebrow; and the video's own eyebrow `AI MUSIC MASTERING` is gone in the landscape layout, because at phone width it ran into the frame's caption, which does not scale with the video. Luviamo's click-to-sound became every video plate's, with the clip's retry on the first touch for phones |
| AJ.3 | The `Visit ↗` pill over the video's lockup on hover | **Kept**: it shows only on hover, the lockup is there otherwise and large on the close card, and every plate has it in the same place |
| AJ.4 | The old EQ clip | **Removed from `media/`**: `masterforge-eq.mp4` and its poster; `docs/mockups/media/masterforge-eq.mp4` stays for the Flow 4 mockup, and the capture stays in MasterForge's repository |

### How PR H was built (14.11.2026)

- **The video.** MasterForge's compositor with its landscape layout, `variant_site.py`, draft 4: 1280x800,
  30 fps, 16.67 s; every gate of `verify_ad.py` green, the cuts on the beat (136 bpm, 0.0 ms), the sound proven
  raw (0.995) then repaired (0.997) then mastered (0.999) by correlation, -15.05 LUFS and -1.35 dBTP. Encoded
  for the page with CRF 22 and AAC 128k: `media/masterforge-chain.mp4` (2.30 MB, E.4's 4 MB limit) and the
  poster `media/masterforge-chain-poster.jpg` at 12.4 s.
- **The plate.** `<figure class="frame clip" data-live="masterforge">` with its canvas became
  `<figure class="frame video dark">` with the video, the caption AI.2, the ▶ and the `Visit ↗` pill;
  `aria-label` AI.3. `.frame.video.dark` gives it the video's dark background; the `.frame.clip` style and
  script went, and so did `sketches.masterforge` and `sketches.spectralforge`, its alias, which nothing drew.
- **One script for both video plates.** The Luviamo block found its frame by id; it now runs over every
  `.frame.video`: play muted at half in view, pause out of view, retry on the first touch, pointer or scroll and
  when the tab returns (the clip's phone fix, which Luviamo did not have), a click plays from the start with
  sound and adds ` · sound on`, a second click mutes.
- **Checked locally:** headless Edge at 1440 px and at 375 px with device emulation: both video plates play
  muted in view, a click on either turns the sound on, `scrollWidth` 375 on the phone, no page errors; the
  front page's script parses. `check-site` green over five pages.


### Round AK, the front page: Atlas and Somnus as explainer videos (15.11.2026)

Petri on 15.11.2026: the Atlas and Somnus plates in §02 should be videos that tell what the two are and
what they do, about 60 s in landscape, in the style of the explainers sf3d.fi already has on the decision
rooms: a "what is Atlas" and a "what is Somnus".

Read in the session: the two plates (apps-v3 A.4, the Somnus rack panel; A.6, the Atlas workspace board;
both canvas drawings) and their copy; the sf3d.fi lab's repository (`sf3d-ai-lab`, `origin/main`
`6b86ab0`, 7.11.2026): `docs/VIDEO-SERIES-PLAN.md` v0.2 (29.10.2026, the lab's decisions D-40 to D-46:
two lines of four explainers of at most 60 s on the explainer kit, line A on Atlas and line B on Somnus, one
everyday metaphor per video said once, no cost or energy number in a Somnus explainer), A1 "Why I Built
Atlas" (`video/atlas-explainer/`: storyboard, narration, sources; the finals in the lab's untracked
`media/publish/atlas-explainer/`: `atlas-explainer-en.mp4` 1920x1080, 63.6 s, 3.18 MB, Petri's own voice,
live on sf3d.fi since 29.10.2026, and its 9:16 cut), its frames as a contact sheet, and the kit's newest
change (6b86ab0: any even frame size, and a caption band under the picture). B1 "Why There Is an AI Server
in My Home" is planned (order 3 in the plan) and not made. Somnus's `BUILD_INFO.json` (`origin/main`
`19d8bb5`, 14.11.2026) and the Atlas model (`atlas_list_systems`, read 15.11.2026: 25 systems, so A1's
spoken "twenty-five of them" still holds; 358 modules against the 344 on A1's screen).

Found on the way: A1's frames carry the lab's eyebrow `SF3D AI LAB · HOW THE LAB WORKS` in the top-left
corner, where the plate's own caption sits; the 16:10 frame with `object-fit: cover` cuts 5 % from each
side of a 16:9 picture, before the parallax's 3 %; and its counts are read 29.10.2026. The Somnus plate's
body ("it generates candidates, screens them locally for almost nothing, and hands only the best to the
expensive models") and its spec `Three-tier funnel · local first` describe a line that is not running:
Somnus's Tier 0 has been off since 25.10.2026 (TIER-5), and the box now runs the Laya-FI line and its
probe experiments on its two cards, 08 to 22 through the card queue.

| # | Question | Decision |
|---|---|---|
| AK.1 | The Atlas plate | **A site cut of A1**: rendered again from A1's own scenes in the lab's pipeline for the plate: 16:10, a 64 px safe area, without the lab's eyebrow, the counts read again and dated on the day of the render; Petri's voice track as it is. Muted while in view, sound on a click, as the MasterForge and Luviamo plates |
| AK.2 | How the Somnus video is made | **B1 in the lab**: made in `sf3d-ai-lab` on the explainer kit as the series' part B1, as A1 was: its sources read from Somnus on the day, Petri's core sentence before the storyboard, his voice, a lab note on sf3d.fi, and a 16:10 site cut for the plate. The kit needs one new part, a machine with two cards |
| AK.3 | What the Somnus video tells | **Other, Petri's words:** Somnus is no longer the original idea. The machine is shown as the server for all the computing, checking and work: for example CI checks, audio development that moves into MasterForge as products, the language factory that produces training material, and a research platform for local models; told as it really is now. A tool for general use and a research instrument. A second machine is coming beside it, and the aim is three separate servers; that gets one sentence ("soon there will be another...") |
| AK.4 | Order and place | **Atlas first, the plates**: the Atlas site cut first (the voice exists), Somnus after it; both go into the front page's plates in place of the drawings. `/atlas/` and `/somnus/` (K.3) are a thread of their own later, with these videos as their lead media |

**Carried to the next rounds.** AK.3's examples are Petri's direction, and each is checked against what
runs before the storyboard (LESSONS 13.11.2026): which checks Somnus runs and for which repositories, the
audio work and what of it reached MasterForge, the Laya-FI factory, the research on local models; a fact
list in two parts, built and running, and not built. The second machine's sentence is written in the text
round: the page carries no "coming soon" (CLAUDE.md) and the lab's rulebook shows an idea as an idea, never
as a promise, so it is proposed there in a dated or plain form. The plate's body and spec are read against
the video in the same build round, because both have to tell the same story. **For the Atlas cut's text
round (AL):** the source lines on screen (A1 carries `Drawn after Atlas Connect's guide v8`, read against
adr.sws.015 like every text in a picture, LESSONS 14.11.2026), the bottom-right card source line under the
plate's pill, whether the muted loop carries burned captions (the kit's caption band) since the story is in
the voice, the poster, the caption and the `aria-label`.

### Trial 1 of the Atlas site cut (15.11.2026)

Made in the lab's pipeline from a worktree of `sf3d-ai-lab` (`origin/main` `6b86ab0`, branch
`claude/a1-site-cut`), with no change to the lab's code: A1's eight scenes recorded again at 1920x1080 with the
`at=` moments of Petri's voice (2.9, 1.6, 1.4, 1.7, 5.7, 3.4, 5.3, 0.8) and the lab's eyebrow hidden by
`record.py --init-script`; cut with A1's own `cut.json` and finished with `final.json` on Petri's track
(`narration.wav` of 29.10.2026) with `final.py --band 120 --burn`: 1920x1200 (the 1920x1080 picture and a
120 px caption band, exactly 16:10), 63.6 s, 3.6 MB with burned captions. The takes' done marks matched the
originals within 0.1 s. Its counts are still the read of 29.10.2026. Looked at in the plate on a scratch copy
of the front page (no page in the repository changed) at 1440 px and at 375 px with device emulation:
`docs/mockups/atlas/round-AL-trial1-sheet.jpg`, `round-AL-plate-1440.jpg`, `round-AL-plate-375.jpg`,
`round-AL-end-card.jpg`.

Measured in the plate: at 1440 px the frame is 494 px wide, so the frame's caption ends about y 97 in the
video's coordinates and the scenes' content starts at y 150; at 375 px the frame is 335 px wide and the
caption reaches y 143, still above the content. The `Access-protected` pill is hidden on a phone until a
touch, as on every plate. The burned captions are about 7 px tall on a phone, readable but small, and the
scenes' mono source lines cannot be read there at all. The black band stands apart from the picture's dark
blue. Read on screen for the round: the graph's node `this site` (the lab's own system, sf3d.fi), the foot
`the decision card: this site's own decision of 20.10.2026`, scene 7's `that story: Decision Rooms in a
Minute` (an sf3d.fi video), the source line `Drawn after Atlas Connect's guide v8 · 21.9.2026`, and the end
card `SF3D AI Lab` / `sf3d.fi`.

### Round AL, the Atlas site cut: its words (15.11.2026)

| # | Question | Decision |
|---|---|---|
| AL.1 | Captions in the muted loop | **The band, in the picture's colour**: the captions stay in the band under the picture, the band is the picture's own dark background instead of black, and the captions are larger, one line at a time, so a phone can read them. The question said about 48 px in the 1920 frame; trial 1's two-line captions were already about 46 px, so the decision's aim is met at 64 px (trial 2) |
| AL.2 | sf3d.fi's references on screen | **Named as sf3d.fi**: the node `sf3d.fi`; the foot `the decision card: sf3d.fi's own decision of 20.10.2026`; scene 7's line `that story: How the decision rooms work` (the words of the plate's own `/rooms/` button); the end card stays `SF3D AI Lab` / `sf3d.fi`, because the video and its long version are the lab's |
| AL.3 | The version on screen | **Without it**: `Drawn after Atlas Connect's guide · 21.9.2026`; the date names the guide, and no version number is on screen (adr.sws.015, LESSONS 14.11.2026) |
| AL.4 | The plate's caption and label | Caption `Why I built Atlas · 1 min`; `aria-label` `Atlas, the control plane I built for my projects, in about a minute: every AI session forgets when it closes, so I built a notebook they all share. A partner and I each have our own LLM agents, and all of them write to the same place. Click to play with sound.`; changed 29.12.2026 (BO.33, `profile-site.md`) |

**For the build round (AM):** trial 2 with AL.1 to AL.3 and the counts read again on the day of the render
(AK.1); the poster; the length (63.6 s, as A1); the encoding for the page (E.4's 4 MB); whether the plate's
body still matches the video; how the site cut's words and the band's colour land in the lab (its own words
file beside A1's, so A1 itself is unchanged).

### Trial 2 of the Atlas site cut (15.11.2026)

Built on the lab's branch `claude/a1-site-cut` with AL.1 to AL.3 and the counts read again (AK.1). In the lab:
`?variant=site` makes A1's scenes read `<file>.site.json` in place of each data file, so A1's own files stay as
published; the kit's eyebrow is optional (`"brand": null`); `final.py` takes `band_color` and
`band_caption_px` (one line at that height); `final-site.json` is the plan: 1920x1080 and a band of 120 in
`0x070b14` (the picture's `--bg`, sampled from the picture's foot as 6, 9, 20), captions at 64 px. The site
files: `scenes.context.site.json` (no eyebrow; `sf3d.fi` for the node; the foot `the decision card: sf3d.fi's
own decision of 20.10.2026`; `Drawn after Atlas Connect's guide · 21.9.2026`; `that story: How the decision
rooms work`; read dates 15.11.2026), `model-systems.site.json` (`atlas_list_systems` 15.11.2026: 25 systems,
358 modules), `model-connections.site.json` (`atlas_get_connections` 15.11.2026: 288, 28 across systems, the
same ids and 11 pairs as 29.10.2026), `calibration.site.json` (`atlas_decision_calibration`, 500 rows,
15.11.2026: 484 with a recommendation, 449 followed; 72 checked against the world, 62 held; 180 room
results, 121 confirmed). Two takes froze on the machine (14 and 4 frames) and were taken again; every take's
done mark then matched A1's within 0.1 s. Result: 1920x1200, 63.6 s, 3.8 MB with captions
(`docs/mockups/atlas/round-AM-trial2-sheet.jpg`).

**Found in the read.** A1's scene 7 pairs the rooms among the 500 newest rows (`roomResults.n`) with H1's
deviations (`h1.poikenneet`). On 29.10.2026 these counted nearly the same rooms (220 and 43); on 15.11.2026
H1 reads every closed queue row (355 rooms, 257 confirmed, 98 deviated) while the 500 rows hold 180 rooms,
so the same code would print `180 checked blind by a room · 98 disagreed`. Trial 2 takes both from the same
rows: `deviated` is 180 less the 121 confirmed, 59. And Petri's voice says that "nearly all of those
checked against what happened held": true of 29.10.2026 (108 of 111), while the read of 15.11.2026 is 62 of
72 (86 %). **Found in the plate at 375 px:** the plate's caption reaches y 143 in the video's coordinates,
and the board's `ATLAS` label sits at y 116 to 143 in scenes 4 to 6 (and touches it at y 136 in scenes 2
and 3), so on a phone the caption covers it.

### Round AM, the Atlas site cut: the record, the phone and the file (15.11.2026)

| # | Question | Decision |
|---|---|---|
| AM.1 | Petri's voice and the read of 15.11.2026 (scene 7 says "nearly all of those checked against what happened held"; 62 of 72 held) | **Block 7 voiced again** with today's counts on screen. Proposal taken: `The notebook counts itself. Of the last five hundred decisions, most followed the advice, and most of those checked against what happened held.` Petri makes the block in his own voice (ElevenLabs); it is spliced into the track of 29.10.2026 in place of the old block 7 and aligned again |
| AM.2 | The rooms' line in scene 7 | **From the same rows**: `180 checked blind by a room · 59 disagreed`, both counts from the 500 newest rows (180 rooms, 121 confirmed), under the scene's own source line |
| AM.3 | The plate's caption over the board's label on a phone | **The board's label out of the site cut** (as AJ.2 for MasterForge's eyebrow): the plate's caption and the voice name Atlas. Done the same day: the kit hides an empty board label, `scenes.context.site.json` has `"atlas_label": ""`, scenes 2 to 6 taken again |
| AM.4 | The file and the poster | **1280x800 at CRF 22** (about 2 MB; the captions 43 px), the poster the frame at 29.5 s as A1's (two people, their AIs, the struck line between them) |

**Next:** Petri's block 7 (save it as `media/atlas-explainer-site/audio/block7.mp3` in the lab's main
checkout); then the splice, `align.py`, scene 7 taken again on the new moments, the final, the 1280x800 file and its
poster, the plate built on this branch's page with AL.4's caption and label (the build round reads the plate's
body against the video), the lab's records and its pull request for the variant and the band options.

### Round AN, the Atlas site cut: the plate as built (15.11.2026)

Built after Petri's block 07 arrived (his own voice, 9.04 s): spliced into his track of 29.10.2026 in place of the old
block 07 (46.72 to 55.12 s) with -0.14 dB to match its -24.92 LUFS, aligned again (every block found, fit cost 0.22),
scene 7 taken again at `at=5.5` (his pause after "the advice" falls 0.24 s later) and the final made: 63.8 s. The page's
file `media/atlas-explainer.mp4` (1280x800, CRF 22, AAC 128k, faststart, 2.12 MB) and its poster
`media/atlas-explainer-poster.jpg` (29.5 s). Every readable text in the final read against the page's rules (LESSONS
14.11.2026): no version number, no employer's name, every count dated `read 15.11.2026`. Shown with
`docs/mockups/atlas/round-AN-plate-1440.jpg`, `round-AN-plate-375.jpg` and `round-AN-final-sheet.jpg`.

| # | Question | Decision |
|---|---|---|
| AN.1 | The plate as built | **As built**: the dark 16:10 frame, the video muted while in view with its captions in the band, the ▶ in the middle, a click plays from the start with sound and adds ` · sound on`, a second mutes; caption `Why I built Atlas · 1 min`, the poster at 29.5 s, the `Access-protected` pill kept; the drawing, its script and the unused `.atlas` styles removed |
| AN.2 | The plate's body against the video | **Unchanged**: the text and the video tell the same thing from two sides (what waits on whom, decisions, partners, the phone); the video shows the mechanism, the text the reach (the library, ideas validated) |
| AN.3 | The lab's part | **The lab's pull request now**: Sunrisesoftware-app/sf3d-ai-lab PR #50 (the variant, the optional eyebrow and board label, the band's colour and one-line captions, the site cut's files and records); A1 itself unchanged; merged by Petri |
| AN.4 | Publishing | **A pull request now**, the Cloudflare preview looked at at 1440 and 375 px before the merge, merged on Petri's word |

### How PR I was built (15.11.2026)

- **The plate.** `<figure class="frame" data-live="atlas">` with its canvas became `<figure class="frame video dark">`
  with the video, the caption AL.4, the ▶ and the `Access-protected` pill; `aria-label` AL.4. The click-to-sound
  script of PR H serves it unchanged. `sketches.atlas` and `ATLAS_COLS` went, and so did the `.atlas` styles of the
  first schematic (unused since the board replaced it on 20.9.2026) with their `flow` and `breathe` keyframes; `pulse`
  stays for the cryo button.
- **Checked locally:** Edge at 1440 px and at 375 px with device emulation: the video plays muted in view (1280x800,
  63.8 s), a click plays it from the start with sound and adds ` · sound on`, a second click mutes; `scrollWidth` 375
  on the phone; the caption ends above the scenes' content at both widths; no console errors. `check-site` green over
  five pages, 41 local files.

### Round AO, the Somnus video: what it tells (15.11.2026)

Petri said "Aloitetaan Somnus". Read before the round: Somnus's `somnus.KUVAUS` v16 (9.11.2026), its live machine state
and card queue (`atlas_get_konetila`, `atlas_korttijono_lue`, 15.11.2026), its repository (`origin/main` `19d8bb5`,
14.11.2026: BUILD_INFO, TOPOLOGIA, architecture, roadmap, BACKLOG, CHANGELOG) and every sibling repository that calls it
(GitHub Actions runs, AvoQ's evidence, MasterForge's and SpectralForge's records). The fact list with its sources is the
lab's `video/somnus-explainer/sources.md` (branch `claude/b1-somnus-explainer`). Against Petri's four examples of AK.3:
the checks run (Atlas's CI and its security scan of three products on Somnus's runner, last 15.11.2026; AvoQ borrows the
R9700 for its checks by hand, last 13.11), but only for Atlas, not the family's repositories; the audio work is past
(stem separation and analysis for the Suno V6 study in September 2026 became a step of MasterForge's server chain,
which runs on another server; music generation parked 8.10); the language factory runs today and trains a small model,
nothing published; the research on local models runs (the probe track). Not "always on": the box works 08 to 22 and is
off at night since 31.10.2026. The second machine (two RX 6900 XT) is planned and has not arrived; "three servers" has
no document.

| # | Question | Decision |
|---|---|---|
| AO.1 | The core sentence | **The working machine and the instrument**: `Somnus is the computer in the next room that does the heavy work for my projects: it runs their checks, writes Finnish training material, and is the instrument I test small AI models with.` |
| AO.2 | The audio | **In the past tense**, one sentence, dated on screen (September 2026): `Its audio research became part of how MasterForge prepares a track.` |
| AO.3 | The hours | **The working day 08 to 22** shown, the night dark; no "always on". The plate's three "always on" (caption, tag, body) are corrected in B1's build round, and the lab gets a row for its About page's "running around the clock" |
| AO.4 | The second machine | **Planned**: `A second machine is planned beside it, with two more graphics cards.`, on screen `Planned · November 2026`; "three" left out until it is decided |

**Next:** the lab's storyboard and narration v0 (`video/somnus-explainer/`) for Petri's sign-off in round AP.

### Round AP, the Somnus video: the storyboard (15.11.2026)

Shown with the lab's `video/somnus-explainer/storyboard.md` and `narration.md` v0 (branch `claude/b1-somnus-explainer`,
`a35abd9`): eight scenes, 59 s, 176 words, the core sentence AO.1 in scenes 1 and 2, the queue and the working day in
scene 3, the checks in 4, the language factory in the middle (5), the research instrument in 6, the audio as the past in
7 (AO.2), the second machine as a plan in 8 (AO.4).

| # | Question | Decision |
|---|---|---|
| AP.1 | The storyboard and narration v0 | **Signed off, build it** ("Hyväksyn, rakenna"), the narration as written |
| AP.2 | A metaphor | **None**: the machine is shown as it is, and the core sentence carries it |
| AP.3 | What scene 3 animates | **The queue and a lease**: jobs wait in the queue, and a card can also be leased by hand; one card each; source line `The card queue and its leases · read 15.11.2026` |
| AP.4 | The order of the frames | **Both together**: the same takes and voice make the lab note's 16:9 and the site's 16:10 cut with its caption band on the same day |

**Next:** the build in the lab: the kit's new `machine` part, the scenes, the takes, the guide cut for Petri's picture
lock, then his voice, the finals, the site cut and the plate (with AO.3's corrections of the plate's text).

### Round AQ, the Somnus video: the guide cut and the picture lock (15.11.2026)

Built in the lab on the explainer kit (branch `claude/b1-somnus-explainer`, `e6055c9`; it merges the open lab PR #50 for
the band options): the kit's new `machine`, `dayStrip` and `job` parts, the eight scenes, eight takes (150 to 511 frames
each, none frozen), a guide track in Windows' voice (76.4 s, fit cost 0.31) and both guide cuts, 69.4 s: the lab note's
16:9 and the site's 1920x1200 with its caption band. The frames read: every word inside the frame, the plate's corners
empty, no number outside the data file, no cost or address. Shown with
`docs/mockups/somnus/round-AQ-guide-site-sheet.jpg` and the site cut itself. With Petri's voice A1 ran 0.85 of its guide
cut, so B1 is expected near 59 s.

| # | Question | Decision |
|---|---|---|
| AQ.1 | Scene 3's cards (the guide cut put a queued job on the 7900 XT, which runs only Laya since 13.11) | **Laya on the 7900 XT**: it shows its standing work, the R9700 takes the queued job and is then leased by hand, `held by: me`, as on 15.11.2026 |
| AQ.2 | Fixes before the voice | **All three**: scene 7's stems off the dimmed card labels, scene 8's boxes at full size, scene 3 less dense (the lease only after the queued job has settled) |
| AQ.3 | Two deviations from the storyboard | **Accepted**: the checks' ticks are blue (the lab's palette has no added colours), and the three scanned products are unnamed shield tiles without a pass or fail mark (two legs of the scan failed on their approved baseline on 15.11) |
| AQ.4 | The picture lock | **Locked with the fixes**; Petri makes his voice from the eight blocks of `narration.md` v0 in ElevenLabs, saved as `media/somnus-explainer/audio/narration.mp3` in the lab's main checkout |

### Round AR, the Somnus video: the voice, the length and the plate's words (15.11.2026)

Petri's track (his own voice through Magnific and ElevenLabs V3, the eight blocks as written; 67.76 s) aligned at
-35 dB (fit cost 0.18, 3.52 words a speech second; at the default -40 dB seven blocks started on a click and 0.2 to
0.5 s of silence), the takes recorded again on his moments, both finals made: 67.1 s, 56.3 s of it speech, the picture
outlasting the speech by 5.2 s in all (most in scene 3, the night falling, and scene 8, the end card). Shown with the
site final itself and `docs/mockups/somnus/round-AR-final-site-sheet.jpg`.

| # | Question | Decision |
|---|---|---|
| AR.1 | The length (the rule is at most 60 s) | **67 s accepted**, the picture and the voice as they are, as A1's exception (the lab's D-51) |
| AR.2 | The poster | **Scene 2, the three lanes**: the machine with its two cards and `checks`, `training material`, `tests of small models` (18.5 s) |
| AR.3 | The plate's caption and label | Caption `What Somnus does · 1 min`; `aria-label` `Somnus in about a minute: the computer in the next room that does the heavy work for my projects. It runs their checks, writes Finnish training material, and is the instrument I test small AI models with. Click to play with sound.` |
| AR.4 | The plate's text (AO.3) | Tag `The local AI server in the next room: the heavy work of my projects, and an instrument for small models.`; body `Somnus runs on a machine at home: two AMD graphics cards and local models, at work from eight in the morning to ten at night. It runs the checks of my workspace and the security scans of my products, writes Finnish training material in its language factory, and is the instrument I test small models with. In September 2026 its audio research became part of how MasterForge prepares a track.`; the spec `Three-tier funnel · local first` becomes `Checks · training material · research`, the other two stay |

### How PR J was built (15.11.2026)

- **The file.** The site final (1920x1200, the caption band in the picture's colour) encoded 1280x800, CRF 22, AAC
  128k, faststart: `media/somnus-explainer.mp4` (2.34 MB), poster `media/somnus-explainer-poster.jpg` at 18.5 s.
- **The plate.** `<figure class="frame" data-live="somnus">` with its canvas became `<figure class="frame video dark">`
  with the video, the caption AR.3, the ▶ and the `Visit ↗` pill to sf3d.fi; the tag, body and spec AR.4; the status
  line unchanged (it matches `docs/facts.json`). Both `sketches.somnus` (the formulae box and the rack panel) and
  `SOMNUS_TASKS` went. Every plate in §02 is now a video; no drawn instrument is left on the front page's plates.
- **Checked locally:** headless Edge at 1440 px and at 375 px with device emulation: the video plays muted in view,
  `scrollWidth` 375 on the phone, no page errors; at phone width the plate's caption ends just above the box's own
  `SOMNUS` label (`docs/mockups/somnus/round-AR-plate-1440.jpg`, `round-AR-plate-375.jpg`). `check-site` green over five
  pages with the facts check.

### Round AS, the captioned videos and the scroll parallax (17.11.2026)

Petri's screenshot of the live front page (a desktop browser, full window): the Atlas plate's caption `way of working
with another person: both use AI,` cut by the plate's bottom edge. Measured against the file's frame at 44 s: the
picture was drawn about 6 % larger than its plate (the two figures 381 px apart where the plate's width gives 360 px).
The cause is the scroll parallax in the front page's script, which sets `translateY(c * 22px) scale(1.06)` on every
plate's video: the scale alone cuts 24 of the video's 800 rows at rest, the move up to 11 px more, and the explainer
videos' captions end on row 784. The Somnus video has the same band and is cut the same way.

| # | Question | Decision |
|---|---|---|
| AS.1 | How the cut captions are fixed | **The parallax off for the captioned videos only**: the Atlas and Somnus plates carry `data-captioned` and the parallax skips them, so their pictures are shown whole and still; MasterForge and Luviamo keep the parallax (Petri chose this over the recommendation, the parallax off on every video plate) |

### How PR K was built (17.11.2026)

- **The page.** `data-captioned` on the Somnus and Atlas `<figure class="frame video dark">`; the script's `frames`
  list is `.frame:not([data-captioned])`, with a comment naming this round. No other change; the reveal of the plates
  is unchanged.
- **Checked locally** in the in-app browser with motion on: Atlas and Somnus carry no transform at any scroll
  position, MasterForge's video still gets `translateY(...) scale(1.06)`; the Atlas plate below the middle of the
  window at 44 s shows the caption whole and both figures inside the plate; at 375 px `scrollWidth` 375 and no console
  errors.

### Rounds AT to AV, the live checks of 15.11.2026 (17.11.2026)

The findings of `BUILD_INFO.live_checks_2026_11_15` (Lighthouse 13.6.0 and the Nu validator) checked again on main
8f8d96c before the round: every one still holds. A fresh mobile Lighthouse run on the live front page the same day:
performance 85, LCP 4.2 s (time to first byte 59 ms, the lede's render delay 1 433 ms), the Google Fonts stylesheet
blocking 766 ms, CLS 0. A contrast scan of the front page's text against its real backgrounds found more than
Lighthouse listed: `--sun-deep` #C57A2C (3.16:1 on the base) fails on about 34 texts under 24 px, the product tags
(17 px), the warm phrases, the §03 links and the kicker among them; `--text-meta` #8B96A0 (2.81:1) on about 30.
Comparison images: `docs/mockups/contrast/round-AU-hero-now-left-proposal-right.jpg` and
`round-AU-plate-now-left-proposal-right.jpg`.

| # | Question | Decision |
|---|---|---|
| AT.1 | The SVG favicon's data URI (26 spaces, the Nu validator's one error on each page) | **Spaces encoded as `%20`** on all five pages; the icon looks the same |
| AT.2 | The front page has no `<main>` | **`<main>` added** around the sections between the navigation and the footer, as on the sub-pages |
| AT.3 | The §03 drawers are `<article>` without a heading | **`<h3><button class="drawer-head">`**, the W3C accordion pattern; the heading's own style reset so the look stays |
| AT.4 | Without JavaScript every `[data-reveal]` and plate stays at opacity 0 | **A `js` class on `<html>`**, set by one line in `<head>`; the hiding applies only under `.js`, on all five pages |
| AU.1 | `--text-meta` | **#66717B** (4.65:1 on the base, 4.91:1 on the paper), the same blue grey darker |
| AU.2 | `--sun-deep` on text | **A text shade `--sun-ink` #9E5F1E** (4.77:1) for text under 24 px; the lines, marks and the large display text keep #C57A2C (adr.sws.024) |
| AU.3 | The hero lede's fade (LCP) | **The lede without the fade**, shown from the first paint; the title and the rest of the hero keep theirs |
| AU.4 | The Google Fonts stylesheet (render-blocking) | **Self-hosted**: the three families' woff2 files from Google Fonts (OFL) under `fonts/`, `@font-face` in each page and the latin files preloaded (adr.sws.025); Petri gave the download in this answer |
| AV.1 | Images served larger than shown | **`srcset` with smaller WebP widths** made from the same sources, for the /rooms/ poster, the ReviewGlass mockup, HomeTeam's screens and the portrait |
| AV.2 | The front page's mobile CLS 0.13 of 15.11 (0 on 17.11) | **Measured again after this pull request**; the font swap was the likeliest cause and goes with AU.4 |

### How PR M was built (17.11.2026)

- **AT.** The favicon's data URI with `%20` on the five pages; `<main id="main">` around the hero and the sections
  through §06 on the front page, the skip link to `#main`; the eight drawer heads as `<h3 class="drawer-h"><button>`,
  the heading reset with `all:unset;display:block`; a `<script>` in each `<head>` that sets `js` on `<html>`, and
  `[data-reveal]`, the plates and the headings' words hidden only under `.js`. Without scripts (a sandboxed frame)
  the front page hid 79 of 79 such elements before and none after; the sub-pages none.
- **AU.** `--text-meta` #66717B and `--sun-ink` #9E5F1E on the five pages and `404.html` (adr.sws.024); the lede
  without the fade on all five pages, since /rooms/' largest paint was the same lede (15.11); the fonts under
  `fonts/` with their OFL texts, `@font-face` inline and three preloads, `_headers` for `/fonts/*` (adr.sws.025).
- **AV.1.** `docs/mockups/srcset-variants.py` makes the smaller files from the largest the site has, under new
  names: HomeTeam's five screens at 360 px, the ReviewGlass mockup at 820 and 1240 px (on /reviewglass/ and in the
  §03 drawer), the portrait at 640 px (and its srcset descriptor corrected from 880w to the file's 798w). A video
  poster has no srcset, so /rooms/ takes smaller posters by name instead: `rooms-en-poster-1280.jpg` and
  `rooms-en-916-poster-720.jpg`; the structured data keeps the full poster.
- **check-site** follows srcset entries, `data-poster`, CSS `url()` and `fonts/` (84 references now, 43 before),
  with a self-test of strings that must and must not be found; a missing srcset file and a missing font fail it.
- **Measured locally** (Lighthouse 13.6.0, mobile, the local server without compression): accessibility 100 on
  the five pages, no render-blocking request, FCP 1.2 s on the front page. The front page's largest paint is now
  the portrait, whose own fade (`.15s` delay, `.9s`) holds it: LCP 3.6 s there, 0.8 to 2.3 s on the sub-pages.
  Not decided in these rounds; put to Petri as the next question.

### Round AW, the front page's largest paint (17.11.2026)

Petri asked to continue with the portrait's fade, which PR M's measurement had named the remaining lever. Measured
before the round (Lighthouse 13.6.0, mobile, three runs each on a local server that compresses as Cloudflare does):
the page as it is 3.3 s (median), the portrait without its fade 3.3 s, the four §02 video posters left out 2.25 s,
and the posters with JetBrains Mono's preload left out 0.9 s. The fade was not the cause: on the simulated 1.5 Mbit/s
line about 400 kB arrive before the largest paint, 188 kB of them the posters of plates far below the first screen.
With the fade kept Chrome does not count the portrait, and the lede (0.9 s) is reported; without it the portrait
counts (2.1 s). Both are under 2.5 s.

| # | Question | Decision |
|---|---|---|
| AW.1 | The §02 video posters, fetched with the first screen | **Fetched when the plate comes near**: `data-poster`, set by the plates' script when the plate is within 800 px (at once with `?static` or without IntersectionObserver); without JavaScript a plate shows its background colour |
| AW.2 | JetBrains Mono's preload | **Left out** on the front page; the font still loads when the CSS asks for it. The sub-pages keep theirs (their largest paint is 0.9 s) |
| AW.3 | The portrait's fade | **Kept**, as it is |

Built on this branch (PR N) and measured the same way: largest paint 0.88 to 0.93 s, performance 100, accessibility
100, CLS 0 in three runs, no poster fetched with the first screen; in the browser each poster is fetched when its
plate comes near and the videos play as before.

### Round AX, the portrait's box (17.11.2026)

PR N live (#39, d9a222f, 18:57:30Z) and measured live three times (Lighthouse 13.6.0, mobile): two runs at performance
100, LCP 1.1 s, CLS 0, one at 91 with LCP 2.6 s and CLS 0.141 on `section#connection`, as the 0.13 of 15.11. The run's
filmstrip shows the cause: at 375 ms the portrait is missing and §01's mark is already on the screen; at 750 ms the
portrait arrives and pushes §01 about 400 px down. The portrait's figure has no width of its own (`justify-self:center`
shrinks it to its content), and an `<img>` without `width` and `height` has no size while it loads, so the box is
empty until the image arrives. Once it has arrived, or failed and shows its alt text, the box is 320 by 439 on a
phone. Not the font swap, which PR M's record named the likeliest cause (it moves §01 by 36 px, below the screen).

| # | Question | Decision |
|---|---|---|
| AX.1 | The portrait's box while the image loads | **`width:100%` on `.portrait`** (its max-width 440 px, 320 px on a phone, unchanged); the box is reserved from the first layout. The final layout measured the same at 412, 768, 1024 and 1440 px (position, size, §01's offset) |

### Round AZ, section 04: the CASSINI entry, the pictures and a correction (6.12.2026)

Asked after Petri gave the result's address, his pictures and his word on names and permissions, with the
mockup `docs/mockups/flow-5.html` open beside the boxes (the timeline of V7, adr.sws.026). What was checked
is under section A2 above. Petri chose the recommended option in all four.

| # | Question | Decision |
|---|---|---|
| AZ.1 | The CASSINI entry's heading (4.14) | **`GridGuard, second place at the CASSINI Hackathon in Finland`**: the product and the result, and only what the organiser's page confirms. Not chosen: the result alone; the result with Fingrid's challenge in the heading |
| AZ.2 | The CASSINI entry's body (4.15) | **with the sentence on Fingrid's challenge and with the three names**, as written in 4.15. The sentence's source is Petri's word; the organiser's page names no winner per challenge. Not chosen: without the sentence; without the names |
| AZ.3 | The pictures of the three entries (4.17 to 4.19) | **all five**, as in the mockup: the team and the GridGuard still for CASSINI, the certificate for Since AI, the As Prescribed title frame and the certificate for AMD ACT III; each opens larger on a click |
| AZ.4 | The live page's sentence on As Prescribed (4.20, 4.21) | **corrected now, with a link to the demo**: `Synthetic data only. The code is public, and so is the demo.` and the pill `Try the demo ↗` to `https://asprescribed.sunrisesoftware.app`. Not chosen: the pill to the repository; no link |

AZ.4 is the only one of these on the page today: it was built into `index.html` the same day (the sentence, the
pill, the revision date 6 Dec 2026). AZ.1 to AZ.3 land with V7's timeline. Not asked and still proposals: the
entry's date and event line (4.12, 4.13), its pill to the GridGuard demo (4.16), the event lines of entries 1 and
2 (4.22), and the pictures' alt texts, which are in the mockup.

### Rounds BD to BF, section 03: the wordings the fact reading put in doubt (6.12.2026)

Asked in the session that built the carousel, right after it went live (PR #49), in their own pull request as
decided in round BB.4. The items and what was read are in section A4 above. Petri chose the recommended option
in all eleven boxes. Each box showed the wording as it stood, what the product's own repository or live site
says today, and the proposals verbatim.

| # | Question | Decision |
|---|---|---|
| BD.1 | Salpa Defence, the one-liner (3.47) | **`Local AI for companies whose material cannot leave the building.`** Not chosen: the same with the word appliance kept; as it was |
| BD.2 | Salpa Defence, the paragraph's first sentence (3.48) | **`Meant for smaller companies; a defence subcontractor is the strictest case.`** Not chosen: the sentence left out; as it was |
| BD.3 | Salpa Defence, the paragraph's last sentence (3.49) | **`Sales demo in production since July 2026. The product's final form is not decided.`** Not chosen: the month and a sentence on the first demo unit; the month alone; as it was |
| BD.4 | Salpa Defence, the second fact (3.50) | **`Nothing leaves unchecked`** Not chosen: `The working side has no internet`; as it was |
| BE.1 | TilastoSilta, the count of sources in three places (3.51) | **without a count**: `Free visualisation of Finland's official statistics and Eurostat's EU comparisons.`, `Semantic search over the official sources, ...`, `Official sources and Eurostat`. A wording without a count stays true when the site's next version replaces the one the link serves. Not chosen: seven, as the linked site has today; as it was |
| BE.2 | TilastoSilta, the export formats (3.52) | **`PNG, CSV and Excel export`**, what the linked site offers. Not chosen: as it was |
| BE.3 | Virustutka, the sentence on the light (3.53) | **`The light was redefined in September 2026 from a backtest over three seasons.`** Not chosen: without a count; as it was |
| BE.4 | SpectralForge, the count of repair stages (3.54) | **kept**: `Four repair stages ...` and `Four-stage repair pipeline`. No document states the count, and the card's own picture shows four stages switched on. Not chosen: a wording without the count |
| BF.1 | HomeTeam, the sentence on signing in (3.55) | **`Adults sign in through an email sent to their address; ...`** Not chosen: `with a link or a code`; as it was |
| BF.2 | HomeTeam, the first fact (3.56) | **`Installable on a phone, a tablet or a computer`** Not chosen: `Installable web app, no app store`; as it was |
| BF.3 | Salpa Defence, the profile README's row (3.57) | **the card's words**: `Local AI for companies whose material cannot leave the building. Sales demo in production since July 2026. The product's final form is not decided.` Not chosen: the second sentence alone; as it was for now |

Built into `index.html` and `docs/facts.json` the same day. Not asked: Salpa's state tag `venture` (kept, the
scale's word for a venture that is not a product yet) and SpectralForge's `codec-damaged`, which the reading
found to hold in the narrow sense the product's documents give it.

### Round BG, section 04: what the timeline still had as proposals (6.12.2026)

Asked when the timeline was built into `index.html` (branch `claude/v7-timeline`), with captures of the built
section at 1440 and 375 px beside the boxes. These four were shown in the mockup during round AZ and not asked
then. Petri chose the recommended option in all four. The boxes carried the labels BD.1 to BD.4: the letter was
read from `origin` and its open branches first, but the session deciding the §03 wordings at the same time had not
pushed yet, and its rounds BD to BF (above) reached `main` first. The record uses BG (LESSONS 6.12.2026).

| # | Question | Decision |
|---|---|---|
| BG.1 | The CASSINI entry's date (4.12) | **`29 Nov 2026`**, the day of the result, as the other two entries carry the last day of their event. Not chosen: `27 to 29 Nov 2026` |
| BG.2 | The event lines above the three headings (4.13, 4.22) | **as proposed**: `12th CASSINI Hackathon · Espoo`, `Since AI 2026 · Turku`, `AMD Developer Hackathon ACT III`. The edition and the place are from the organiser's page (read 6.12.2026). Not chosen: no event lines |
| BG.3 | The CASSINI entry's link (4.16) | **the pill `Try the demo ↗` to `https://gridguard.sunrisesoftware.app`**. Not chosen: a pill to the organiser's result page; no link |
| BG.4 | The five pictures' alt texts (4.23) | **the team's alt names the team** (my proposal, chosen): `The GridGuard team: four men wearing event lanyards, side by side in front of the organiser's backdrop`; the other four as in the mockup. Not chosen: all five as in the mockup |

With these every text of the timeline is decided (items 4.1 to 4.23).
