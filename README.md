# Sunrise Software site

Source of **https://sunrisesoftware.app/**, the company site of Petri Korhonen / Sunrise
Software Oy. Self-contained static pages (inline CSS and vanilla JS) plus `images/` and
`media/`, with the typefaces self-hosted under `fonts/` (adr.sws.025). There is no build step (adr.sws.001).
Working practices are in `CLAUDE.md`; the design and content spec is the SEED in `docs/`.

## Status

Production serves **V7**: the front page is a story scrolled through (adr.sws.026, decided 6.12.2026 and built
a section at a time the same day), and the site has its own pages (adr.sws.018, since 13.11.2026). The spec is
`docs/SEED-v5.3.0.md`, the mockup `docs/mockups/flow-5.html` and the decisions `docs/design/look-2026-12.md`.
The texts are in `docs/design/copy-v3.md` (the front page) and `docs/design/copy-v4-pages.md` (the sub-pages,
section 04 and what changed since), and the status round that led to V6 is `docs/design/review-2026-11.md`.

- **The front page**: the hero, §01 The connection, §02 the four products on a stage that sticks to the screen
  (PR #45), §03 eight more in a carousel of glass cards with one detail panel (PR #49), §04 Recent as a timeline
  of dated entries with pictures (PR #55), the SF3D history behind a button, §05 Approach and §06 Correspondence.
- **The sub-pages**, each live since 13.11.2026: `/silent-context/` (PR #9), `/rooms/` (PR #11),
  `/reviewglass/` (PR #13) and `/hometeam/` (PR #16).

Machine-readable state and the open items: `docs/BUILD_INFO.json`.

## Layout

```
index.html              the front page (inline CSS + JS: the sky, reveals, the stage, the carousel, the timeline, the chamber, the lightbox)
silent-context/         a sub-page: index.html with the front page's frame copied in (SEED 2.1); paths start from /
404.html                served for every unknown address (adr.sws.017)
favicon.ico             16, 32 and 48 px, and icon-192.png, icon-512.png, icon-maskable-512.png,
                        apple-touch-icon.png, site.webmanifest: the files a crawler, a browser and
                        a phone ask for by name, all drawn by scripts/icons.py
images/                 page images, WebP first with JPG or PNG fallback; og-cover.jpg and og-<page>.jpg
media/                  the clips and their posters
scc/                    the SCC2 install icons (adr.sws.016), not part of this site's navigation
source-assets/          original product screenshots, the sources of images/
scripts/check-site.mjs  the check CI runs over every page the sitemap names (no dependencies)
scripts/facts.mjs       reads docs/facts.json, checks the page's statuses against it, renders the
                        profile README's product table; its self-test runs in every check (adr.sws.014)
scripts/readme-facts.mjs  writes the profile README's product table from docs/facts.json
scripts/icons.py        draws the icon files from the sun mark; run by hand, output committed (needs Pillow)
.github/workflows/      CI: node scripts/check-site.mjs on pull requests and main
CLAUDE.md               working practices for Claude Code sessions
docs/
  SEED-v5.3.0.md        the spec of V7, which is what production serves: the page as a story scrolled through
                        (glass, stage, carousel, timeline); the earlier versions are in docs/archive/
  design/               copy-v3.md (every text, decided), apps-v3.md (every image, decided), look brief,
                        review-2026-11.md (the status round and its decisions),
                        decision-method.md (how lists are decided: four boxes a round, and why it works),
                        profile-readme.md (the profile README read against the page, rounds GH-A to GH-G)
  facts.json            the facts the page shares with the profile README (adr.sws.014)
  mockups/              the mockup rounds (look, flow, type) with captures; flow-4.html is the reference;
                        og-<page>.html are the share images' sources, silent-context/ the sheets of rounds I and J
  CHANGELOG.md          what each session changed and why (newest first, Finnish)
  BUILD_INFO.json       state, sources checked, next items (the only open-items list)
  LESSONS.md            mistakes and the rule each one produced (Finnish)
  decisions/            one file per decision, Atlas record shape, ids adr.sws.NNN
  archive/              superseded concepts and SEEDs (v2.0.0, the v2.1.0 draft, v4.0.0, concept-v3)
  SESSION-CLOSE-*.md    thread close-outs: result, rounds, decisions, lessons, open items (Finnish)
```

## Develop

No build. Serve the folder with any static server; Wrangler mimics the Cloudflare Pages runtime
most closely.

```
npx wrangler pages dev .
```

```
npx serve .
```

Run the checks CI runs (add `--links` to also HEAD-check every external link; CI does not):

```
node scripts/check-site.mjs
```

The profile README's product table is written from `docs/facts.json`; give the path to a checkout
of `pkorrrhonen-cmd/pkorrrhonen-cmd`. The first command rewrites the table, the second checks it:

```
node scripts/readme-facts.mjs ../github-profile/README.md
```

```
node scripts/check-site.mjs --readme ../github-profile/README.md
```

## Deploy

Production is Cloudflare Pages with Git integration: a push to `main` deploys to
https://sunrisesoftware.app/ and every other branch or pull request gets a preview URL
(`*.pages.dev`). Build command none, output directory `/`. Rollbacks and build logs are in the
Pages dashboard. Manual fallback, rarely needed:

```
npx wrangler pages deploy . --project-name=sunrisesoftware-site
```

CI (`.github/workflows/ci.yml`) is a gate on pull requests and `main`; it does not deploy.

## Documents

- Before editing copy or layout, read the current SEED (`docs/SEED-v5.3.0.md`). Copy lives in
  `docs/design/copy-v3.md` and `docs/design/copy-v4-pages.md`, images in `docs/design/apps-v3.md`;
  the SEED indexes them and holds the design system.
- Every status on the page carries a date and never a product version number (adr.sws.004,
  amended by adr.sws.015); the footer revision date must equal `BUILD_INFO.updated` (CI checks).
- Atlas holds a mirror of this repo (`model/systems/sw-sivusto.model.json`, `sw-sivusto.STATUS`).
  The repo is the truth, the mirror follows through the proposals channel.

## Licence

No open-source licence is granted. The site's text, design and images are the property of Sunrise Software Oy and the people pictured; the repository is public so the work can be read, not reused.

---
Sunrise Software Oy · Tampere, Finland
