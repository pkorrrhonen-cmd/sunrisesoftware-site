# adr.sws.027: The public profile carries one title, one founding year and one core sentence

| | |
|---|---|
| Status | accepted (Petri, 28.12.2026, session 15, rounds BH, BI and BM, decision boxes) |
| Date | 2026-12-28 |
| Decided by | Petri Korhonen |
| Links | sws.site; the profile README (`pkorrrhonen-cmd/pkorrrhonen-cmd`); adr.sws.006 (the employer, unchanged); adr.sws.014 (the shared product facts); overturns the last clause of round GH.21; `docs/design/profile-readme.md`, session 15 |

## Context

On 28.12.2026 the three places where Petri is public were read on the same day. The site's structured data called
him `Founder` and the footer said `Est. 2024`. The profile README began "Founder of Sunrise Software Oy ...
established 2024" and described Atlas as it stood in September. LinkedIn said "Founder & AI Developer" and "founded
in 2025". The product rows, which adr.sws.014 keeps in one guarded file, agreed everywhere; everything outside that
file did not. Petri's aim: one line across the surfaces, readable by a person and by a model reading for a person.

## Decision

- **The title is `Full-stack AI Developer`**, the same on every surface. It claims no rank; the evidence under it
  carries the rest.
- **Leading is a verb, not a title**: `I build AI systems end to end and lead the work around them: people, agents
  and decisions in one place.`
- **`Founder` leads nowhere**: not a headline, not the page's `jobTitle`. It stays as a clause in body text (`the
  company I founded in 2025`); the company's own structured data keeps its `founder`.
- **The company was founded in 2025.** `Est. 2024`, `foundingDate` 2024 and "established 2024" are wrong. Round
  GH.21 (15.11.2026) had let the company's 2024 stand without asking.
- **The core sentence**, in Petri's words "mitään ei rakenneta miten sattuu vaan järjestelmä itsessään kehittyy
  mukana ja kaikki menee lokeihin", is on every surface as: `None of it is improvised: the work runs inside a system
  that records every decision and every change, and that system is developed along with the products.`
- **The evidence comes in one order**: Atlas as the way the work is led (operations centre, collaboration space, the
  hackathon's code channel, decisions and their trace), then the hackathons, then the commercial products, then the
  rest.
- **The day work is described without the employer's name** on the site and on GitHub (adr.sws.006).
- **Overclocking**: 25 years in all, ten of them professionally as SF3D (2006 to 2016). Both figures are true; a
  surface says which it means.
- **A new visual for the profile takes its look from Atlas**: fonts, colours and box style are read from the Atlas
  repository before anything is drawn.

## Consequences

- GitHub carries the decision since 28.12.2026 (README, banner, bio, repository fields; profile commit `3ff8988`).
- Nothing on the site is changed by this decision. The page changes together with Petri, a round at a time: the
  hero kicker and the footer (`Est.`), the structured data (`foundingDate`, the Person's `jobTitle` and what it lacks),
  the SEED's footer line. Until then the README and the page disagree on the year, knowingly, and
  `docs/BUILD_INFO.json` lists it.
- LinkedIn is Petri's own to edit.
- These facts are guarded by nothing yet. `check-site` reads the product rows only; a title, a year or an event can
  drift between the surfaces as before. A guard for them is planned with Petri and is not part of this decision.
- A count of systems, modules or decisions goes onto a surface only with its date, or not at all: the old banner
  showed September's counts for three months.

## Amended 29.12.2026

- **The core sentence is withdrawn.** Petri, 29.12.2026: he had not approved `None of it is improvised`, and it is not
  a line he wants under his name. It stands on no surface. `scripts/profile.mjs` forbids it on every page and in the
  profile README (adr.sws.028). The title of this decision keeps its words as the record of 28.12.2026; what the
  surfaces share is the title, the founding year and the leading sentence.
- **What GitHub says in its place**, in Petri's words: `The work is organized and controlled in Atlas, a control plane
  I built for this purpose: plans, decisions, every change and logs in one place, and nothing is done without an audit
  trail.` (profile commits `e286304` and `40ac5bd`). The banner's second line: `Plans, decisions and every change in
  one place. Nothing is done without an audit trail.`
- **Atlas is introduced as a control plane** on every surface (the shared glossary `GUIDE-ATLAS-ALAN-TERMIT`; Petri
  confirmed it twice on 29.12.2026, the second time with `docs/LESSONS.md` of 18.9.2026 in front of him). This reverses
  the wording choice of 18.9.2026 and of round GH.14.
- **LinkedIn's headline** carries the day roles and `Founder, Sunrise Software` after the title. This is LinkedIn's
  own form; on the site and on GitHub `Founder` still leads nowhere.
- **The CASSINI team's models** are written `Mistral, Claude or GPT` on every surface.
- **The page carries the decision since round BO** (session 16, `docs/design/profile-site.md`): the kicker, the footers,
  the structured data, the hero's label, the titles and the descriptions.
- **The guard this decision lacked** is adr.sws.028.
