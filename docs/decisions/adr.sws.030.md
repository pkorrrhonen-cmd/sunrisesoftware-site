# adr.sws.030: A card site kept in another repository has its facts and its check here

| | |
|---|---|
| Status | accepted (Petri, 29.12.2026, session 16, decision box: "Faktat ja tarkistus tänne"); the details marked below are the session's proposals |
| Date | 2026-12-29 |
| Decided by | Petri Korhonen (the form) |
| Links | sws.site; https://innovasystems.fi/; `docs/design/cards.md` (what was read, round BQ) |
| Builds on | adr.sws.014 (one source for shared facts), adr.sws.028 (the profile facts' guard), adr.sws.029 (the glossary's phrase guard) |

## Context

innovasystems.fi is a static card for Innovasystems Oy, in Finnish and in English, live since 10.12.2026. It names Petri
as one of the company's two founders and Luviamo as its first product, so it shares facts with this site, the profile
README and LinkedIn. Its source is the folder `innovasystems/` in the private repository `Sunrisesoftware-app/Luviamo`,
and it is deployed by hand with wrangler to the Cloudflare Pages project `innovasystems`. Nothing compared it with the other
surfaces.

## Decision

Petri's choice, 29.12.2026:

- **The source stays where it is**, and so does the way it is deployed.
- **The card's facts and its check live in this repository.**

The session's proposals for how, open to change without a new decision:

- **The facts are the `cards` block of `docs/facts.json`**: the addresses and languages, where the source is, how it is
  deployed, the company's name, business id, town, product and number of founders, Petri's name and role in the card's own
  words, and what was read and when.
- **The block says what the card says, not what it ought to say.** A difference from the profile is a question for Petri in
  `docs/design/cards.md`, never a failing check.
- **This repository is public, so the block is narrow.** It has only what the live card publishes, and of that only what the
  check needs. The street address, the e-mail addresses and the other founder's name are left out, and none of the source is
  copied here.
- **`scripts/cards.mjs` checks the live card**, run by `node scripts/check-site.mjs --cards`:
  - both addresses answer 200 with the page asked for, in its own language and with its own canonical address
  - the company's facts, the number of founders, and Petri's name and role, in the text and in the structured data
  - the glossary's forbidden expressions on the English page
  - the profile guard's rules on what the card says of Petri: his title, the job title in the structured data, the placings,
    and the founding year of Sunrise Software if the card names it. A founding year of the card's own company is compared
    with the card's facts, not with the profile
- **Whether the card lets AI crawlers in is a fact, and the check compares the live card with it** (the orchestrating
  session's proposal, 29.12.2026). `ai_crawlers` in the `cards` block is `blocked` or `allowed`, and `--cards` reads the
  card's `/robots.txt` and fails when `GPTBot` or `ClaudeBot` is treated otherwise on either page. Today it says `blocked`,
  because Cloudflare adds such a block. Round BQ.7 decided that the block goes. When the live file has been read without it, the
  fact turns to `allowed`, and from then on a block that comes back is a failure. Between the two moments `--cards` fails, as
  the card and the fact disagree.
- **It needs the network, so it is never in CI.** The session routine runs it, as it runs `--links` and `--readme`. CI runs its
  self-test and checks the shape of the block.
- **A change to the card** is made in its own repository, deployed there, and followed here by the facts and a run of `--cards`.

## What the check cannot see

- **The source.** It reads the live page, so a change that is committed and not deployed does not show.
- **The Finnish page against the glossary.** The phrase guard has English expressions only; the Finnish page is read by eye.
- **The street address, the e-mail addresses and the other founder**, which are not in the facts.
- **Whether a statement is true**, and whether the words fit the profile. That is round BQ.
- **Files beside the two pages** other than `robots.txt`: the icon, a sitemap.
- **A crawler stopped in another way.** `robots.txt` is a request; a firewall rule that refuses a crawler does not show in it.

## Consequences

- A card changed without its facts fails `--cards` in the next session that runs it, not on the day it is deployed.
- Status 200 alone is not taken as proof: this card answers every unknown address with its Finnish front page and 200.
- Another card site is a new entry in `cards.sites`, with no new code as long as it is built the same way.
