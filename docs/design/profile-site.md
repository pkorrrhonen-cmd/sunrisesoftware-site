# The site on the profile's line: round BO (session 16, 29.12.2026)

The core sentence (`None of it is improvised: ...`) was withdrawn on 29.12.2026, Petri's word.

adr.sws.027 (Petri, 28.12.2026) gives every public surface one title (`Full-stack AI Developer`) and one founding year
(2025). The GitHub profile follows both since 28.12.2026; the site did not before this round. This file lists every
place on the site that states the year, the title or the person's data, one numbered item each. The answers are
recorded under it as they are taken. **The decided texts are on the pages since 29.12.2026** (see Decisions). The
guard that keeps these facts together afterwards is proposed in adr.sws.028. Section G, added the same day, lists
where the pages differ from the shared glossary.

A text under **Decided** has its words fixed by an accepted decision, named beside it. A text under **Proposals** is a
proposal, shown verbatim, and becomes a text only when Petri chooses it. Line numbers are those of `main` at `de8ae26`;
the lines of `docs/facts.json` are those of this branch, where the `profile` block has moved the products down.

## What was read (29.12.2026)

| Source | Read | Fact |
|---|---|---|
| The five pages, `404.html`, `site.webmanifest` | the whole head, the structured data and the copy | the items below; the 404 page and the manifest state no year and no title |
| The five share images | looked at as pictures | `images/og-cover.jpg` has `EST. 2024` drawn into it (BO.14); the four sub-pages' images carry no founding year and no title |
| The profile README | the checkout at `3ff8988`, equal to its `origin/main` | the title, 2025, the leading sentence and the three events, as decided |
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
nor the leading sentence, so BO.4 rests on BO.5, and BO.9 on BO.6.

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

### BO.6 The leading sentence on the visible page

- **Where:** `index.html:1082`, section 05, under the heading `How the work gets done.`
- **Now:** no text: the heading is followed by the three rules. The leading sentence is nowhere on the site.
- **What the answer changes:** whether a reader sees on the page that he builds AI systems and leads the work around
  them, or meets it only in a search result, or not at all.
- **Proposals:** (the sentence is decided: adr.sws.027, round BI.2; the question is whether it shows, and where)
  - **A (recommended):** a paragraph under the heading: `I build AI systems end to end and lead the work around them:
    people, agents and decisions in one place.` Stays: everything in the section.
  - **B:** in the hero, as a line of its own under the lede (`index.html:691`), the same sentence. Stays: the lede, `The
    world is open. Wherever better software is needed, from audio to public health, I build it.` The two lines then both
    say `I build`.
  - **C:** no visible sentence. Possible without amending adr.sws.019 only if BO.9 adds no description either (its C):
    the structured data may not say what the page does not.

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
    lead the work around them: people, agents and decisions in one place.",` (round BJ.2). Needs BO.6 A or B.
  - **B:** A, and after it `Twenty years in clinical physiotherapy. Twenty-five years of overclocking, ten of them
    professionally under the alias SF3D.` (the README's second paragraph, round BL.1). Needs BO.6 A or B, and the
    twenty-five years on the page too, which today says only the twenty and the ten (adr.sws.019).
  - **C:** no description. The person then has the title, the topics and the results. Goes with BO.6 C.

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
- SEED files are no longer in use elsewhere (BO.30). This file's own name and place are not decided here.
- **Proposal for the third line:** `Role:       Full-stack AI Developer; founded Sunrise Software Oy, Tampere, Finland, in
  2025`. The two facts are decided, the wording of the line is not.

### BO.20 The copy list

- **Where:** `docs/design/copy-v3.md:34` (row 0.6) and `docs/design/copy-v3.md:210` (row 6.7)
- **Now:** `Sunrise Software · Tampere, Finland · Est. 2024` and `Est. 2024`
- **What the answer changes:** the record of the front page's texts.
- **Decided:** `Sunrise Software · Tampere, Finland · Est. 2025` and `Est. 2025`, each with the note that adr.sws.027
  changed it. Rows 0.1 (BO.7), 0.2 (BO.8) and 0.9 (BO.5) follow their own answers.

---

## G. The shared glossary

Petri decided on 29.12.2026 that every public surface uses the same terms. The source is Atlas's artifact
`GUIDE-ATLAS-ALAN-TERMIT`, read in full at v3 (29.12.2026); it is referred to here by its rows and not copied. All five
pages were read against it by eye and with `scripts/terms.mjs` (adr.sws.029, proposed). **All texts below are proposals.**
Numbers, dates and names are the same in the current and the proposed text.

The room texts were decided on 13.11.2026 (rounds K to O), before the glossary. Each item says what changes in them.

**Two things about the glossary to know before its words go to a page:**

- **What the score is.** The glossary's row "score and bar" says `The judges' score for the room's choice`. The page's 0.15
  is not that. It is the weakest support: the lower of the two participants' own final weights, 0.45 from Claude and 0.15
  from GPT (SF3D AI Lab `origin/main`, `site/content/13-the-room-that-disagreed.md`; `docs/SEED-v5.3.0.md:189` says the
  same). The judge models score the arguments, which is another number. BO.24 therefore says on the page what the score is.
  The glossary's row should be corrected in Atlas; this repository cannot do it.
- **"Control plane" is decided.** Petri, 29.12.2026 (round LI.3): Atlas is introduced on every surface as a control plane,
  the glossary's row. The site took these words off on 18.9.2026 (`docs/LESSONS.md:674`, `docs/design/copy-v3.md:69`), so
  both records get a note in the same change (BO.32), or a later session takes the words off again. The places are BO.22
  (the lede), BO.31 and BO.33.

### BO.21 The page's description

- **Where:** `rooms/index.html:8`, `rooms/index.html:14`, `rooms/index.html:22`, `rooms/index.html:42` (the same text four
  times: search, two share cards, the structured data)
- **Now:** `Before I settle how my software is built, two AI agents from two model families argue the decision blind, two judging models score them, and I decide.`
- **Glossary:** the rows "judge model" and "participant model".
- **What the answer changes:** the text under the page's title in a search result, and, with A, what the two that argue
  are called on the whole page: BO.22 to BO.26 are written for A.
- **Proposals:**
  - **A (recommended):** `Before I settle how my software is built, two AI models from two model families argue the decision blind, two judge models score the arguments, and I decide.`
    `Agents` goes too: the glossary has one name for those that argue, and the page's title and heading already say `AI
    models`. `Them` becomes `the arguments`, which is what the page itself says is scored.
  - **B:** `Before I settle how my software is built, two AI agents from two model families argue the decision blind, two judge models score them, and I decide.`
    Only the forbidden word goes. `Agents` then stays wherever the page has it today, and only `seat` becomes
    `participant model`: one thing keeps two names.

### BO.22 The lede

- **Where:** `rooms/index.html:234`
- **Now:** `When I have to decide how a feature or a part of my software is built, and the choice would be hard to undo, I ask my judging panel. Two AI agents from two different model families get the facts and the options, but never my choice. Each seals its first vote before it reads the other's, they argue in rounds, and two judging models score the arguments. If the panel disagrees with me, the decision comes back with its reasons, and I decide again. In Atlas, the shared record of everything I build, a panel is called a room.`
- **Glossary:** the row "decision room" (its definition belongs to the first use), "participant model", "judge model", and
  the list of words not used in public: panel as a name.
- **What the answer changes:** the first paragraph of the page, and the only place where a decision room is defined.
- **Proposals:**
  - **A (recommended):** `When I have to decide how a feature or a part of my software is built, and the choice would be hard to undo, I ask a decision room: a structured debate between AI models from different model families about the decision I have made, scored by judge models. Two participant models get the facts and the options, but never my choice. Each seals its first vote before it reads the other's, they argue in rounds, and two judge models score the arguments. If the room disagrees with me, the decision comes back with its reasons, and I decide again. The rooms are part of Atlas, the control plane and shared record of everything I build.`
    Stays: the order of the story and every fact. Goes: `my judging panel`, and the sentence that renamed the panel a room.
  - **B:** `When I have to decide how a feature or a part of my software is built, and the choice would be hard to undo, I ask a decision room, a panel of AI models from two different model families that debates the decision and is scored by judge models. The two participant models get the facts and the options, but never my choice. Each seals its first vote before it reads the other's, they argue in rounds, and two judge models score the arguments. If the room disagrees with me, the decision comes back with its reasons, and I decide again. The rooms are part of Atlas, the control plane and shared record of everything I build.`
    Keeps `a panel of AI models` from the heading, which the glossary allows inside the definition.
- The last sentence introduces Atlas on this page: before it only the name stands, in the title and the subject mark. In
  both proposals it says `control plane` (round LI.3); `shared record of everything I build` stays beside it, as today.

### BO.23 "How a room is built", the first paragraph

- **Where:** `rooms/index.html:250`
- **Now:** `A room is a multi-agent debate with rules against the way such debates go wrong. Language models in a panel tend to agree with each other instead of checking each other, which the field calls sycophancy and conformity, and published comparisons find that a debate often does no better than asking one model several times, with mixed model families doing better. So the two seats come from two families, Claude and GPT, and each seals its first vote before it can read the other's; the votes are revealed together. Then come two rounds of arguments, in which a seat can have a web page fetched and kept as evidence. Between the rounds two judging models score the arguments, not the votes: Jev, a fast judging model from TypeSafe, whose score counts, and Clef, on trial, whose readings are kept but not counted.`
- **Glossary:** "participant model", "judge model", and the names Jev and Clef (`Say what the model does`).
- **What the answer changes:** four words in the paragraph; no sentence is added or removed.
- **Proposal (recommended):** `A room is a multi-agent debate with rules against the way such debates go wrong. Language models in a panel tend to agree with each other instead of checking each other, which the field calls sycophancy and conformity, and published comparisons find that a debate often does no better than asking one model several times, with mixed model families doing better. So the two participant models come from two families, Claude and GPT, and each seals its first vote before it can read the other's; the votes are revealed together. Then come two rounds of arguments, in which a participant model can have a web page fetched and kept as evidence. Between the rounds two judge models score the arguments, not the votes: Jev, a fast judge model from TypeSafe, whose score counts, and Clef, on trial, whose readings are kept but not counted.`
- `Language models in a panel` stays: it speaks of panels in research, not of a room by another name.

### BO.24 The room's score: the second paragraph, and the 0.15

- **Where:** `rooms/index.html:251` (the paragraph) and `rooms/index.html:255` (one sentence)
- **Now, the paragraph:** `The room does not average its seats. It reads each option at the seat that supports it least and picks the option whose weakest support is highest. That is the maximin rule (Wald, 1950): one enthusiastic seat cannot carry an option the other barely accepts, and a low value is the room saying it is unsure.`
- **Now, the sentence:** `Its value was only 0.15, far under the bar of 0.6 written down before the room ran, so I read it as a warning rather than as the room knowing better.`
- **Glossary:** "score and bar", "participant model", "maximin rule".
- **What the answer changes:** the name of the number the page reports, and whether a reader can tell it from the judge
  models' score.
- **Proposals:** (the sentence is the same in both: `Its score was only 0.15, far under the bar of 0.6 written down before the room ran, so I read it as a warning rather than as the room knowing better.`)
  - **A (recommended):** `The room does not average its participant models. It reads each option at the model that supports it least, and that weakest support is the option's score. The room picks the option whose score is highest. That is the maximin rule (Wald, 1950): one enthusiastic model cannot carry an option the other barely accepts, and a low score is the room saying it is unsure.`
    Says what the score is. The fact is the page's own: only the name is new.
  - **B:** `The room does not average its participant models. It reads each option at the model that supports it least and picks the option whose weakest support is highest. That is the maximin rule (Wald, 1950): one enthusiastic model cannot carry an option the other barely accepts, and a low score is the room saying it is unsure.`
    Words changed one for one. A reader who has just read that Jev's score counts may take 0.15 for Jev's.

### BO.25 The challenger

- **Where:** `rooms/index.html:259`, two places in one paragraph; the rest of it stays as it is
- **Now:** `Since 30 Oct 2026 a room can take a third agent that never votes. Each round this challenger writes up to three objections to the option in the lead, the judges read whether each one carries weight, and both agents have to answer every one that does before their final vote.` and `My challenger also comes from the same family as one of the agents and shares its blind spots, so whether it helps is measured over the rooms, not assumed.`
- **Glossary:** "participant model" and "challenger". `Agent` is not on the list of forbidden words; the ground is the
  glossary's first rule, one concept and one term.
- **What the answer changes:** nothing if BO.21 is B; with A the page otherwise calls the same models by two names.
- **Proposal (recommended with BO.21 A):** `Since 30 Oct 2026 a room can take a third participant model that never votes. Each round this challenger writes up to three objections to the option in the lead, the judges read whether each one carries weight, and both of the others have to answer every one that does before their final vote.` and `My challenger also comes from the same family as one of the two and shares its blind spots, so whether it helps is measured over the rooms, not assumed.`

### BO.26 The video's label and its description

- **Where:** `rooms/index.html:240` (`aria-label`) and `rooms/index.html:52` (the structured data), the same text
- **Now:** `A video: a decision about which secret scanner a security gate should use, the blind room it went to, two AI agents voting and arguing in two rounds, the room's answer on a condition, the code that followed it, and the decisions the rooms had checked by 24 Oct 2026.`
- **Glossary:** a room is a `decision room` at its first use, and the structured data is read apart from the page;
  "participant model".
- **What the answer changes:** what a screen reader and a search engine say about the video.
- **Proposals:**
  - **A (recommended):** `A video: a decision about which secret scanner a security gate should use, the decision room it went to blind, two AI models voting and arguing in two rounds, the room's answer on a condition, the code that followed it, and the decisions the rooms had checked by 24 Oct 2026.`
  - **B:** as A, with `two AI agents` kept (goes with BO.21 B).

### BO.27 Atlas Connect in the video's caption

- **Where:** `rooms/index.html:244`
- **Now:** `One room in two minutes: R-G of 17 Oct 2026, replayed from its own record at four times speed, with the real room in Atlas Connect. Recorded 24 Oct 2026; the narration is my voice, generated from my script.`
- **Glossary:** the proper names: each is defined at its first use. This is the only place on the site that names Atlas
  Connect, and it does not say what it is.
- **What the answer changes:** whether a reader knows what they see at the end of the caption's first sentence.
- **Proposals:**
  - **A (recommended):** `One room in two minutes: R-G of 17 Oct 2026, replayed from its own record at four times speed, with the real room in Atlas Connect, the phone app for partners and me. Recorded 24 Oct 2026; the narration is my voice, generated from my script.`
  - **B:** as it is.

### BO.28 The video itself, its captions and its posters

- **Where:** `media/rooms-en.vtt:37`, `media/rooms-en.vtt:57`, `media/rooms-en.vtt:73`, `media/rooms-en.vtt:105`; the
  same words are spoken in `media/rooms-en.mp4` and `media/rooms-en-916.mp4`, and the posters show `2 seats` as drawn text
- **Now:** `my machine seats two models from two families, Claude and GPT.`; `a fast judging model from TypeSafe`; `The weaker seat gives it only zero point one five.`; `a fast judging model scores, and I decide.`
- **Glossary:** "participant model", "judge model". It also says that changing what sf3d.fi has published is Petri's
  decision, and that it has not been made; this is the same video.
- **What the answer changes:** whether the video is made again. The captions follow the voice, so they cannot be changed
  alone: a caption that says other words than the narration is wrong.
- **Proposals:**
  - **A (recommended):** as it is. The caption under the video dates it (`Recorded 24 Oct 2026`), and new videos use the
    glossary. The guard then needs a named exception for this one captions file (adr.sws.029).
  - **B:** a new narration and render in the lab, for this page and for sf3d.fi together. The lines would be written there.

### BO.29 The decision rooms on the front page

- **Where:** `index.html:815`, the button on the Atlas plate, and `index.html:814`, the text above it
- **Now:** `How the decision rooms work`, the page's first and only mention, with no definition; the text above ends `And it carries its own tools for validating an idea and building it, so a project stays on its core instead of drifting.`
- **Glossary:** rule 3: the first use on a page carries the term and a one-sentence definition; and "room" is not used
  without one.
- **What the answer changes:** whether the front page says what a decision room is, or only the page behind the button.
  Round N.4 (13.11.2026) decided that the plate's text does not change; the glossary is newer.
- **Proposals:**
  - **A (recommended):** a sentence added to the end of the text: `A choice that would be hard to undo goes to a decision room: a structured debate between AI models from different model families, scored by judge models.` The plate grows by about two lines, to be looked at in the preview at both widths.
  - **B:** as it is, with the button taken as a link to the definition. The rule then has a recorded exception: a link's
    own text.

### BO.30 SEED on the front page

**Neither proposal below was taken** (29.12.2026); the text decided later the same day is under Decisions.

- **Where:** `index.html:1093`
- **Now:** `Every repo carries a SEED, a session changelog, machine-readable build info, lessons and decision records. Atlas mirrors them; the repo is the truth.`
- **Glossary:** the proper names: SEED is allowed and is defined at its first use.
- **What the answer changes:** whether a reader outside knows what the first word of the list means.
- **Proposals:**
  - **A (recommended):** `Every repo carries a SEED (its project brief), a session changelog, machine-readable build info, lessons and decision records. Atlas mirrors them; the repo is the truth.`
  - **B:** as it is.

### BO.31 The Atlas plate on the front page

- **Where:** `index.html:813`, the tagline under the name: the first text on the front page that says what Atlas is
- **Now:** `The backbone of the work: every project, every partner and every decision in one place, so nothing drifts from what matters.`
- **Glossary:** the proper name Atlas; decided in round LI.3.
- **What the answer changes:** where the front page introduces Atlas, and whether the fact in `docs/facts.json:61` and the
  README's product table change with it.
- **Proposals:**
  - **A (recommended):** `The control plane of the work: every project, every partner and every decision in one place, so nothing drifts from what matters.`
    One expression changes, and the introduction is the first thing read after the name. `docs/facts.json:61` holds the
    same sentence. It can stay, because the README introduces Atlas before its table and `check-site` does not compare
    this sentence; if it changes, the README's table is written again and pushed.
  - **B:** the tagline as it is, and the text under it (`index.html:814`) opens `Atlas is the control plane I built to run the work.`
    in place of `Atlas is how the work is run.` The README's words, but the reader meets `backbone` first.

The other places on the pages that speak of Atlas:

| Where | Now | Change |
|---|---|---|
| `index.html:814`, the plate's text | `Atlas is how the work is run.` and `It is also the library and the second memory: everything built, with the reasons behind it, kept beside the code.` | none with A: they go on from the tagline, which has introduced it |
| `index.html:808`, a chip on the plate | `The library of everything built` | none: one of three chips on what it holds, not an introduction |
| `index.html:804`, the video's caption | `Why I built Atlas · 1 min` | none: the video's title |
| `index.html:803`, the video's label | see BO.33 | BO.33 |
| `index.html:1091` and `index.html:1093`, section 05 | `committed drift and render baselines in Atlas` and `Atlas mirrors them; the repo is the truth.` | none: introduced earlier on the page |
| `index.html:8` and `index.html:14`, the descriptions | `MasterForge, Luviamo, Somnus, Atlas and more.` | none: a list of names. They change by BO.8 |
| The front page's structured data | Atlas is not in it | none (adr.sws.019: no entity for it) |
| `rooms/index.html:7`, `:13`, `:18`, `:21`, `:24`, `:41`, `:232`, the titles, alt texts and subject mark | `Atlas decision rooms` and `Atlas · decision rooms` | none: the name only, no description |
| `rooms/index.html:8`, `:14`, `:22`, `:42`, `:52`, the descriptions | Atlas is not named | none |
| `/hometeam/`, `/silent-context/`, `/reviewglass/`, `404.html` | Atlas is not named | none |

### BO.32 The documents behind the room texts

- **Where:** `docs/design/copy-v4-pages.md`, rows R.2, R.6, R.8 to R.11 and R.14; `docs/design/copy-v3.md:198` (BO.30);
  `docs/SEED-v5.3.0.md:184`, `docs/SEED-v5.3.0.md:186`, `docs/SEED-v5.3.0.md:189` (`seats`, `the room's value`);
  for `control plane`: `docs/design/copy-v3.md:69` (a note) and `docs/design/copy-v3.md:101` (or `:102` with BO.31 B),
  `docs/design/copy-v4-pages.md:1316` (BO.33), and `docs/LESSONS.md:674`, where the note says that round LI.3 changed the
  word
- **What the answer changes:** the record. No question of its own: each row follows its item above.

### BO.33 The Atlas video's label

- **Where:** `index.html:803` (`aria-label`)
- **Now:** `Atlas in about a minute: every AI session forgets when it closes, so I built a notebook they all share. A partner and I each have our own AI, and both write to the same place. Click to play with sound.`
- **Glossary:** the proper name Atlas; the README (`40ac5bd`) says `their own LLM agents` of the same thing.
- **What the answer changes:** what a screen reader's user hears first about Atlas: the label comes before the plate's name
  and tagline. A label describes the video and is not its transcript, so it may introduce Atlas in words the narration does
  not have. The narration says `notebook` and `our own AI`, and it does not change.
- **Proposals:**
  - **A (recommended):** `Atlas, the control plane I built for my projects, in about a minute: every AI session forgets when it closes, so I built a notebook they all share. A partner and I each have our own LLM agents, and all of them write to the same place. Click to play with sound.`
    `Notebook` stays, as the video's own picture of it. `Both` becomes `all of them`, because the agents are now many.
  - **B:** `Atlas, the control plane I built for my projects, in about a minute: every AI session forgets when it closes, so I built a notebook they all share. A partner and I each have our own AI, and both write to the same place. Click to play with sound.`
    Only the introduction is new; the partner's sentence stays in the video's words.

### The README's agreed wordings, looked for on the pages

The profile README at `40ac5bd` (pushed 29.12.2026) follows the glossary. Its agreed wordings against the five pages:

| The README's wording | On the pages |
|---|---|
| `team workspace` | the subject is not on any page |
| `models from two model families` | no page speaks of models by their `vendor` (the word stands only on Salpa Defence's card, `index.html:935` and `:936`, for the supplier); the rooms page says `two model families`, `two different model families` and `two families` |
| `a tamper-evident log: a Merkle tree, timestamped by three independent timestamp authorities` | the subject is not on any page. `Every room leaves a record` (`rooms/index.html:263`) is about the rooms' own records, and says nothing of a log |
| `a one-file independent verifier` | the subject is not on any page |
| `a model from another model family that sees only the evidence` | the subject is not on any page; `I read, decide and merge` (`index.html:1090`) is about pull requests |
| `their own LLM agents` | one place, in other words: BO.33 |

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
- **The glossary's other words.** `A panel of AI models` in the rooms page's heading, share image and alt text
  (`rooms/index.html:18`, `:24`, `:233`) is allowed inside the definition. `Seals its first vote`, `the judges` after the
  first `judge models`, `challenger`, `bar`, `outcome`, `pre-registered` and `maximin` match the glossary's rows.
- **The same words in another meaning:** a coin's `value`, a `chat thread`, `the next room`, GridGuard's `control room`,
  ReviewGlass's and SpectralForge's `panel`, a progress `bar`. `/hometeam/`, `/silent-context/` and `/reviewglass/` differ
  from the glossary nowhere.

## The rounds, as they could be asked

BO.1 to BO.4 are applied without a question. Then four at a time: BO.5 to BO.8, BO.9 to BO.12, BO.13 to BO.16, and
BO.17 to BO.19 (its third line). BO.20 follows from the others. The glossary: BO.21, BO.22, BO.24 and BO.29, then BO.26 to
BO.28 and BO.30. BO.23 and BO.25 have one proposal each and follow BO.21. Atlas: BO.31 and BO.33. BO.32 follows from the others.

## Decisions

Recorded here as they are taken, one row per answer.

| # | Question | Decision |
|---|---|---|
| BO.5 | The first cell of the hero's meta row | decided 29.12.2026: **A**, `<div><b>Full-stack AI Developer</b>Petri Korhonen</div>` |
| BO.6 | The leading sentence on the visible page | decided 29.12.2026: **A**, a paragraph under the heading of section 05: `I build AI systems end to end and lead the work around them: people, agents and decisions in one place.` |
| BO.7 | The browser title and the share titles | decided 29.12.2026: **A**, in all three: `Petri Korhonen, Full-stack AI Developer · Sunrise Software` |
| BO.8 | The descriptions in search and in shared links | decided 29.12.2026: **A**, in all three: `Full-stack AI Developer in Tampere, Finland. I build AI systems end to end and lead the work around them: people, agents and decisions in one place.` |
| BO.9 | The person's description in the structured data | decided 29.12.2026: **A**, `Full-stack AI Developer in Tampere, Finland. I build AI systems end to end and lead the work around them: people, agents and decisions in one place.` |
| BO.10 | What the person knows about | decided 29.12.2026: **A**, `"knowsAbout": ["Software development with AI agents", "Digital health software", "Clinical physiotherapy", "Extreme overclocking"]` |
| BO.11 | The two hackathon results | decided 29.12.2026: **A**, `"award": ["Second place, 12th CASSINI Hackathon, Espoo, 29 Nov 2026 (Team GridGuard)", "Third of fifteen, Since AI 2026, Turku, 8 Nov 2026 (Silent context)"]` |
| BO.12 | The person's other addresses | decided 29.12.2026: LinkedIn joins, `"sameAs": ["https://github.com/pkorrrhonen-cmd", "https://www.linkedin.com/in/petri-korhonen-8ab890434/", "https://sf3d.fi/"]`. The addresses are in the `profile` block of `docs/facts.json`, and the guard asks for each of them |
| BO.13 | The portrait's alt text | decided 29.12.2026: **A**, `alt="Petri Korhonen, Full-stack AI Developer, arms folded, in a dark polo shirt"` |
| BO.14 | The front page's share image | decided 29.12.2026: **A**, the same words with `TAMPERE, FINLAND · EST. 2025`. Drawn the same day: source `docs/mockups/og-front.html`, picture `images/og-front.jpg`. Petri looks at it before `index.html:15` and `index.html:23` point to it; until then the page shows `images/og-cover.jpg` |
| BO.15 | The author on the sub-pages | decided 29.12.2026: **A**, on all four: `"author": { "@type": "Person", "@id": "https://sunrisesoftware.app/#petri", "name": "Petri Korhonen", "jobTitle": "Full-stack AI Developer", "url": "https://sunrisesoftware.app/" }` |
| BO.16 | `/reviewglass/`, "Where it stands" | decided 29.12.2026: **A**, `Pre-alpha: I use it every day. Its first release, a Windows installer that is not code-signed, came out on 27 Dec 2026.` |
| BO.17 | ReviewGlass's state in `docs/facts.json` | decided 29.12.2026: **A**, the state stays; the record of what was checked moves to `b175463` and names the release |
| BO.18 | The SF3D AI Lab row | decided 29.12.2026: **A**, `Research notes on multi-agent cognition running on AMD RDNA4 hardware: lab notes, negative results included, and a news feed assembled by an agent.` |
| BO.19 | The SEED, its third line | decided 29.12.2026: `Role:       Full-stack AI Developer; founded Sunrise Software Oy, Tampere, Finland, in 2025` |
| BO.21 | The rooms page's description | decided 29.12.2026: **A**, in all four places: `Before I settle how my software is built, two AI models from two model families argue the decision blind, two judge models score the arguments, and I decide.` |
| BO.22 | The rooms page's lede | decided 29.12.2026: **A**, the text in the item above word for word: the glossary's definition first, and at the end `The rooms are part of Atlas, the control plane and shared record of everything I build.` |
| BO.23 | "How a room is built", the first paragraph | decided 29.12.2026: the proposal in the item above word for word |
| BO.24 | The room's score | decided 29.12.2026: **A**, the paragraph in the item above word for word (the page says that the score is the weakest support), and `Its score was only 0.15, far under the bar of 0.6 written down before the room ran, so I read it as a warning rather than as the room knowing better.` |
| BO.25 | The challenger | decided 29.12.2026: the proposal in the item above word for word: `a third participant model`, `both of the others`, `one of the two` |
| BO.26 | The video's label and its description | decided 29.12.2026: **A**, in both places: `A video: a decision about which secret scanner a security gate should use, the decision room it went to blind, two AI models voting and arguing in two rounds, the room's answer on a condition, the code that followed it, and the decisions the rooms had checked by 24 Oct 2026.` |
| BO.27 | Atlas Connect in the video's caption | decided 29.12.2026: **A**, `One room in two minutes: R-G of 17 Oct 2026, replayed from its own record at four times speed, with the real room in Atlas Connect, the phone app for partners and me. Recorded 24 Oct 2026; the narration is my voice, generated from my script.` |
| BO.28 | The video itself, its captions and its posters | decided 29.12.2026: **A**, all stay as published. `media/rooms-en.vtt` is a named exception in the guard (adr.sws.029) |
| BO.29 | The decision rooms on the front page | decided 29.12.2026: **B**, the sentence goes and the button is enough. The text ends as before the round, and a link's own text is a recorded exception to the glossary's rule 3 (adr.sws.029). Reason: the sentence raised the window height the product stage of section 02 needs from 700 to 745 px at the widths 1280 and 1440, and from 713 to 781 px at 1024, so at 1280 x 720 the stage gave way to the plain layout. *Overturned the same day: **A**, added to the end of the Atlas plate's text: `A choice that would be hard to undo goes to a decision room: a structured debate between AI models from different model families, scored by judge models.`* |
| BO.30 | SEED on the front page | decided 29.12.2026, neither A nor B: `Every repo carries its working instructions for the agents, a session changelog, machine-readable build info, lessons and decision records. Atlas mirrors them; the repo is the truth.` Petri: "SEED tiedostot ei enää ole olleet käytössä pitkään aikaan - tämä pitää korvata alan termillä tai nykyisellä rakenteella." Of the local checkouts only this repository still has a SEED file. The glossary's SEED row is corrected in Atlas |
| BO.31 | The Atlas plate on the front page | decided 29.12.2026: **A**, `The control plane of the work: every project, every partner and every decision in one place, so nothing drifts from what matters.` The same sentence goes to `docs/facts.json` and the README's product table, so that the surfaces say the same (see the tasks below) |
| BO.33 | The Atlas video's label | decided 29.12.2026: **A**, `Atlas, the control plane I built for my projects, in about a minute: every AI session forgets when it closes, so I built a notebook they all share. A partner and I each have our own LLM agents, and all of them write to the same place. Click to play with sound.` |
| LI.3 | What Atlas is introduced as, on every surface | decided 29.12.2026: `control plane`; confirmed a second time with the lesson of 18.9.2026 in view. The wordings on the pages are BO.22, BO.31 and BO.33 |

The whole round was decided on 29.12.2026 and applied to the five pages the same day, except the two references to the
share image (BO.14), which wait for Petri to see the picture. Line numbers above are those before the change.

### Tasks for the change itself

Beside the pages' own texts:

- `docs/facts.json:61`: Atlas's `text` is BO.31's sentence, changed with the plate, and the lab's row is BO.18's. Next,
  `node scripts/readme-facts.mjs <profile checkout>/README.md` writes the README's product table, which is pushed in the
  profile's own repository, and `check-site --readme` is run against it.
