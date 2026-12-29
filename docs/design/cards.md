# The card sites against the profile: round BQ (session 16, 29.12.2026)

innovasystems.fi was read against the profile facts (adr.sws.027, adr.sws.028) and the shared glossary. The card's source
is in another repository, so all but BQ.1 are changed there: this file is the list, and the answers are recorded under it
as they are taken. The facts and the check are adr.sws.030.

A text under **Proposals** is a proposal, shown verbatim, and becomes a text only when Petri chooses it.

## What was read (29.12.2026)

| What | How | Found |
|---|---|---|
| https://innovasystems.fi/ and https://innovasystems.fi/en/ | fetched and read in full, text and `<head>` | both 200 |
| The source folder in the card's own repository | `origin/main` `f29b452`, read only | the same as the live pages, but for the e-mail addresses, which Cloudflare hides in the served text |
| `/sitemap.xml`, `/llms.txt`, `/favicon.ico` and a made-up address | fetched | each answers 200 with the Finnish front page, so none of them exists |
| `/robots.txt` | fetched and compared with the source | Cloudflare adds a block of its own in front of the card's own rules (BQ.7) |
| https://luviamo.app/ and `/en/` | fetched | the footer says `© 2026 Innovasystems Oy` |
| `GUIDE-ATLAS-ALAN-TERMIT` | version 4, the newest | see below |

## What agrees

- **The person's name** is the same everywhere.
- **The founding year:** the card states none, neither for its own company nor for Sunrise Software. Nothing disagrees.
- **The glossary:** the card uses none of its concepts, in either language. `scripts/terms.mjs` finds nothing on the English
  page. `Workspace` stands in the glossary only as `team workspace`, which is another thing than the card's `marketing
  workspace`.
- **Withdrawn words, placings, the leading sentence:** none on the card.

## Where they differ

Each item says what stands now, the choices word for word, what the answer changes, and where the change is made. "The
card's repository" is `Sunrisesoftware-app/Luviamo`, folder `innovasystems/`: a change there is deployed by hand, and the facts
here follow in the same session.

### BQ.1 Whose product Luviamo is

**Decided 29.12.2026: the publisher is Innovasystems Oy.** The structured data says only what the page says (adr.sws.019), so
the Luviamo plate names the company too, in the words of **BQ.1b** below. The change was made in this repository the same day.

- **Card:** `Our first product is Luviamo` (en), `Ensimmäinen tuotteemme on Luviamo` (fi), and `brand` in the structured data.
  luviamo.app's footer names the same company.
- **This site, before the change, in two places of the structured data:**
  - `index.html:84`, Luviamo's publisher is Sunrise Software Oy: `"publisher": { "@id": "https://sunrisesoftware.app/#org" }`
  - `index.html:56`, Sunrise Software Oy's own `sameAs` has `"https://luviamo.app/"`, which says that the address is that company's
- **Where the change is made:** this repository.
- **The structured data that follows from the decision:**
  - `"publisher": { "@type": "Organization", "name": "Innovasystems Oy", "url": "https://innovasystems.fi/" }`
  - `"https://luviamo.app/"` leaves the `sameAs` of Sunrise Software Oy (confirmed by Petri with BQ.1b).
  - `author` stays Petri.

#### BQ.1b The words on the Luviamo plate

**Decided 29.12.2026: A.**

- **Before** (`index.html:777`): `Ideate, plan, produce, publish, track: one platform that learns the brand voice and carries it through the whole lifecycle, publishing to Facebook, Instagram and newsletters. Built for Nordic small businesses.`
- **What the answer changes:** the plate's last sentence, or its button row. Nothing else on the page.
- **Proposals:**
  - **A (recommended):** the last sentence becomes `Built for Nordic small businesses and published by Innovasystems Oy.`
  - **B:** a sentence is added to the end: `It is published by Innovasystems Oy, a company I co-founded.` It says how Petri belongs
    to the company, which A leaves out. At 1280 px the last line breaks as `co-` and `founded.`
  - **C:** the text stays, and a quiet label comes beside the button, as on the Atlas plate: `Published by Innovasystems Oy`
- **Measured in copies of the page** (29.12.2026; the plates' text heights in px, and whether the stage of section 02 is on):

  | Window | Before | A | B | C | Stage |
  |---|---|---|---|---|---|
  | 1024 x 700 | 320 | 320 | 343 | 340 | off in all four, as today |
  | 1024 x 720, 1024 x 768 | 316 | 339 | 339 | 336 | on in all four |
  | 1280 x 700, 720 and 768 | 325 | 325 | 347 | 345 | on in all four |
  | 1366 and 1440 x 700, 720 and 768 | 326 | 326 | 348 | 346 | on in all four |

  The Atlas plate is the tallest (488 to 505 px) and sets the limit, so none of the three moves the stage. At 390 px nothing runs
  over the side. `check-site` passes with each.
- **Goes with the change:** `docs/design/copy-v3.md` row 2.23, `docs/SEED-v5.3.0.md:404` and `:406`, and a note in adr.sws.019, whose
  text says that every product's publisher is the site's own Organization. The README's and LinkedIn's Luviamo rows name no
  publisher in `docs/facts.json`, so nothing follows there from this repository.

### BQ.2 Petri's role on the card

**Decided 29.12.2026: A, as it is.** The difference from the profile's title is intended.

- **Now:** `Founder · development, technology and data protection` (en), `Perustaja · kehitys, teknologia ja tietosuoja` (fi).
  The profile's title is `Full-stack AI Developer`, and `Founder` leads nowhere on the site and on GitHub (adr.sws.027). That
  decision was made for the site, GitHub and LinkedIn; it does not mention this card.
- **What the answer changes:** Petri's line in the founders' section, in both languages.
- **Where the change is made:** the card's repository, and the role in `docs/facts.json`.
- **Proposals:**
  - **A (recommended):** as it is. The line says how the two founders divide the work, and the other founder's line has the same
    form.
  - **B:** `Full-stack AI Developer · founder, development, technology and data protection` (en),
    `Full-stack AI Developer · perustaja, kehitys, teknologia ja tietosuoja` (fi). The title in English in both, as it has no decided
    Finnish form. The two founders' lines are then of different form.

### BQ.3 The person in the structured data

- **Now:** the `founder` entry for Petri has a name and an e-mail address. Nothing ties it to the Person of this site,
  `https://sunrisesoftware.app/#petri`.
- **What the answer changes:** whether a machine can tell that the two are one person. Nothing visible changes.
- **Where the change is made:** the card's repository.
- **Proposals:**
  - **A (recommended):** two fields are added: `"@id": "https://sunrisesoftware.app/#petri", "url": "https://sunrisesoftware.app/"`
  - **B:** three fields are added: `"@id": "https://sunrisesoftware.app/#petri", "url": "https://sunrisesoftware.app/", "jobTitle": "Full-stack AI Developer"`.
    Fitted only with BQ.2 B. BQ.2 was decided A, so with this the card would give him two roles.
  - **C:** as it is.

### BQ.4 What Luviamo is called on the card

**Decided 29.12.2026: A, as it is.** The different words for the product are intended.

- **Now:** `Our first product is Luviamo, a marketing workspace for small and mid-sized businesses.` (en),
  `Ensimmäinen tuotteemme on Luviamo, markkinoinnin työtila pienille ja keskisuurille yrityksille.` (fi). The README's table says
  `Marketing lifecycle platform for Nordic SMBs`, the plate on this site `one platform` and `Built for Nordic small businesses`, and
  luviamo.app `one application`.
- **What the answer changes:** the word for the kind of product in the card's opening.
- **Where the change is made:** the card's repository.
- **Proposals:**
  - **A (recommended):** as it is. The surfaces say the same thing in different words, and further down the card uses
    luviamo.app's own sentence.
  - **B:** `Our first product is Luviamo, a marketing lifecycle platform for small and mid-sized businesses.` (en),
    `Ensimmäinen tuotteemme on Luviamo, markkinoinnin koko elinkaaren alusta pienille ja keskisuurille yrityksille.` (fi)

### BQ.5 The English page has no structured data

- **Now:** the Organization block stands on the Finnish page only. On this site every page has its own.
- **What the answer changes:** whether a machine that reads only the English page gets the company, its founders and its product
  as data. Nothing visible changes.
- **Where the change is made:** the card's repository, and `structured_data` in `docs/facts.json`.
- **Proposals:**
  - **A (recommended):** the Finnish page's block, unchanged, on the English page too. With BQ.3's answer in both.
  - **B:** as it is.

### BQ.6 Addresses that do not exist answer with the front page

**Decided 29.12.2026: A, the three files.** Not done: it is a task for the card's own repository, see below.

- **Now:** every unknown address gives the Finnish front page with status 200, `/favicon.ico` and `/sitemap.xml` included. This
  site had the same fault and corrected it (adr.sws.017).
- **What the answer changes:** a search engine reads such answers as pages of their own, and a program that asks for the icon by
  name gets a web page. For a visitor, a mistyped address would say so.
- **Where the change is made:** the card's repository.
- **Proposals:**
  - **A (recommended):** three files. `404.html` in both languages, in the card's own style: the heading
    `Sivua ei löydy. Page not found.`, the text `Tässä osoitteessa ei ole mitään. There is nothing at this address.`, the links
    `Etusivulle` and `Front page in English`. `sitemap.xml` with the card's two addresses. `favicon.ico` drawn from the icon the
    card has.
  - **B:** `404.html` alone, with the same words. The wrong answers are corrected, and the two files are still missing.
  - **C:** as it is.

### BQ.7 AI crawlers are turned away

**Decided 29.12.2026: the block goes.** It is a setting of the domain in Cloudflare, so Petri makes the change in its control
panel, and no file changes. The result is read afterwards with `check-site --cards`.

- **Card, now:** Cloudflare adds a managed block to `/robots.txt`: `search=yes, ai-train=no, use=reference`, and `Disallow: /` for
  crawlers by name, `ClaudeBot`, `GPTBot`, `CCBot` and `Google-Extended` among them. The card's own rules after it allow
  everything. Googlebot and Bingbot are not in the list; `Baiduspider` and `PetalBot`, which are search crawlers, are. The
  fetchers assistants use for a live question are not in it (`ChatGPT-User`, `Claude-User`, `PerplexityBot`).
- **This site:** no such block; every crawler may read the pages.
- **After the change:** `/robots.txt` is read, `ai_crawlers` in `docs/facts.json` turns from `blocked` to `allowed`, and `--cards`
  passes again (adr.sws.030).

### BQ.8 No picture when the card is shared

- **Now:** a shared link has a title and a description, no picture (`og:image`). On this site every page has one.
- **What the answer changes:** how a shared link looks in LinkedIn or a chat.
- **Where the change is made:** the card's repository; the picture is drawn and looked at first.
- **Proposals:**
  - **A (recommended):** as it is, until the card's look is worked on for another reason.
  - **B:** a picture for each language, 1200 x 630, in the card's own colours and typeface: `Innovasystems Oy` and the page's own
    heading, `Ideoista toimiviksi järjestelmiksi.` (fi) or `From ideas to working systems.` (en).

## Read, and no question

- The e-mail addresses are hidden from collectors in the page's text, but stand in plain form in its structured data. The hiding
  therefore does little. This concerns the card's own upkeep, not the profile.

## The order of the questions

Two boxes. **First**, answered 29.12.2026: BQ.1b (with the `sameAs` line), BQ.2, BQ.4, BQ.6. **Second:** BQ.3, which rests on BQ.2, then BQ.5, which carries
BQ.3's answer, and BQ.8.

## Decisions

| Item | About | Decision |
|---|---|---|
| BQ.1 | Whose product Luviamo is | decided 29.12.2026 (Petri, decision box): the publisher is **Innovasystems Oy**. The front page's structured data changes, and the plate names the company |
| BQ.1b | The words on the Luviamo plate | decided 29.12.2026 (Petri, decision box): **A**, `Built for Nordic small businesses and published by Innovasystems Oy.` With it, `https://luviamo.app/` leaves Sunrise Software Oy's `sameAs` |
| BQ.2 | Petri's role on the card | decided 29.12.2026 (Petri, decision box): **A**, as it is. An intended difference: the line says how two founders divide the work in that company |
| BQ.3 | The person in the structured data | not asked yet |
| BQ.4 | What Luviamo is called on the card | decided 29.12.2026 (Petri, decision box): **A**, as it is. An intended difference: the surfaces say the same thing in different words |
| BQ.5 | Structured data on the English page | not asked yet |
| BQ.6 | Addresses that do not exist | decided 29.12.2026 (Petri, decision box): **A**, three files. To be made in the card's repository |
| BQ.7 | AI crawlers | decided 29.12.2026 (Petri, decision box): **the block goes**. Petri makes the change in Cloudflare; not done yet, so `ai_crawlers` is `blocked` |
| BQ.8 | The picture of a shared link | not asked yet |

## Tasks in the card's own repository

Made there and deployed by hand. Nothing of this is done yet. `check-site --cards` does not read these three files, so each is
read from its live address after the deploy.

- **BQ.6, three files:**
  - `404.html`, one page in both languages and in the card's own style. Heading `Sivua ei löydy. Page not found.`, text
    `Tässä osoitteessa ei ole mitään. There is nothing at this address.`, links `Etusivulle` to `/` and `Front page in English` to
    `/en/`. Done when a made-up address answers 404 with this page.
  - `sitemap.xml` with `https://innovasystems.fi/` and `https://innovasystems.fi/en/`. Done when it answers as XML.
  - `favicon.ico`, drawn from the icon the card has. Done when it answers as an image.
