# adr.sws.028: The profile facts live in one block and are guarded on every page

| | |
|---|---|
| Status | accepted (Petri, 29.12.2026, session 16, decision box) |
| Date | 2026-12-29 |
| Decided by | Petri Korhonen |
| Links | sws.site; the profile README (`pkorrrhonen-cmd/pkorrrhonen-cmd`) |
| Builds on | adr.sws.014 (one source for the shared product facts), adr.sws.027 (the title, the year, the leading sentence) |

## Context

adr.sws.014 put the products' states, years and addresses in `docs/facts.json`, and `check-site` compares the page and
the README with it. On 28.12.2026 the products agreed on every surface, while everything outside that file had drifted:
three titles, two founding years, an old description (LESSONS 28.12.2026). adr.sws.027 decided the words and noted that
nothing guards them.

On 29.12.2026 the site still says 2024 in the kicker, in the footer of all five pages and in the structured data, and
`Founder` in the structured data and in the hero's meta row. `check-site` was green the whole time.

## Decision

- **The profile facts live in the `profile` block of `docs/facts.json`**: the name, the title, the founding year, the
  leading sentence, the person's addresses, the dated events (date, name, subject, and the placing in words or `null`), and what was checked and
  when.
- **`check-site` checks every page of the sitemap, and `404.html`, against that block**, in CI:
  - the hero kicker, and the footer of every page, say `Est. <year>`
  - the structured data's `foundingDate` and every `jobTitle` equal the facts, and the front page has both
  - the Person's `sameAs` on the front page has every address of the facts
  - section 04 has the facts' events, in their order, each with its date, name, subject and placing, and no other event
  - an `award` in the structured data names an event of the facts with its placing
  - nowhere on any page: another founding year, another title for Petri, `Founder` as a label or an opening, another
    placing for a named event, the leading sentence opened as decided and continued otherwise, or the sentence withdrawn
    on 29.12.2026
- **`check-site --readme <path>` checks the profile README against the same block**: its opening starts with the title, it
  says the year, it carries the leading sentence whole, it does not carry the withdrawn one, and its `Recent`
  section has the same events. As with the product table, this runs in the session routine and not in CI.
- **The checks live in `scripts/profile.mjs` with their self-test**, which `check-site` runs first on every run: strings
  that must be caught and strings that must not, and whole pages and READMEs that are each broken in one way and must give
  exactly that failure. A check that cannot find its place (no kicker, no footer, no timeline) fails; it does not pass.
- **There is no pending record.** A page that differs from the facts fails until it is corrected.

## What the guard cannot see

- **LinkedIn.** It is Petri's own to edit and is read by eye.
- **The GitHub bio and the repositories' own fields** (descriptions, topics), which are not in any file it reads.
- **Pictures and videos.** `images/og-cover.jpg` has `EST. 2024` drawn into it, and the README's banner carries the title
  and a sentence as drawn text. A picture with a fact in it is looked at when the fact changes.
- **Whether a fact is true.** It compares surfaces with a file; the file is right only if its source was read.
- **A claim in words it does not know**, such as a new title without `AI`, `full-stack` or `Founder` in it.

## Consequences

- A fact changes in one place, and CI names every page that still says the old one.
- A new page, such as a blog, is checked from the day the sitemap names it: its footer needs the year.
- A new event goes into `docs/facts.json` in the same pull request as its entry in section 04, and then into the README.
- `check-site` failed on the pages of that morning, by intent, until round BO was applied (`docs/design/profile-site.md`).
  The guard and the corrected pages reached `main` in one pull request (PR #59, 29.12.2026).
- If round BO chooses a kicker or a footer without the year, the check for that place changes with it.
