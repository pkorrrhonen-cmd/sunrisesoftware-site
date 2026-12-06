# adr.sws.026: The page is a story scrolled through: glass, a product stage, a carousel and a timeline

| | |
|---|---|
| Status | accepted (Petri, 6.12.2026, session 14, round AY, decision boxes) |
| Date | 2026-12-06 |
| Decided by | Petri Korhonen |
| Links | sws.site; changes the §02 plate and the §03 drawer accepted in adr.sws.013 (Flow 4) and the §04 entry of adr.sws.018; the palette and the type stay (adr.sws.010, 012, 024); SEED v5.0.0 sections 0 and 3.7; `docs/design/look-2026-12.md` |

## Context

Petri on 6.12.2026: the product presentation has grown a little old-fashioned. He asked for glass
morphism, floating cards and a card carousel, more futuristic motion, and a page that lives as it is
scrolled and carries the reader through like a story with its pictures. The hackathon results and the
certificates belong in the recent part, and he delivers pictures on request.

The page already tells one morning from the first ray to the open sea (SEED section 1.1), but the reader's
place in it is shown only by the sky. §02 is four plates one under another, §03 is eight rows that open,
and §04 is two rows of text with no picture, so a certificate has nowhere to go.

The mockup `docs/mockups/flow-5.html` puts the proposal into the live page's own frame, with every text
as it stands: it is built from `index.html` by `docs/mockups/flow-5/build.mjs`, with §02 to §04 swapped.
It was looked at at 1440 and 375 px before the questions, and its corner panel compares the two forms of
§02 and the two amounts of motion.

## Decision

Round AY, four questions, each with the page as it is as one of the options. Petri chose the recommended
option in all four.

1. **§02 is a stage** (AY.1). The section sticks to the screen and the four products take it in turn as a
   pile of glass cards while the reader scrolls. On a phone, in a low window and with reduced motion the
   same content is a column of glass plates.
2. **§03 is a carousel with one detail panel** (AY.2): eight glass cards in a turning row, with the list
   of all eight names under it, in place of the drawers.
3. **§04 is a timeline, and an entry carries a picture** (AY.3): a certificate, a diploma or a capture,
   small in the entry and large on a click.
4. **Motion is full** (AY.4): the tilts, the floating chips, the sun rail and the chapter numerals, on
   the condition that the front page keeps what it measured live on 17.11.2026 (Lighthouse mobile
   100/100/100/100, LCP 1.1 s, CLS 0). Where a number falls, motion or glass is cut before the page is
   published.

## Consequences

- The design system gains a surface (glass over bodies of light) and four parts (the stage, the carousel,
  the timeline, the sun rail), so the SEED is a new major version, v5.0.0, written before the build and
  narrowed while building. The palette, the type and every text stay.
- Nothing is built by this decision. The page changes together with Petri, a section at a time, and each
  change is measured before it is merged.
- The stage never takes the scroll from the reader: it is a sticking element moved by the page's own
  scrolling. The carousel scrolls natively and answers the keyboard. Reduced motion shows everything
  still.
- The entry for the CASSINI Hackathon is not decided here. Its result (Fingrid's challenge won, second
  overall, Petri's word) has no source this repository can read; the entry's text is decided with boxes
  once the organiser's wording is in, and no teammate is named without their word.
- The pictures of §04 are page assets and come from Petri: the AMD ACT III participation certificate, the
  Since AI certificate if he allows it, the CASSINI diploma or a stage photograph. A picture's text passes
  the page's rules like any other text (LESSONS 14.11.2026).
- The sub-pages keep their frame for now. Whether they take the glass is asked after the front page.
