# The card sites against the profile: round BQ (session 16, 29.12.2026)

innovasystems.fi was read against the profile facts (adr.sws.027, adr.sws.028) and the shared glossary. The card's source
is in another repository, so nothing below is changed here: this file is the list, and the answers are recorded under it as
they are taken. The facts and the check are adr.sws.030.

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

### BQ.1 Whose product Luviamo is

- **Card:** `Our first product is Luviamo` (en), `Ensimmäinen tuotteemme on Luviamo` (fi), and `brand` in the structured data.
  luviamo.app's footer names the same company.
- **This site:** the structured data names Sunrise Software Oy as Luviamo's publisher: `index.html:84`,
  `"publisher": { "@id": "https://sunrisesoftware.app/#org" }`. The visible page names no company for it.
- **What the answer changes:** this site, not the card. Today a machine reading both gets two publishers for one product.
- **Proposals:**
  - **A (recommended):** the site's line becomes `"publisher": { "@type": "Organization", "name": "Innovasystems Oy", "url": "https://innovasystems.fi/" }`.
    The structured data says only what the page says (adr.sws.019), so the plate then needs the company's name too, and its
    words are a question of their own.
  - **B:** the site's `publisher` line is removed for Luviamo; the page then says nothing of the company, and nothing wrong.
  - **C:** as it is.

### BQ.2 Petri's role

- **Card:** `Founder · development, technology and data protection` (en), `Perustaja · kehitys, teknologia ja tietosuoja` (fi).
- **Profile:** the title `Full-stack AI Developer`; `Founder` leads nowhere on the site and on GitHub, and LinkedIn has its own
  form (adr.sws.027). That decision was made for those three surfaces. It does not mention this card.
- **What the answer changes:** the founders' section on both pages, and the role in `docs/facts.json`.
- **Proposals:**
  - **A (recommended):** as it is. The line says how two founders divide the work in this company, and the other founder's
    line has the same form.
  - **B:** `Full-stack AI Developer · founder, development and data protection` (en). The title has no decided Finnish form, so
    the Finnish line needs its own question.

### BQ.3 The person in the structured data

- **Card:** the `founder` entry for Petri has a name and an e-mail address, nothing else.
- **Profile:** the Person `https://sunrisesoftware.app/#petri` with a title, a description and three addresses (`sameAs`).
- **What the answer changes:** whether a machine can tell that the card's Petri Korhonen and the site's are one person. Nothing
  visible changes.
- **Proposals:**
  - **A (recommended):** two fields are added to the entry: `"@id": "https://sunrisesoftware.app/#petri", "url": "https://sunrisesoftware.app/"`.
  - **B:** A, and `"jobTitle": "Full-stack AI Developer"`. Only with BQ.2 B, or the card gives him two roles.
  - **C:** as it is.

### BQ.4 What Luviamo is called

- **Card:** `a marketing workspace for small and mid-sized businesses`; `Luviamo brings the entire marketing lifecycle into one application`,
  the opening of luviamo.app's own description too.
- **Site and README:** `One brand voice. The whole marketing lifecycle: ...`, `Built for Nordic small businesses` (the plate);
  `Marketing lifecycle platform for Nordic SMBs: ...` (`docs/facts.json`, the README's table).
- **What the answer changes:** one word for the kind of product (workspace, application, platform) and one for whom it is made.
- **Proposals:**
  - **A (recommended):** as it is. The surfaces say the same thing in different words, and the card follows the product's own page.
  - **B:** the card's lead takes the README's word: `Our first product is Luviamo, a marketing lifecycle platform for small and mid-sized businesses.`

### BQ.5 The English page has no structured data

- **Card:** the Organization block stands on the Finnish page only.
- **This site:** every page has its own structured data.
- **What the answer changes:** whether a reader of the English page alone gets the company, its founders and its product as data.
- **Proposals:**
  - **A (recommended):** the same block on `/en/`, with the English address as its page. `structured_data` in the facts turns to
    `true` in the same change.
  - **B:** as it is.

### BQ.6 Addresses that do not exist answer with the front page

- **Card:** every unknown address gives the Finnish front page with status 200, `/favicon.ico` and `/sitemap.xml` included.
- **This site:** had the same fault and corrected it (adr.sws.017): a 404 page and real files.
- **What the answer changes:** search engines read such answers as pages of their own, and a program asking for the icon by name
  gets a web page.
- **Proposals:**
  - **A (recommended):** the card gets a `404.html`, a `sitemap.xml` with its two addresses, and a `favicon.ico`. No `llms.txt`,
    which this site does not have either.
  - **B:** only the `404.html`, which corrects the wrong answers and adds nothing else.
  - **C:** as it is.

### BQ.7 AI crawlers are turned away

- **Card:** Cloudflare adds a managed block to `/robots.txt`: `search=yes, ai-train=no, use=reference`, and `Disallow: /` for
  crawlers by name, `ClaudeBot`, `GPTBot`, `CCBot` and `Google-Extended` among them. The card's own rules after it allow everything.
- **This site:** no such block; every crawler may read the pages.
- **What the answer changes:** whether those crawlers may read the card. It is a setting of the domain in Cloudflare, not in any
  file, so a change to the source does not touch it. Googlebot and Bingbot are not in the list; `Baiduspider` and `PetalBot`,
  which are search crawlers, are. The fetchers assistants use for a live question are not in it (`ChatGPT-User`,
  `Claude-User`, `PerplexityBot`).
- **Proposals:**
  - **A (recommended):** the managed block is turned off, so the card is as open as this site.
  - **B:** as it is, if the block was turned on by choice. Whether it was is not known here.

### BQ.8 No picture when the card is shared

- **Card:** a title and a description for a shared link, no `og:image`.
- **This site:** every page has one.
- **What the answer changes:** how a shared link looks in LinkedIn or a chat.
- **Proposals:**
  - **A (recommended):** as it is, until the card's look is worked on for another reason.
  - **B:** a picture in the card's own style, 1200 x 630, one for both languages.

## Read, and no question

- The e-mail addresses are hidden from collectors in the page's text, but stand in plain form in its structured data. The hiding
  therefore does little. This concerns the card's own upkeep, not the profile.

## Decisions

None yet. BQ.2 comes before BQ.3, as BQ.3 B rests on it.
