# adr.sws.019: the structured data names the products

| | |
|---|---|
| Status | accepted (Petri, 11.11.2026, round 1 of the status review); amended 12.11.2026 (round H, a sub-page's own video) and 29.12.2026 (round BQ, a product's publisher; round BP.13, the blog) |
| Date | 2026-11-11 |
| Decided by | Petri Korhonen |
| Amends | the decision of 18.9.2026, "JSON-LD for Organization and Person only" (SEED v3.0.0 section 5.3) |
| Links | sws.site |

## Context

On 18.9.2026 Petri decided that the page's JSON-LD describes the company and the person and
nothing else, to keep the structured data honest and small. That held while the question was
what a search engine shows for the company's name.

The question has changed. A reader now often arrives through a machine that was asked what
Sunrise Software makes, and that machine finds the products only as prose and links. Nothing on
the page says in a machine-readable way that `masterforge.app`, `luviamo.app`,
`virustutka.app`, `ultragravel.app`, `tilastosilta.fi` and `sf3d.fi` belong to the same
company, which is also the fact a search engine uses to connect them.

## Decision

The front page's `@graph` gains, beside the Organization and the Person:

- a `WebSite` with `name`, `url` and `publisher` pointing at the Organization
- `sameAs` on the Organization naming the product domains and the GitHub profile
- one `SoftwareApplication` per product anyone can open, each with `name`, `url`,
  `applicationCategory`, `operatingSystem` where it means something, and `author` pointing at
  the Person and `publisher` pointing at the Organization. These are five: MasterForge,
  Luviamo, Virustutka, Ultra Gravel and TilastoSilta. An entity promises an application the
  reader can use, and that promise does not hold for SpectralForge (closed beta), ReviewGlass (a
  repository rather than a service), Somnus, Atlas, Salpa Defence or HomeTeam, so none of them
  gets one
- SF3D AI Lab as a `WebSite` with its own description and `author` pointing at the Person: it is
  a research lab site, as the page says, not an application. Round C on 11.11.2026 had it as the
  sixth application; corrected on 12.11.2026 before it shipped (copy-v4-pages.md D.1)
- `logo` on the Organization, pointing at `/icon-512.png` (adr.sws.017)

A sub-page carries only what it is about: a `WebPage` with `isPartOf` the WebSite, plus the one
`SoftwareApplication` or `CreativeWork` that page describes. No entity appears on a sub-page
that the front page does not also know.

No entity carries a version number, a price, a rating or a review count. Those age silently,
and a rating nobody gave would be a lie in a machine-readable field (adr.sws.015 is the same
rule in the same spirit).

## Consequences

An answer engine asked about the company finds a list of products with their addresses instead
of prose it has to parse. A search engine can connect the product domains to the company.

The structured data is now a place where a fact can go stale, so it joins the page in the
session routine: a product's row is checked from its repository or its live service in the same
session as any page change that touches it, and a product that stops being live loses its
entity in the same pull request as its status line changes.

The 18.9.2026 decision is not withdrawn in spirit: the structured data still describes only
what the page itself says, and it still carries no claim the page does not make.

## Amendment, 12.11.2026: a sub-page's own video

Decided by Petri in round H of `docs/design/copy-v4-pages.md`, while the copy of `/silent-context/`
was decided.

A sub-page whose lead medium is a video of its own describes that video as a `VideoObject`
(`name`, `description`, `thumbnailUrl` the poster, `contentUrl` the site's own file, `uploadDate`,
`duration`), so that a search engine can show the video for the page. This is the one entity a
sub-page may carry that the front page does not, because the video plays only on its page (SEED
v4.0.0 section 3.6). It carries no view count, no rating and no interaction statistics, for the
same reason as the rest of this decision.

A sub-page about something that is code rather than a service describes it as a
`SoftwareSourceCode` (`codeRepository`, `license`, `programmingLanguage`, `author` the Person). The
front page's graph gains the same entity in the same pull request, so the rule that a sub-page names
nothing the front page does not know still holds for everything but the video. The first is Silent
context: `/silent-context/` carries `WebPage`, `SoftwareSourceCode` and `VideoObject`.

## Amendment, 29.12.2026: the publisher can be another company

Decided by Petri in round BQ of `docs/design/cards.md` (BQ.1, BQ.1b), after Luviamo's own page and the card of its company were
read against this site: both name Innovasystems Oy, while this site's data named Sunrise Software Oy.

A product's `publisher` is the company that publishes it. When that is not Sunrise Software Oy, it is written as an
`Organization` with its own `name` and `url`, and the product's plate names the company in its text, because the structured
data still says only what the page says. The product's address then leaves the `sameAs` of Sunrise Software Oy, as that list says
whose addresses they are. `author` stays the Person.

The first is Luviamo: its publisher is Innovasystems Oy, and the plate ends `Built for Nordic small businesses and published by
Innovasystems Oy.` The other four applications are published by Sunrise Software Oy as before.

## Amendment, 29.12.2026: the blog

Decided by Petri in round BP.13 of `docs/design/blog-v1.md`, in his chosen words:

> A blog post carries its own BlogPosting and the blog its own Blog; both point at #petri, #org and #website.

So these two are entities a page under `/blog/` may carry although the front page does not know them. The author's name and
address are written out beside the pointer, because a search engine reads one page at a time. A post's dates are the ones it
shows, and `check-site` compares them (adr.sws.031). They carry no view count, no rating and no version, for the same reason as the
rest of this decision.

How it is built is the session's own detail: a post points at `#website` through its `Blog`, and the publisher's name is written out
as the author's is.
