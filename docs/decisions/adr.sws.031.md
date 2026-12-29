# adr.sws.031: The site has a blog, written as Markdown and built by the repository's own script

| | |
|---|---|
| Status | accepted (Petri, 29.12.2026, session 16, round BP, through decision boxes); the details marked below are the session's proposals |
| Date | 2026-12-29 |
| Decided by | Petri Korhonen (BP.1 to BP.21, BR.6, BR.15) |
| Links | sws.site; `docs/design/blog-v1.md` (the options, the sources, and his choices word for word in section 7); `docs/mockups/blog-1.html` |
| Builds on | adr.sws.001 (static HTML, no build step), adr.sws.015 (no version numbers), adr.sws.018 (a subject has its page), adr.sws.019 (the structured data, amended the same day), adr.sws.027 (the profile's words), adr.sws.029 (the glossary) |

## Context

The site has a page for each subject worth a lasting description, and sf3d.fi has the long articles with their evidence.
Nothing here tells one dated thing in plain words: what was decided or built, and what came of it. The reader is a
professional who wants to understand what Petri builds and how he leads the work, and the AI search assistants that read on
such a person's behalf.

## Decision

Petri's choices, 29.12.2026:

- **A post is dated and tells one thing.** A subject page stays the lasting description. The blog is called `Blog`, its index is
  `/blog/` and a post is `/blog/<slug>/`, with a short English slug and no date in it (BP.1 to BP.3).
- **The repository's own script writes the pages, without packages.** The sources are `docs/blog/<slug>.md` and the result is
  committed, so Cloudflare still builds nothing (BP.4).
- **The template** has, in this order: title, standfirst, dates and the author's name, the summary box, the body, `The deep
  version`, `Sources`, `Written by`, and the ways back. The boxes are `In short`, `Good to know` and `In numbers`, in the ruled look.
  `Good to know` is either at most four sentences, or one line that ends in a colon and a list of at most seven rows, never both
  (BR.6, Petri, 29.12.2026). A list in the running text is still refused.
  The source of a `Good to know` or an `In numbers` box is either an https address, shown as a link, or an own record named in
  words, shown as text (BR.15, Petri, 29.12.2026).
  Nothing is folded behind a button (BP.5 to BP.8).
- **The voice** is this site's rules and the sf3d.fi rulebook's voice section. The main text is plain throughout, and what is hard is
  linked. Petri reads the opening and the ending of every post before it is published (BP.10).
- **The dates** are `Published`, always, and `Updated`, only when the text has changed in substance. A post has no `Revised` in its
  footer (BP.12).
- **The structured data** is `BlogPosting` for a post and `Blog` for the index (BP.13, adr.sws.019's amendment).
- **The machine copies**: an RSS feed with no full text, `/llms.txt` for the whole site, and a Markdown copy beside every post that
  names the page as its canonical address (BP.14, BP.15). **The reason for the last two is likeness with sf3d.fi and a low price,
  not a proven gain**: no search engine or crawler page read on 29.12.2026 documents a use for them.
- **AI crawlers** are told `search=yes, ai-input=yes, ai-train=yes`, on the whole site, as on sf3d.fi (BP.16).
- **`check-site` has rules of its own for the blog**, each with a self-test (BP.18).
- **The front page** gets a nav item and one link in its body, and a list of the newest when there are three posts. The nav
  item `Blog` stands between Approach and Contact. The body's line closes §05 Approach, under the four method cells: `I write about
  this work, one subject at a time.` and the link `Read the blog →` (BP.19, decided in a round of its own on 29.12.2026).
- **The terms are defined in the posts.** A glossary page is made when three posts share terms, and `/blog/glossary/` is kept free for
  it (BP.21).

The session's proposals for how, open to change without a new decision:

- **The frame is one file, `scripts/blog-frame.html`**, copied from `/rooms/` without its video. The index and every post use it.
- **The script knows a small part of Markdown** and stops at anything else, so a mark it does not know never reaches a page as a guess.
- **Another maker's release number** is written `{release v2.0.0}` in the source. It passes the version rule, except after the name
  of a product of this site.
- **`draft: true`** in a source's head keeps a post from being published by accident: `check-site` fails while any source has it,
  whatever the front page links. The page itself is written as it would be published, so a preview and a pull request show the
  draft whole. The line is taken out on Petri's word, after he has read the opening and the ending (BP.10).
- **The first draft, on decision rooms, waits in a branch of its own** for Petri's three answers (the fourth point of the Atlas arc).
- **The index keeps a `Revised` date**, the date of its newest text. It is a page like the others, not a post.
- **The links to sf3d.fi are checked against a list in the script**, read from its `llms.txt` on 29.12.2026. A new article is added
  after its page has been opened.
- **The share picture** is the front page's, `images/og-front.jpg`, until the blog has one of its own.
- **`llms.txt` takes a page's line from its own title and description**, so a change to a page's head is followed by a run of the
  script. `check-site` says so.

## What the check cannot see

- **Whether a post is true.** The sources are read by a person, in the session that writes the post.
- **Whether a term is defined at its first use**, and whether a box can be read alone.
- **Whether the headers work.** `_headers` is applied by Cloudflare, so the Markdown copy's type and canonical address are looked at
  on a preview address.
- **Whether a crawler gets in.** Cloudflare's own setting can stop one although `robots.txt` allows it. Petri looks at it once.

## Consequences

- The site has a script that writes pages, for the first time. adr.sws.001 holds for what is served: static files, nothing built at
  deploy time. The price is a rule: a page under `blog/` is never edited by hand, and `check-site` fails when one is.
- **`check-site` fails while a post is a draft** (BP.10), so the blog is merged when no draft is left in the branch. It also fails if
  the front page stops linking `/blog/`.
- An edit to a page's title or description needs `node scripts/blog.mjs`, because of `llms.txt`.
- A change to the sub-pages' frame is carried to `scripts/blog-frame.html` by hand, as it is carried between the pages now.
