# CLAUDE.md: working practices for the Sunrise Software site

The company site at https://sunrisesoftware.app/ (repo `pkorrrhonen-cmd/sunrisesoftware-site`).
Static pages, no build step. Read `README.md` for layout and deploy, and the current
`docs/SEED-v5.3.0.md` for the design system and the site's architecture, with
`docs/design/copy-v3.md` (every text on the front page) and `docs/design/apps-v3.md` (every
image), before editing copy or layout. V7 is live since 6.12.2026; the spec of V6 is
`docs/archive/SEED-v4.1.0.md`.

## Documents and where things go

| What | Where |
|---|---|
| Design system, page architecture, locked copy | `docs/SEED-vX.Y.Z.md` (versioned by file; superseded versions in `docs/archive/`) |
| What a session changed and why | `docs/CHANGELOG.md` (newest first, "Sessio N (pvm): aihe") |
| Machine-readable state and the open items | `docs/BUILD_INFO.json` (`next` is the only open-items list; a repo this small has no BACKLOG) |
| Decisions | `docs/decisions/adr.sws.NNN.md`, one file per decision, Atlas record shape |
| Mistakes and the rule each one produced | `docs/LESSONS.md` |
| Working practices | this file |
| Text drafts for the profiles | `docs/text base/` in the main checkout: kept on disk, ignored by git, never committed |

The same fact lives in one place; everywhere else is a reference. When CLAUDE.md and the SEED
disagree, CLAUDE.md wins on working practice and the SEED wins on the page.

## The site is edited together, not alone

`index.html` and every sub-page change only together with Petri, as agreed, and after the
planning for a revision is concluded (Petri, 17.9.2026). A session may research, draft the
SEED, write decisions and documentation on its own; it does not edit a page, delete or add
images, or generate page assets on its own initiative. Files beside the pages (`404.html`, the
icon files, `_headers`, `sitemap.xml`, `scripts/`) are a session's own work when a decision
covers them. The plan for a revision lives in the SEED and the
open decisions in `BUILD_INFO.next`. Lists of decisions are taken through question boxes, about
four items a round, each with the current text and alternatives; a recommended option with new
wording is shown verbatim and marked as a proposal. The method, why it works and the seven-step
guide: `docs/design/decision-method.md` (Atlas artifact `SUNRISE-TYOTAPA-PAATOSLAATIKOT`).

## This repository is public

Nothing private is written into it: not into a tracked folder, a commit message, a pull request, the CHANGELOG or
`BUILD_INFO.json` (Petri, 28.12.2026). Before creating a file, decide whether its content is public; when unsure it is
not, and it stays outside the repository. A public record says what changed, not what private matter stood behind it.
On Petri's machine local git hooks stop a commit or a push that carries a listed term: a stop is a finding to read and
to tell him about, never something to go around, and a tool's refusal is not worked around with another tool.

A fact is searched in this repository's design and decision files before Petri is asked for it, and a question names
what his answer changes. A condition on what he publishes comes from his instructions or an accepted decision, not
from another project's record (LESSONS 28.12.2026).

## Rules for the page

The rules below hold once their decision is accepted; a `proposed` decision in
`docs/decisions/` is a rule only after Petri accepts it.

- Every status on the page carries a date, never a product version number (adr.sws.004 as
  amended by adr.sws.015: versions typed by hand are stale the day after). No "coming soon",
  "recently", "within the month". The footer carries the revision date and CI fails when it
  differs from `BUILD_INFO.updated`.
- None of the employer's applications, workspaces or names on the page until Petri has cleared
  it with the employer (adr.sws.006). CI forbids the name across the whole of `index.html`.
- The SF3D history is a claim, a lead and a cryo chamber behind a button after §03 (SEED v3
  §3.4). It does not grow back into a full section. Ember (`#D96B3A`) appears only in its section
  mark; the chamber uses the cryo palette.
- On-site copy: English, first person singular, no em dashes (commas, colons, or restructure),
  no hero statistics, no generic adjectives. Author name Petri Korhonen. The company name
  appears only in the footer, the meta row and the structured data.
- The public profile carries one title (`Full-stack AI Developer`), one founding year (2025) and one leading sentence on
  every surface: the site, the profile README and LinkedIn (adr.sws.027). A text that already exists on a surface is
  rewritten against it: the current words, the proposal beside them, and what stays and what goes. A new visual for
  the profile takes its fonts, colours and box style from Atlas's current look, read from the Atlas repository before
  anything is drawn.
- Every public surface uses one glossary: the site, the blog, the profile README and its banner, LinkedIn and the
  videos take the public term of the Atlas artifact `GUIDE-ATLAS-ALAN-TERMIT` for every concept it lists
  (Petri, 29.12.2026). The newest version is read before a public text is written or reviewed. A term is defined in
  one sentence on its first use on a page; a term the glossary lacks is asked into it before it is used; and a term
  changed on one surface is carried to the others in the same session. The glossary is Atlas's, this repository
  only refers to it. `scripts/terms.mjs` fails the check on an expression the glossary does not use (adr.sws.029);
  the card sites (adr.sws.030) are surfaces too.
- Facts on the page come from the product repos (`BUILD_INFO.json`, `README.md`, the live
  site), checked in the session, never from memory. The CHANGELOG entry says what was checked.
  The facts the page shares with the profile README (`github.com/pkorrrhonen-cmd`) live in
  `docs/facts.json` (adr.sws.014): a product's state, year and address are checked from its repo
  into that file, `check-site` checks the page against it, and `scripts/readme-facts.mjs` writes the
  README's product table from it. A year is the product's commercial use or release (Petri
  15.11.2026), not the company's or the repository's.
- Images: WebP first with a JPG or PNG fallback under `images/`; source screenshots under
  `source-assets/`. Every image gets `loading="lazy"` (except above the fold) and an alt text
  that describes the screen, not the product.
- Product plates show the real product (a capture or clip); Somnus and Atlas, which have no public
  surface, show the sf3d.fi lab's explainer videos (adr.sws.022, both since 15.11.2026), and no drawn
  instrument is left on the §02 plates (`docs/design/apps-v3.md`). HomeTeam shows screens
  cut from its design mockups, with no child's name or family surname in any file (adr.sws.020).
  ReviewGlass is shown by its own windows, drawn by its own code with a staged core, over a staged
  screen (adr.sws.021, `docs/mockups/reviewglass-mockup.py`). Petri 13.11.2026: real mockups
  replace the other drawings too, one product at a time, each with its own decision.
- Spec strips carry no technology names; the AMD mention is exactly "AMD R9700 sample program ·
  white paper in progress".
- Each subject worth presenting has its own page under its own directory, with the same frame
  and a button back to the front page; the front page keeps the short version (adr.sws.018).
  A page links the long writing where it was published instead of copying it.
- A check that forbids something carries a self-test in the same file: strings that must match
  and strings that must not. A guard whose failure looks like success is not a guard
  (LESSONS 11.11.2026).

## Session routine

1. Start: `git fetch origin`, then `git rev-list --left-right --count origin/main...HEAD`. If
   main is ahead, branch from `origin/main`. Read the top CHANGELOG entry, `BUILD_INFO.json`
   and `LESSONS.md`.
2. Work on a branch, one PR, squash merge. Cloudflare Pages gives every branch a preview URL:
   look at it, at desktop and at phone width, before merging.
3. Verify: `node scripts/check-site.mjs` (CI runs the same script). `--links` also checks the
   external links, which CI does not do. `--readme <profile checkout>/README.md` also checks the
   profile README's product table and its profile facts against `docs/facts.json`, which CI cannot do.
   `--cards` also fetches the card sites whose source lives in another repository (innovasystems.fi) and
   compares them with the `cards` block of `docs/facts.json` (adr.sws.030); CI does not read the network.
4. End: a CHANGELOG entry; `BUILD_INFO.json` (`version`, `updated`, `state`, `next`); the
   footer date; `LESSONS.md` if a mistake taught something; a decision file if a decision was
   made; the SEED if the spec changed. The session is not over before this list is done.
5. Atlas mirror: when the Atlas MCP is reachable, write `sw-sivusto.STATUS` with
   `atlas_put_status` (read first, merge, then write) and send decision changes to
   `model/systems/sw-sivusto.model.json` through the proposals channel. Truth hierarchy, as in
   every Sunrise repo since 29.7.2026: repo `main` is the document truth, Atlas is the mirror.

## Deliverable formatting

- Conversation and commit messages in Finnish; commit subject "Sessio N: aihe".
- Code, on-site copy, README, SEED and decision files in English; CHANGELOG and LESSONS in
  Finnish (family practice).
- Never use em dashes in documents or copy. Each shell command in its own code block.
