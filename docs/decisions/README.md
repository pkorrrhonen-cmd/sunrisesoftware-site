# Decisions

One file per architecture decision, in the record shape Atlas uses for every system
(`id`, `title`, `context`, `decision`, `consequences`, `status`, `links`). The ids continue
the numbering Atlas already holds for this site (`adr.sws.001` and `002` were first recorded in
`model/systems/sw-sivusto.model.json`); this folder is the source and Atlas is the mirror.

A decision is `accepted`, `proposed` (waiting for Petri) or `superseded` (by a named later
decision). A decision is never deleted: a wrong one is superseded and the file says by what.

| Id | Title | Status |
|---|---|---|
| [adr.sws.001](adr.sws.001.md) | Static HTML with no build step | accepted, amended 17.11.2026 (adr.sws.025) |
| [adr.sws.002](adr.sws.002.md) | Editorial numbered-section architecture over the SaaS landing pattern | accepted |
| [adr.sws.003](adr.sws.003.md) | The SF3D history is a claim, a lead and a cryo chamber behind a button | accepted |
| [adr.sws.004](adr.sws.004.md) | Every status on the page carries a date; no relative-time copy | accepted, amended by 015 |
| [adr.sws.005](adr.sws.005.md) | Atlas is on the page as an instrument, and its plate is drawn | accepted, amended by 022 |
| [adr.sws.006](adr.sws.006.md) | The employer's applications are withheld until permission | accepted |
| [adr.sws.007](adr.sws.007.md) | The public GitHub profile is linked from the page | accepted |
| [adr.sws.008](adr.sws.008.md) | The React migration leaves the roadmap | proposed |
| [adr.sws.009](adr.sws.009.md) | Documentation follows the family standard | accepted |
| [adr.sws.010](adr.sws.010.md) | The look is the sunrise over the sea, palette A shifted a little toward C | accepted, amended 17.11.2026 (adr.sws.024) |
| [adr.sws.011](adr.sws.011.md) | Flow 1 is the direction of the page | accepted |
| [adr.sws.012](adr.sws.012.md) | The typefaces are Familjen Grotesk and Public Sans | accepted, amended 17.11.2026 (adr.sws.025) |
| [adr.sws.013](adr.sws.013.md) | Flow 4 is the page; SEED v3.0.0 records it | accepted |
| [adr.sws.014](adr.sws.014.md) | One source for the facts the page shares with the profile README | accepted 15.11.2026 |
| [adr.sws.015](adr.sws.015.md) | No product version numbers on the page; a status carries a date | accepted |
| [adr.sws.016](adr.sws.016.md) | The site serves the SCC2 app icons under /scc/ | accepted |
| [adr.sws.017](adr.sws.017.md) | The site answers for itself, with a 404 page and real icon files | accepted |
| [adr.sws.018](adr.sws.018.md) | The site gains pages, and the front page keeps the short version | accepted |
| [adr.sws.019](adr.sws.019.md) | The structured data names the products | accepted, amended 12.11.2026 and 29.12.2026 |
| [adr.sws.020](adr.sws.020.md) | HomeTeam's plates show its design mockups | accepted |
| [adr.sws.021](adr.sws.021.md) | ReviewGlass is shown by its own windows over a staged screen | accepted |
| [adr.sws.022](adr.sws.022.md) | Atlas and Somnus are shown by the sf3d.fi lab's explainer videos | accepted |
| [adr.sws.023](adr.sws.023.md) | Cloudflare adds only the analytics beacon to the served page | accepted |
| [adr.sws.024](adr.sws.024.md) | Small text on the page passes WCAG AA contrast | accepted |
| [adr.sws.025](adr.sws.025.md) | The typefaces are served from the site itself | accepted |
| [adr.sws.026](adr.sws.026.md) | The page is a story scrolled through: glass, a product stage, a carousel and a timeline | accepted 6.12.2026, not built |
| [adr.sws.027](adr.sws.027.md) | The public profile carries one title, one founding year and one core sentence | accepted 28.12.2026, amended 29.12.2026 (the core sentence withdrawn); on GitHub, and on the page since round BO |
| [adr.sws.028](adr.sws.028.md) | The profile facts live in one block and are guarded on every page | accepted 29.12.2026 |
| [adr.sws.029](adr.sws.029.md) | The public texts follow the shared glossary, and a phrase guard watches them | accepted 29.12.2026 |
| [adr.sws.030](adr.sws.030.md) | A card site kept in another repository has its facts and its check here | accepted 29.12.2026 |
| [adr.sws.031](adr.sws.031.md) | The site has a blog, written as Markdown and built by the repository's own script | accepted 29.12.2026 |
