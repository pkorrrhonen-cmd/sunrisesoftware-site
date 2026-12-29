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

**Decided 29.12.2026: A, the two fields.** Not done: see the list of changes below.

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

**Decided 29.12.2026: A, the same block on the English page**, with BQ.3's fields in both. Not done: see the list of changes below.

- **Now:** the Organization block stands on the Finnish page only. On this site every page has its own.
- **What the answer changes:** whether a machine that reads only the English page gets the company, its founders and its product
  as data. Nothing visible changes.
- **Where the change is made:** the card's repository, and `structured_data` in `docs/facts.json`.
- **Proposals:**
  - **A (recommended):** the Finnish page's block, unchanged, on the English page too. With BQ.3's answer in both.
  - **B:** as it is.

### BQ.6 Addresses that do not exist answer with the front page

**Decided 29.12.2026: A, the three files.** Not done: see the list of changes below.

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

**Decided 29.12.2026: A, no picture now.** It stays an open item until the card's look is worked on.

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

## Decisions

The round is decided in full (29.12.2026), in two boxes: BQ.1b, BQ.2, BQ.4 and BQ.6 first, then BQ.3, BQ.5 and BQ.8.

| Item | About | Decision |
|---|---|---|
| BQ.1 | Whose product Luviamo is | decided 29.12.2026 (Petri, decision box): the publisher is **Innovasystems Oy**. The front page's structured data changes, and the plate names the company |
| BQ.1b | The words on the Luviamo plate | decided 29.12.2026 (Petri, decision box): **A**, `Built for Nordic small businesses and published by Innovasystems Oy.` With it, `https://luviamo.app/` leaves Sunrise Software Oy's `sameAs` |
| BQ.2 | Petri's role on the card | decided 29.12.2026 (Petri, decision box): **A**, as it is. An intended difference: the line says how two founders divide the work in that company |
| BQ.3 | The person in the structured data | decided 29.12.2026 (Petri, decision box): **A**, `@id` and `url` are added. To be made in the card's repository |
| BQ.4 | What Luviamo is called on the card | decided 29.12.2026 (Petri, decision box): **A**, as it is. An intended difference: the surfaces say the same thing in different words |
| BQ.5 | Structured data on the English page | decided 29.12.2026 (Petri, decision box): **A**, the same block, with BQ.3's fields in both. To be made in the card's repository |
| BQ.6 | Addresses that do not exist | decided 29.12.2026 (Petri, decision box): **A**, three files. To be made in the card's repository |
| BQ.7 | AI crawlers | decided 29.12.2026 (Petri, decision box): **the block goes**. Petri makes the change in Cloudflare; not done yet, so `ai_crawlers` is `blocked` |
| BQ.8 | The picture of a shared link | decided 29.12.2026 (Petri, decision box): **A**, none now. Open until the card's look is worked on |

## Changes to make in the card's repository

BQ.3, BQ.5 and BQ.6, in this order, as one change. **None of it is done yet.** The repository is `Sunrisesoftware-app/Luviamo`, the
paths are under `innovasystems/`, and the line numbers are those of `main` at `f29b452` (29.12.2026); the quoted text decides,
not the number. The card is deployed by hand after the change.

The first two were tried on copies of the live pages, and the 404 page was looked at with the card's own styles at 1280 and
390 px (29.12.2026). How Cloudflare serves the three files is seen only after the deploy.

### 1. `index.html`, line 36 (BQ.3)

The start of Petri's entry in `founder`. The rest of the line, and the other founder's entry, stay as they are.

Now:

```json
"@type": "Person", "name": "Petri Korhonen",
```

New:

```json
"@type": "Person", "@id": "https://sunrisesoftware.app/#petri", "name": "Petri Korhonen", "url": "https://sunrisesoftware.app/",
```

### 2. `en/index.html`, line 19 (BQ.5)

Now the head ends at `</head>` with no structured data before it. New: directly before `</head>`, the whole block of `index.html` from
`<script type="application/ld+json">` to `</script>`, copied without a change after step 1. The block is not repeated here, as it holds
contact details this repository leaves out.

It also brings the e-mail addresses in plain form to the English page, where they are now hidden from collectors. On the Finnish
page they already are in plain form.

### 3. `404.html`, a new file (BQ.6)

Now: no file, and an unknown address answers with the Finnish front page and 200. New, the whole file:

```html
<!doctype html>
<html lang="fi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sivua ei löydy. Page not found. · Innovasystems Oy</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <div class="wrap">
    <header class="top">
      <a class="wordmark" href="/">Innovasystems <span>Oy</span></a>
    </header>
    <main>
      <section class="hero">
        <h1>Sivua ei löydy.<br><span lang="en">Page not found.</span></h1>
        <p class="lead">Tässä osoitteessa ei ole mitään.<br><span lang="en">There is nothing at this address.</span></p>
        <p class="lead"><a href="/">Etusivulle</a> · <a href="/en/" hreflang="en" lang="en">Front page in English</a></p>
      </section>
    </main>
  </div>
</body>
</html>
```

It uses the card's own classes only, as the card's content policy allows no styles inside the page.

### 4. `sitemap.xml`, a new file (BQ.6)

Now: no file. New, the whole file:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://innovasystems.fi/</loc></url>
  <url><loc>https://innovasystems.fi/en/</loc></url>
</urlset>
```

### 5. `favicon.ico`, a new file (BQ.6)

Now: no file. New: `favicon.svg` drawn at 16, 32 and 48 px into one `.ico`. No page changes: they keep pointing at `favicon.svg`, and
the new file answers a program that asks for the icon by name.

### After the deploy, in this repository

In `docs/facts.json`, the `cards` block, `innovasystems.fi`:

- the page `https://innovasystems.fi/en/`: `"structured_data": false` becomes `"structured_data": true`
- `checked`: the date, and the card's commit that was read

Until the fact is changed, `--cards` fails on the deployed card (`has Organization in its structured data, the facts say
otherwise`). Changed before the deploy, it fails the other way. Both were tried.

**What `--cards` then checks on the English page too:** that the block parses, and that its name, legal name, business id, town,
brand and number of founders are those of the facts, that Petri is among the founders, and that no founding year or job title
stands there against the facts.

**What it does not check, and is read by hand from the live card:**

- the `@id` and `url` of step 1, on both pages
- a made-up address answers 404 with the page of step 3
- `/sitemap.xml` answers as XML, and `/favicon.ico` as an image

`ai_crawlers` is a separate matter: it follows Petri's change in Cloudflare (BQ.7), not this deploy.

## After the card's deploy (29.12.2026)

A session in the card's repository made BQ.3, BQ.5 and BQ.6 and deployed the card on Petri's word (that repository's pull
request 1026). Read from the live card afterwards by this repository's session:

- both pages carry the Organization block, and Petri's founder entry has `"@id": "https://sunrisesoftware.app/#petri"` and the `url`
- `/keksitty-osoite-tarkistus` and `/en/ei-ole-olemassa` answer 404 with the card's own page and its decided words
- `/sitemap.xml` answers as `application/xml`, `/favicon.ico` as `image/vnd.microsoft.icon`
- `docs/facts.json`: `structured_data` of the English page is `true`, and `check-site --cards` passes

Found by that session: Cloudflare's e-mail protection rewrote the card's three visible addresses, and the card's content
security policy blocks the script that restores them, so a visitor saw a placeholder where an address should be.

## The zone's settings in Cloudflare (29.12.2026, on Petri's word)

- **BQ.7:** in `AI Crawler and Agent access policies`, `Training` went from `Disallow` to `Allow (do not block)`, and `Agents` from
  `Block on pages with ads` to `Allow (do not block)`. After the first of the two the managed block still told the assistants'
  own fetchers (`Claude-User`, `ChatGPT-User`, `Perplexity-User`) to stay away, so the second followed. `Search` was `Allow`
  already. `Bot Preference Sync` stays on.
- **`Email Address Obfuscation`** is off, as on this site's own zone (adr.sws.023).
- **Read afterwards:** `/robots.txt` is the card's own three lines (`User-agent: *`, `Allow: /`, the sitemap), a request that names
  `GPTBot` or `ClaudeBot` answers 200, the zone has no custom or rate limiting rule, and both pages serve the three addresses as
  written. `ai_crawlers` in `docs/facts.json` is `allowed`, and `check-site --cards` fails if the block returns.
