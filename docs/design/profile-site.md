# The site on the profile's line: round BO (session 16, 29.12.2026)

adr.sws.027 (Petri, 28.12.2026) gives every public surface one title (`Full-stack AI Developer`), one founding year
(2025) and one core sentence. The GitHub profile follows it since 28.12.2026; the site does not. This file lists every
place on the site that states the year, the title or the person's data, one numbered item each. The answers are recorded
under it as they are taken. **No page is changed by this file.** The guard that keeps these facts together afterwards is
proposed in adr.sws.028.

A text under **Decided** has its words fixed by an accepted decision, named beside it. A text under **Proposals** is a
proposal, shown verbatim, and becomes a text only when Petri chooses it. Line numbers are those of `main` at `de8ae26`;
the lines of `docs/facts.json` are those of this branch, where the `profile` block has moved the products down.

## What was read (29.12.2026)

| Source | Read | Fact |
|---|---|---|
| The five pages, `404.html`, `site.webmanifest` | the whole head, the structured data and the copy | the items below; the 404 page and the manifest state no year and no title |
| The five share images | looked at as pictures | `images/og-cover.jpg` has `EST. 2024` drawn into it (BO.14); the four sub-pages' images carry no founding year and no title |
| The profile README | the checkout at `3ff8988`, equal to its `origin/main` | the title, 2025, both sentences and the three events, as decided |
| ReviewGlass | `origin/main` `b175463` (27.12.2026) after a fetch; its release list on GitHub | see BO.16 |
| SF3D AI Lab | `origin/main` `2154aea` (23.12.2026), confirmed against the remote | one news agent: `worker/src/agent/run.ts` has one `runAgent`, which fetches the sources, scores the new items with one model and stores them; one schedule, `.github/workflows/news-agent.yml`; its ADR-0002 says "A Worker plus Haiku agent" |
| schema.org | `award`, `jobTitle`, `knowsAbout`, `foundingDate` (V30.1, 16.9.2026) | `award`: "An award won by or for this item", a Text, used on Person among others, and it supersedes `awards`; `knowsAbout`: a topic known about, "suggesting possible expertise but not implying it"; `jobTitle`: a Text or a DefinedTerm; `foundingDate`: a Date |

Not read: the products' live sites, LinkedIn, and text drawn into the videos under `media/`.

Every page that changes also changes its footer's revision date and its `lastmod` in `sitemap.xml`, and the front page
its `BUILD_INFO.updated`: `check-site` fails when they differ. So BO.2 gives all four sub-pages a new revision date.

---

## A. The words are decided: applied, not asked

### BO.1 The hero kicker

- **Where:** `index.html:685`
- **Now:** `Sunrise Software · Tampere, Finland · Est. 2024`
- **What the answer changes:** the first line of the front page.
- **Decided:** `Sunrise Software · Tampere, Finland · Est. 2025` (the year: adr.sws.027, round BI.4; the other words:
  `copy-v3.md` 0.6)

### BO.2 The footer's middle cell, on all five pages

- **Where:** `index.html:1117`, `rooms/index.html:284`, `reviewglass/index.html:272`, `silent-context/index.html:289`,
  `hometeam/index.html:276`
- **Now:** `Est. 2024`
- **What the answer changes:** the footer of every page, and the revision date of each. This is the only place where a
  sub-page states the year.
- **Decided:** `Est. 2025` (adr.sws.027, round BI.4)

### BO.3 The company's founding year in the structured data

- **Where:** `index.html:50`
- **Now:** `"foundingDate": "2024",`
- **What the answer changes:** what a search engine or an answer engine says about the company's age.
- **Decided:** `"foundingDate": "2025",` (adr.sws.027, round BI.4)

### BO.4 The person's title in the structured data

- **Where:** `index.html:151`
- **Now:** `"jobTitle": "Founder",`
- **What the answer changes:** the title a machine gives Petri.
- **Decided:** `"jobTitle": "Full-stack AI Developer",` (adr.sws.027, rounds BI.1 and BI.3). The Organization keeps its
  `founder` (`index.html:52`), as the decision says.

---

## B. What a reader sees

adr.sws.019 lets the structured data say only what the page itself says. Today the visible page states neither the title
nor the core sentence, so BO.5 and BO.6 also carry BO.4 and BO.9.

### BO.5 The first cell of the hero's meta row

- **Where:** `index.html:693`
- **Now:** `<div><b>Founder</b>Petri Korhonen</div>`
- **What the answer changes:** the only title a reader sees on the front page. adr.sws.027 says `Founder` leads nowhere;
  its list of places on the site did not name this one.
- **Proposals:**
  - **A (recommended):** `<div><b>Full-stack AI Developer</b>Petri Korhonen</div>`. Stays: the cell and the name. Goes:
    `Founder`. The label is three times as long, so it may take two lines in its cell: to be looked at in the preview, at
    desktop and phone width.
  - **B:** `<div><b>Name</b>Petri Korhonen</div>`. Fits as it is, but the visible page then states no title.

### BO.6 The core sentence on the visible page

- **Where:** `index.html:1082`, section 05, under the heading `How the work gets done.`
- **Now:** no text: the heading is followed by the three rules. The core sentence is nowhere on the site.
- **What the answer changes:** whether the site carries the sentence that adr.sws.027 puts "on every surface", and
  whether a person can read it or only a machine.
- **Proposals:** (every sentence is decided: adr.sws.027; the question is the place)
  - **A (recommended):** a paragraph under the heading: `I build AI systems end to end and lead the work around them:
    people, agents and decisions in one place. None of it is improvised: the work runs inside a system that records every
    decision and every change, and that system is developed along with the products.` Stays: everything in the section.
    `None of it` needs a sentence before it, and the leading sentence is that.
  - **B:** in the hero, after the lede (`index.html:691`): `The world is open. Wherever better software is needed, from
    audio to public health, I build it. None of it is improvised: the work runs inside a system that records every
    decision and every change, and that system is developed along with the products.` Stays: the lede. The hero grows by
    two or three lines.
  - **C:** only in the structured data (BO.9). Against the last sentence of adr.sws.019, which would need an amendment.

### BO.7 The browser title and the share titles

- **Where:** `index.html:7`, `index.html:13`, `index.html:21`
- **Now:** `<title>Sunrise Software · Petri Korhonen</title>`,
  `<meta property="og:title" content="Sunrise Software · Petri Korhonen">`,
  `<meta name="twitter:title" content="Sunrise Software · Petri Korhonen">`
- **What the answer changes:** the headline of a search result and of a shared link. Today neither says what he does.
- **Proposals:** (one text for all three)
  - **A (recommended):** `Petri Korhonen, Full-stack AI Developer · Sunrise Software` (58 characters). Stays: both names.
    New: the title. The person comes first, as on the profile.
  - **B:** `Sunrise Software · Petri Korhonen, Full-stack AI Developer` (58 characters). The same words in today's order; a
    narrow result cuts the title off the end.

### BO.8 The descriptions in search and in shared links

- **Where:** `index.html:8`, `index.html:14`, `index.html:22`
- **Now:** `<meta name="description" content="Software for people, built in Tampere, Finland by someone who spent twenty years understanding them: MasterForge, Luviamo, Somnus, Atlas and more.">`,
  `<meta property="og:description" content="Software for people, built in Tampere, Finland by someone who spent twenty years understanding them: MasterForge, Luviamo, Somnus, Atlas and more.">`,
  `<meta name="twitter:description" content="Software for people, built in Tampere, Finland by someone who spent twenty years understanding them.">`
- **What the answer changes:** the two lines under the title in a search result, and what a model reads first.
- **Proposals:** (one text for all three; today the third is a shorter one)
  - **A (recommended):** `Full-stack AI Developer in Tampere, Finland. I build AI systems end to end and lead the work
    around them: people, agents and decisions in one place.` (148 characters; round BJ.2's first two sentences). Stays:
    Tampere, Finland. Goes: `Software for people`, the twenty years, the product names.
  - **B:** `Petri Korhonen, Full-stack AI Developer in Tampere, Finland. Software for people, by someone who spent twenty
    years understanding them.` (135 characters). Stays: Petri's own sentence of 18.9.2026. Goes: the product names. Does
    not say that he builds AI systems end to end.
  - **C:** `Full-stack AI Developer in Tampere, Finland. I build AI systems end to end and lead the work around them.
    MasterForge, Luviamo, Somnus, Atlas and more.` (151 characters; the leading sentence in the short form of round
    BJ.1). Stays: the product names. Goes: `Software for people`, the twenty years.

---

## C. The person in the structured data

### BO.9 The person's description

- **Where:** `index.html:147` to `index.html:155`, the Person
- **Now:** no `description`.
- **What the answer changes:** what a machine can say about Petri without reading the page's prose.
- **Proposals:** (decided sentences only)
  - **A (recommended):** `"description": "Full-stack AI Developer in Tampere, Finland. I build AI systems end to end and
    lead the work around them: people, agents and decisions in one place. None of it is improvised: the work runs inside
    a system that records every decision and every change, and that system is developed along with the products.",`
    (round BJ.2, the core sentence of adr.sws.027)
  - **B:** A, and after it `Twenty years in clinical physiotherapy. Twenty-five years of overclocking, ten of them
    professionally under the alias SF3D.` (the README's second paragraph, round BL.1). The page itself says the twenty
    years and the ten, not the twenty-five, so B needs that figure on the page too (adr.sws.019).

### BO.10 What the person knows about

- **Where:** `index.html:147` to `index.html:155`, the Person
- **Now:** no `knowsAbout`.
- **What the answer changes:** the topics a machine connects to Petri. schema.org reads it as a topic, not as a level of
  skill.
- **Proposals:**
  - **A (recommended):** `"knowsAbout": ["Software development with AI agents", "Digital health software", "Clinical
    physiotherapy", "Extreme overclocking"],`. Each is on the page: section 05 (`The agent types; I read, decide and
    merge.`), section 01 items 03 and 01, the cryo chamber.
  - **B:** section 01's four labels as they stand: `"knowsAbout": ["Psychophysical physiotherapy", "Optimisation",
    "Cybersecurity & health-tech", "Software"],`. Already decided words, but `Software` and `Optimisation` tell a
    machine little, and AI is not among them.

### BO.11 The two hackathon results

- **Where:** `index.html:147` to `index.html:155`, the Person
- **Now:** no `award`. The results are only in section 04 (`index.html:980`, `index.html:995`).
- **What the answer changes:** whether a machine finds the results under his name. The property is `award`, a list of
  texts.
- **Proposals:** (words from the live section 04 and `copy-v4-pages.md`)
  - **A (recommended):** `"award": ["Second place, 12th CASSINI Hackathon, Espoo, 29 Nov 2026 (Team GridGuard)", "Third
    of fifteen, Since AI 2026, Turku, 8 Nov 2026 (Silent context)"],`. Says that the first was a team's result, and
    dates both. `Team GridGuard` is the organiser's own form (`copy-v4-pages.md`, checked 6.12.2026).
  - **B:** the two headings as they stand: `"award": ["GridGuard, second place at the CASSINI Hackathon in Finland",
    "Third of fifteen at Since AI 2026"],` (AZ.1 and 4.5). Does not show that the first was a team's.
- Left out of both: the first place on Fingrid's challenge, whose source is Petri's word and not the organiser's page
  (4.15), and As Prescribed, which had no placing.

### BO.12 The person's other addresses

- **Where:** `index.html:154`
- **Now:** `"sameAs": ["https://github.com/pkorrrhonen-cmd", "https://sf3d.fi/"]`
- **What the answer changes:** whether a machine connects the LinkedIn profile with the site.
- **Question, no proposal:** LinkedIn's address stands neither in this repository nor in the profile README, so it is not
  written here. Does LinkedIn join the list, and with which address? If yes, the address becomes public in this
  repository. It fits best after LinkedIn itself carries the title and the year. If no, nothing changes.

---

## D. The picture, the share image and the sub-pages

### BO.13 The portrait's alt text

- **Where:** `index.html:700`
- **Now:** `alt="Petri Korhonen, founder of Sunrise Software, arms folded, in a dark polo shirt"`
- **What the answer changes:** how a screen reader and a machine introduce him. It is a clause and not a headline, so
  adr.sws.027 does not settle it.
- **Proposals:**
  - **A (recommended):** `alt="Petri Korhonen, Full-stack AI Developer, arms folded, in a dark polo shirt"`. Goes:
    `founder of Sunrise Software`.
  - **B:** as it is: the clause form that adr.sws.027 keeps.
  - **C:** `alt="Petri Korhonen, arms folded, in a dark polo shirt"`. Only what the picture shows.

### BO.14 The front page's share image

- **Where:** `images/og-cover.jpg`, named by `index.html:15` and `index.html:23`
- **Now:** in the picture: `TAMPERE, FINLAND · EST. 2024`
- **What the answer changes:** the picture every shared link to the front page shows. No text check can see it, so after
  BO.1 to BO.4 it would be the last place that says 2024. Its build is not in the repository (the SEED says "generated
  18.9.2026"), and its typeface is not the site's.
- **Proposals:** (a page asset: made only on Petri's word, and looked at before it goes live)
  - **A (recommended):** drawn again in the build of the sub-pages' share images (`docs/mockups/og-<page>.html`, the
    site's own typefaces), the same words with `TAMPERE, FINLAND · EST. 2025`.
  - **B:** as A, with the line `FULL-STACK AI DEVELOPER · TAMPERE, FINLAND` in place of the year, so the picture says what
    he does and holds no year that could be wrong.
  - In both the file gets a new name, so that a service that has stored the old picture under its address fetches the new
    one.

### BO.15 The author on the sub-pages

- **Where:** `rooms/index.html:45`, `reviewglass/index.html:45` and `reviewglass/index.html:56`,
  `silent-context/index.html:56`, `hometeam/index.html:45`
- **Now:** `"author": { "@id": "https://sunrisesoftware.app/#petri" }`
- **What the answer changes:** what a machine that reads only a sub-page learns about its author. The reference points to
  the front page, so the sub-page's own data holds no name and no title. No sub-page states a wrong title.
- **Proposals:**
  - **A (recommended):** `"author": { "@type": "Person", "@id": "https://sunrisesoftware.app/#petri", "name": "Petri
    Korhonen", "jobTitle": "Full-stack AI Developer", "url": "https://sunrisesoftware.app/" }`. The same person as on the
    front page, so adr.sws.019 holds; the guard reads every `jobTitle` on every page.
  - **B:** as it is. The name stands in each page's `<title>`.

---

## E. The products

### BO.16 `/reviewglass/`, "Where it stands"

- **Where:** `reviewglass/index.html:252`
- **Now:** `Pre-alpha: I use it every day, and there is no installer or release.` (the rest of the paragraph holds)
- **What was read on 29.12.2026:** the sentence is no longer true. Release `v0.2.2`, published 27.12.2026 at 16:35 UTC,
  neither a draft nor a pre-release, tag on commit `9df78a3`, with a Windows installer, its checksum file and winget
  manifests. The release text says the installer "is not code-signed yet". It is the first published release: `v0.1.0`,
  `v0.2.0` and `v0.2.1` are still drafts. `origin/main` is at `b175463`, whose next step is signing. The signature itself
  was not checked, as the installer was not downloaded.
- **What the answer changes:** the paragraph on that page. `BUILD_INFO.next` ties a download button to a release that is
  published **and** signed, so no proposal adds one.
- **Proposals:**
  - **A (recommended):** `Pre-alpha: I use it every day. Its first release, a Windows installer that is not code-signed,
    came out on 27 Dec 2026.` Stays: the state and the daily use. Goes: the claim that nothing is released.
  - **B:** `Pre-alpha: I use it every day.` Says nothing of the release, and holds when the installer is signed.

### BO.17 ReviewGlass's state in `docs/facts.json`

- **Where:** `docs/facts.json:104` and `docs/facts.json:105`
- **Now:** `"state": "Pre-alpha",` and `"detail": "daily use",`
- **What was read on 29.12.2026:** ReviewGlass's own README on `origin/main` says "Status: pre-alpha. It is in daily use
  by its author." So the state holds after the release. (The next sentence there, "the first release is not out yet", is
  older than the release; it is for that repository to correct.)
- **What the answer changes:** the card on the front page (`index.html:902`), the status on `/reviewglass/`
  (`reviewglass/index.html:230`) and the README's row, which all follow this fact.
- **Proposals:**
  - **A (recommended):** both as they are; only the record of what was checked (`docs/facts.json:111`, still at commit
    `7136169`) moves to `b175463` and names the release.
  - **B:** `"detail": "first release 27 Dec 2026",`. Changes the status in all three places.

### BO.18 The SF3D AI Lab row

- **Where:** `docs/facts.json:99`, and from it the profile README's row (`README.md:63` there)
- **Now:** `Research notes on multi-agent cognition running on AMD RDNA4 hardware: lab notes, negative results included, and a news feed assembled by agents.`
- **What was read on 29.12.2026:** the code has one news agent. The page already says so (`index.html:893`: `an autonomous
  news agent under a hard cost cap`), so the row disagrees with both.
- **What the answer changes:** the fact and the README's row, which `scripts/readme-facts.mjs` writes and which is pushed
  in the profile's own repository. No page changes.
- **Proposals:**
  - **A (recommended):** `Research notes on multi-agent cognition running on AMD RDNA4 hardware: lab notes, negative
    results included, and a news feed assembled by an agent.`
  - **B:** `Research notes on multi-agent cognition running on AMD RDNA4 hardware: lab notes, negative results included,
    and a news feed kept by an autonomous agent under a hard cost cap.` (the page's own words)

---

## F. The documents that follow the page

### BO.19 The SEED

- **Where:** `docs/SEED-v5.3.0.md:140`, `docs/SEED-v5.3.0.md:285`, `docs/SEED-v5.3.0.md:456`
- **Now:** `company · Est. 2024 · Revised <date>`; `The footer line inside the shore: company · Est. 2024 · Revised date, mono.`;
  `Role:       Founder, Sunrise Software Oy, Tampere, Finland, est. 2024`
- **What the answer changes:** the specification a later session builds from. The third line is under "FOUNDER DATA
  (authoritative)" and contradicts adr.sws.027 on both the title and the year.
- **Decided:** `company · Est. 2025 · Revised <date>`; `The footer line inside the shore: company · Est. 2025 · Revised
  date, mono.` (adr.sws.027)
- **Proposal for the third line:** `Role:       Full-stack AI Developer; founded Sunrise Software Oy, Tampere, Finland, in
  2025`. The two facts are decided, the wording of the line is not.

### BO.20 The copy list

- **Where:** `docs/design/copy-v3.md:34` (row 0.6) and `docs/design/copy-v3.md:210` (row 6.7)
- **Now:** `Sunrise Software · Tampere, Finland · Est. 2024` and `Est. 2024`
- **What the answer changes:** the record of the front page's texts.
- **Decided:** `Sunrise Software · Tampere, Finland · Est. 2025` and `Est. 2025`, each with the note that adr.sws.027
  changed it. Rows 0.1 (BO.7), 0.2 (BO.8) and 0.9 (BO.5) follow their own answers.

---

## Read, and in no need of a change

- **The events.** The page and the README give the same three dates, placings and names. They name the CASSINI event's
  place differently (`in Finland` in the page's heading, `in Espoo` in the README), and the page's own event line says
  `Espoo`: both are true.
- **SF3D.** The page says 2006 to 2016 and ten years; the README says the same and adds the twenty-five years in all.
  adr.sws.027 accepts both figures.
- **The day work.** The README names the role (round BJ.4); the page describes the work without a role
  (`index.html:715`). Neither names the employer, and the page states no second title.
- **`founder` in the Organization** (`index.html:52`): kept by adr.sws.027.
- **The products' years**: `check-site` guards them, and they agree.

## The rounds, as they could be asked

BO.1 to BO.4 are applied without a question. Then four at a time: BO.5 to BO.8, BO.9 to BO.12, BO.13 to BO.16, and
BO.17 to BO.19 (its third line). BO.20 follows from the others.

## Decisions

Recorded here as they are taken, one row per answer.

| # | Question | Decision |
|---|---|---|
