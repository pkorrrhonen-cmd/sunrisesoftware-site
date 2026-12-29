# adr.sws.029: The public texts follow the shared glossary, and a phrase guard watches them

| | |
|---|---|
| Status | accepted (Petri, 29.12.2026, session 16, decision box: the guard fails the check) |
| Date | 2026-12-29 |
| Decided by | Petri Korhonen |
| Links | sws.site; Atlas `GUIDE-ATLAS-ALAN-TERMIT`; the profile README (`pkorrrhonen-cmd/pkorrrhonen-cmd`) |
| Builds on | adr.sws.014 (one source, referred to and not copied), adr.sws.018 (the rooms page uses the field's names), adr.sws.028 (the profile facts' guard, proposed) |

## Context

On 29.12.2026 Petri decided that every public surface (the site, the blog, the GitHub profile, LinkedIn, the videos) uses
the same terms, and that the glossary in Atlas, `GUIDE-ATLAS-ALAN-TERMIT`, is their source. This record
says how this repository follows it.

The rooms page was written on 13.11.2026, before the glossary. It calls one thing a panel and a room, one model a seat and
an agent, and the judge models judging models (`docs/design/profile-site.md`, BO.21 to BO.28). Nothing noticed, because no
check reads words for their meaning.

A list of forbidden words would not work here. `Value`, `room`, `thread` and `panel` are all in the glossary's list, and all
stand on these pages in another and right meaning: a coin's value, the GPU box in the next room, a chat thread, a panel in a
window.

## Decision

- **The glossary is Atlas's, and this repository refers to it.** No table and no definition is copied here. A term that is
  missing from it is added there before a public text uses it.
- **`scripts/terms.mjs` guards expressions, not words.** Each rule has the expression and the glossary's own term:

  | Forbidden | Where |
  |---|---|
  | `judging panel`, `Delphi panel`; a panel that agrees, disagrees, decides, votes or is called something; `ask my panel` | everywhere |
  | `a room of models` | everywhere |
  | `judging model` | everywhere |
  | `the room's value`, `a low value is the room ...`, `value was only 0.15` (a value from 0 to 1) | everywhere |
  | `team room`, `seat program`, `outcome batch`, `management room`, `artifact channel` | everywhere |
  | `Claude Code thread`, `coding chain` (a session by another name) | everywhere |
  | `seat`, `seats` | only in a text about the rooms: its file name has `rooms`, or it says `decision room` |

- **It reads** every page of the sitemap and `404.html` (the text, the alt texts and labels, the descriptions, the
  structured data and the scripts; not comments or styles), the captions under `media/`, and `docs/facts.json`; with
  `--readme`, the profile README too. `node scripts/terms.mjs <file>` reads any other text, such as a draft for the blog or
  LinkedIn.
- **Its self-test is in the same file** and `check-site` runs it first on every run: each rule has strings it must catch,
  no rule may catch any of the strings in their right meaning, and a rule without a string of its own fails the test.
- **One named exception: `media/rooms-en.vtt`** (Petri, round BO.28, 29.12.2026). The captions belong to a video published
  on sf3d.fi on 24.10.2026, before the glossary, and captions follow the voice: words the narration does not say would be
  wrong captions. The exception (`EXCEPTIONS` in `scripts/terms.mjs`) names the file, the reason and the four expressions it
  keeps (`seats`, `judging model`, `seat`, `judging model`). Any other finding in the file still shows, and so does an
  exception the file no longer needs. The posters' `2 seats` is drawn text, which the guard does not read. A new video
  follows the glossary and gets no exception.
- **One named exception to the glossary's rule 3** (Petri, round BO.29, 29.12.2026). The rule asks for a term and its
  definition at the first use on a page. The text of a link or a button may name a term without defining it when the link
  leads to the page that defines it: the front page's button `How the decision rooms work` leads to `/rooms/`, whose first
  paragraph is the definition. It covers the link's own text only, not the text beside it. `scripts/terms.mjs` does not
  check definitions, so the exception stands in this record and has nothing to except in the script.
- **A finding fails the check, in CI too.** `check-site` names the file, the line and the glossary's term, and exits with 1;
  so does `node scripts/terms.mjs <file>` on a draft. In the first step (PR #59) it only showed its findings; since the
  acceptance, with round BO's texts on the pages, `TERMS_FAIL` in `scripts/terms.mjs` is `true`. On every run `check-site`
  first gives a made-up finding to the same step that fails the real ones, so a guard that finds and lets through is
  itself a failure (LESSONS 11.11.2026).
- **The glossary's version** is written in `scripts/terms.mjs` (`GLOSSARY`: the slug, the version, the day it was read) and
  printed on every run. The newest one is read with `atlas_get_artifact` by the slug, which always answers with the newest
  version. A session that writes a public text reads it first; when the version is newer than the one in the file, it reads
  the change log, adds or removes rules, and updates the version.

## What the guard cannot see

- **Meaning.** `Room`, `value`, `agent` or `thread` alone in the glossary's sense passes; so do the words of the list that
  have no expression to hold on to: `vault`, `seal`, `door`, `crystal`, `channel`, `chain`. A reader reads for them.
- **A missing definition.** The glossary asks for the term and one sentence at its first use on a page. The guard does not
  know whether a sentence defines anything. Today's cases (BO.22, BO.27, BO.29, BO.30) were found by eye, and
  whether a link's text falls under the exception above is read by eye too.
- **What a video says or shows**, and text drawn into a picture. It reads the captions, which follow the voice.
- **LinkedIn, the GitHub bio and the repositories' own fields**, unless their text is given to it as a file.
- **A newer glossary.** CI does not reach Atlas, so an old version number does not fail anything.

## Consequences

- On 29.12.2026, before round BO, the guard found 17 places in this repository, all in `rooms/index.html`, beside the four
  excepted ones. The texts decided in round BO (BO.21 to BO.26) took all 17 away.
- A blog page is read from the day the sitemap names it. Mockups and documents are not read, as they are not public texts of
  the site.
- A word that comes to be used wrongly gets a rule and its strings in the same change.
