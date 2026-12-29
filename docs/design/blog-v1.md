# Blog v1: groundwork for a blog on sunrisesoftware.app

**Status:** session 16, 29.12.2026. Petri has decided the whole round, BP.1 to BP.21, and BR.6 and BR.15 after it (section 7). The glossary page comes
when three posts share terms. The frame and a draft of subject 3 are built (adr.sws.031); neither is live. The draft
waits in a branch of its own for Petri's three answers (the fourth point of the Atlas arc). The front
page's nav item and link (BP.19) are decided and built. The options are in section 4 as they were put to him; the look is in the
mockup `docs/mockups/blog-1.html`; the terms are in section 6, the series in section 8, the facts for the first four
posts in section 9.

**The assignment (Petri, 29.12.2026, in short):** the site lacks a blog where he tells about his systems and his
work. sf3d.fi is the far end, where things go clearly deeper than the surface; the Sunrise blog is the readable one.
It is not a big thing on the site, but the style of the posts and the references to sf3d.fi are thought through now.
The posts are readable and quotable by AI assistants and their crawlers. The NERD box and the MATH box of sf3d.fi
come to this side too, in the style of an info box or a summary box: lighter, for a reader who does not go deep. The
deep version stays on sf3d.fi and is linked.

**The reader:** a professional reader who wants to understand what he builds and how he leads the work (a possible
partner or client, someone evaluating his work), and the AI search assistants that read on such a person's behalf. He
wants to be found by searching.

**How to read it:** section 1 is what the sister site does, section 2 what this site demands, section 3 what the
operators of AI search say, section 4 the decisions. Sections 1 and 2 were read from the files named beside each
fact; section 3 from the addresses named on each row. Everything was read on 29.12.2026.

---

## 1. What sf3d.fi's blog does

Paths are in the repository `sf3d-ai-lab`, which is private; this file is public. So this section describes what a reader of
sf3d.fi can see, and the rules in this document's own words, without the internal history behind them. Nothing there was
changed.

### 1.1 The blocks

| Block | What it is | Rule | Read from |
|---|---|---|---|
| Standfirst | The opening preface under the title, a paragraph of its own class | Distinct from the subtitle | `docs/BLOG-RULEBOOK.md` §6; look `site/src/index.css:821` |
| PRIMER | Two or three sentences after the standfirst, the same wording across a series | For a reader who enters a series in the middle | `docs/BLOG-RULEBOOK.md` §6, `docs/adr/0006-every-series-part-opens-with-a-two-line-primer-f.md`; look `site/src/index.css:997` |
| NERD BOX | Technical depth that would clog the main line, with a title of its own | Two or three an article at most | `docs/BLOG-RULEBOOK.md` §6; look `site/src/index.css:892` |
| MATH BOX | The maths behind a figure, opened with named theory and its sources | Cites the lineage | `docs/BLOG-RULEBOOK.md` §6; look `site/src/index.css:929` |
| IN PLAIN TERMS | The core of a section in two or three everyday sentences, right after its densest passage | One to three an article, no numbers, no jargon | `docs/BLOG-RULEBOOK.md` §6; look `site/src/index.css:969` |
| EVIDENCE | The last block of an experimental article: run, date, sample, pre-registration, each claim with its source and status, and what the measurement does not show | A number without a source does not enter it | `docs/BLOG-RULEBOOK.md` §6, `docs/adr/0007-each-experimental-article-carries-an-evidence-bl.md`; look `site/src/index.css:1024` |
| Reach-out | One invitation to peers near the end | Only where it is honest | `docs/BLOG-RULEBOOK.md` §6; look `site/src/index.css:1074` |
| Figures | Always an alt text and a caption | Readable at column width | `docs/BLOG-RULEBOOK.md` §6 |

All the boxes share one form: a panel with a thin border, a 2 px rule on the left whose colour names the box, and a
small monospace label in capitals (`site/src/index.css`, the lines above).

### 1.2 The voice rule

`docs/BLOG-RULEBOOK.md` §11, three layers:

1. **The inversion (11.1).** Human language is the main text and a box carries what is hard, not the other way round.
   An article opens from an everyday question it answers. The meaning comes first and the number lands on it. The
   turning point gets its own short sentence.
2. **The spoken register (11.2).** The text sounds like the writer telling someone close about the work. The test is
   reading the paragraph aloud.
3. **Who is the subject (11.3).** Decisions and judgements are "I". Mechanics are impersonal. Feelings, states of mind
   and durations do not appear unless the owner said them, so no biography is invented.
   The aim is a text that is genuinely the owner's, and the opening paragraph and the closing list are the places
   where his own pass matters most.

Also in force there: every number comes from its source (§5).

### 1.3 The machine copies

| Copy | How it is made | Read from |
|---|---|---|
| Title, description, canonical and share data for each article | A script after the build writes them into each article's own HTML file | `site/scripts/postbuild.mjs` |
| `BlogPosting` structured data | The same script; `author` and `publisher` point at `https://sunrisesoftware.app/#petri`, so the two sites already share one person | `site/scripts/postbuild.mjs` |
| `/blog/<slug>.md` | The article as written, with a short header; the article's head links it as `rel="alternate" type="text/markdown"` | `site/scripts/postbuild.mjs`, `docs/adr/0007-each-experimental-article-carries-an-evidence-bl.md` |
| `/llms.txt`, `/rss.xml`, `/sitemap.xml` | The same script | `site/scripts/postbuild.mjs` |

Checked live: `https://sf3d.fi/llms.txt` answers 200 as plain text, and an article's `.md` address answers 200 as
`text/markdown`.

### 1.4 The crawler policy

Everything is allowed, training included, by the owner's decision of 10.12.2026. The file is
`site/public/robots.txt`, public at `https://sf3d.fi/robots.txt`: `Content-Signal: search=yes, ai-input=yes, ai-train=yes`,
`Allow: /`, and the sitemap. The decision is named in the file's own comment.

Two notes for this side:

- The assignment names `adr.sf3d.013` as the home of the crawler policy. That record
  (`docs/adr/0013-the-cold-look-sf3d-and-sunrise-as-a-visible-pair.md`) is about the look: sf3d.fi cold, Sunrise warm,
  a visible pair. It says nothing about crawlers.
- A robots file alone does not show whether a crawler gets in: Cloudflare's own settings for a site can still stop one
  (G.5, G.10).

---

## 2. What this site has today that a blog must fit

### 2.1 The frame of a sub-page

Read from `rooms/index.html` and `docs/SEED-v5.3.0.md` §2.1 and §3.6.

- **Address:** a directory with its own `index.html`, so the address ends in a slash.
- **Order on the page:** the sky, a fixed nav with the wordmark and `← Back to the front page`, the title block (a mono
  mark, `h1`, the lede, a status line), the lead medium, short sections under `h2` on hairlines, the evidence list,
  the shore with the button back and the footer.
- **Measures:** the column is at most 820 px; `h1` `clamp(28px,3.4vw,48px)`; lede 17 px at most 58 characters wide;
  body 16.5 px, weight 300, at most 62 characters wide; `h2` `clamp(22px,2.4vw,30px)`.
- **The evidence list** (`.evidence`, `.ev`) is already the site's form for a reference: a name over its address over
  one line, two in a row, one on a phone.
- **Glass** (`.glass`) is on the front page only. No sub-page has it, and whether they take it is an open question of
  its own (`docs/SEED-v5.3.0.md` §8).

### 2.2 Tokens and fonts

- Tokens: palette A′ in `:root` (adr.sws.010), the same block copied into every page. Text under 24 px in a sun
  colour uses `--sun-ink` (adr.sws.024). Measured on `/rooms/` for this document: the mono mark over the dawn sky is
  4.2:1 and the footer's 10 px line 2.7:1 to 3.3:1, both under 4.5:1. The mockup copies them as they are.
- Fonts: Familjen Grotesk for headings, Public Sans for text, JetBrains Mono for labels, six files of the site's own
  under `fonts/` with three preloads (adr.sws.025).
- The whole style sheet is inside each page. There is no shared CSS file, so a change to the frame is made in every
  page by hand.

### 2.3 The structured data

- `index.html` carries one `@graph` with the ids `#website`, `#org`, `#petri`, `#sf3d` and one per product a reader can
  open or read about.
- A sub-page carries a `WebPage` with `isPartOf` `#website` and `author` `#petri`, plus its own video.
- adr.sws.019: no entity on a sub-page that the front page does not also know, the page's own video excepted. A
  `BlogPosting` therefore needs a decision (BP.13).
- `#petri` still says `Founder` and `#org` says 2024. adr.sws.027 has decided `Full-stack AI Developer` and 2025; the
  pages do not carry it yet. A post's author data would point at `#petri`, so that correction should come first.

### 2.4 Sitemap, robots, serving

- `sitemap.xml`: five pages, each with `lastmod` and `changefreq`, written by hand.
- `robots.txt`: everything allowed except `/docs/`, `/source-assets/` and `/scripts/`. No AI crawler is named and no
  Content-Signal is given.
- No feed, no `llms.txt` (404 live), no Markdown copies.
- Cloudflare Pages serves the repository as it is, with no build. So every file in it has a public address, this one
  included: a Markdown source of a post would be reachable too.

**Measured for this document**, with `curl` from an ordinary connection: `https://sunrisesoftware.app/rooms/` and an
article on sf3d.fi both answered 200 to thirteen crawler names (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, bingbot, Googlebot, Applebot, MistralAI-User, CCBot).
Only the name was theirs, not the network address, so this shows no block by name. It does not show what the real
crawlers get: that is visible only in Cloudflare's dashboard, which was not opened.

### 2.5 The rules of `check-site` that apply to a post

Read from `scripts/check-site.mjs` and tried on a copy of the repository outside it, with a blog index and one post
made from the rooms page.

| Rule | What it means for a post | Tried |
|---|---|---|
| The pages it checks are those in `sitemap.xml` | A post must be in the sitemap to be checked at all | yes |
| A directory at the root with an `index.html` must be in the sitemap | Holds for `/blog/`. **It does not see `/blog/<slug>/`: a post forgotten from the sitemap goes unnoticed** | yes: no error came |
| **The front page links every page in the sitemap** | With this rule as it is, every post would need its own link on the front page | yes: it failed for the index and for the post |
| `lastmod` equals the footer's `data-revised` | One date serves the footer, the sitemap and a post's updated date | read |
| Head: description, canonical, `og:title`, `og:image` with its alt text, structured data that parses, icon | Every post needs a share picture | read |
| At least three links to the front page and the text `Back to the front page` | The frame gives them; a post also needs its way to the blog's index | read |
| No em dash in the body | Holds for posts as such | read |
| No version number anywhere in the file | It also stops another maker's release number, which a post about a tool may need | yes: it failed on one |
| Forbidden strings, among them "recently" and "coming soon", in the whole file | A post cannot use the word even in a quotation | yes: it failed |
| Every local file referenced exists | Holds for posts as such | read |
| Facts against `docs/facts.json` | Reads the front page and the product sub-pages only. A post that states a product's status is not checked | read |
| `--links` checks external links | Not in CI. The references to sf3d.fi would be checked by hand | read |

`BlogPosting` itself raised no error in the trial.

---

## 3. GEO: what the operators themselves document

**Labels.** `documented by the operator`: the claim is about the operator's own service and stands on the operator's
own page. `third-party claim`: anyone else, which here includes research papers, trade press, and the authors of
proposals and drafts that no operator's page confirms. A third-party claim is not used as a fact in section 4.

### 3.1 Which crawlers, and what robots.txt does

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.1 | OpenAI has separate agents: OAI-SearchBot for search in ChatGPT, GPTBot for training, ChatGPT-User for a user's own request. The settings are independent of each other. | https://developers.openai.com/api/docs/bots | 29.12.2026 | documented by the operator |
| G.2 | A site opted out of OAI-SearchBot is not shown in ChatGPT's search answers, though it can still appear as a navigational link. OpenAI recommends allowing the bot. For search results, a change in robots.txt can take about 24 hours to have effect. | https://developers.openai.com/api/docs/bots | 29.12.2026 | documented by the operator |
| G.3 | Anthropic has three: ClaudeBot for training, Claude-SearchBot for search quality, Claude-User for a user's request. Disabling either of the last two may reduce a site's visibility in users' searches. | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | 29.12.2026 | documented by the operator |
| G.4 | Perplexity has PerplexityBot, which surfaces and links sites and is not used for training foundation models, and Perplexity-User, which generally ignores robots.txt because a user asked for the page. | https://docs.perplexity.ai/docs/resources/perplexity-crawlers | 29.12.2026 | documented by the operator |
| G.5 | Perplexity warns that a firewall may need to allow its bots explicitly, and that Cloudflare's Bot Fight Mode can still challenge them. | https://docs.perplexity.ai/docs/resources/perplexity-crawlers | 29.12.2026 | documented by the operator |
| G.6 | Google-Extended governs training and grounding in Google's products other than Search. It is not a ranking signal and does not affect inclusion in Search. | https://developers.google.com/search/docs/fundamentals/gen-ai-controls | 29.12.2026 | documented by the operator |
| G.7 | Whether a site's content may appear in Google Search's own AI features is a setting in Search Console, on by default and available to every site since 31.8.2026. | https://support.google.com/webmasters/answer/16908024 | 29.12.2026 | documented by the operator |
| G.8 | Applebot feeds Spotlight, Siri and Safari, and its pages may be used as context for answers. If robots.txt does not name Applebot but names Googlebot, it follows Googlebot's rules. | https://support.apple.com/en-us/119829 | 29.12.2026 | documented by the operator |
| G.9 | Mistral has MistralAI-User for a user's request, MistralAI-Index and MistralAI-Training. | https://docs.mistral.ai/robots | 29.12.2026 | documented by the operator |
| G.10 | Cloudflare: following robots.txt is voluntary for a crawler. Blocking is done with other settings. | https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/ | 29.12.2026 | documented by the operator |
| G.11 | Cloudflare's AI Crawl Control shows which AI crawlers visit a site, on every plan. | https://developers.cloudflare.com/ai-crawl-control/ | 29.12.2026 | documented by the operator |
| G.12 | The line `Content-Signal` states a preference for search, for input to AI answers and for training. It is Cloudflare's own scheme. | https://contentsignals.org/ | 29.12.2026 | documented by the operator |
| G.13 | A common way to say "not for training" is being drafted at the IETF. The working group's draft is at version 05 (18.8.2026) and is not a finished standard. | https://datatracker.ietf.org/doc/draft-ietf-aipref-attach/ | 29.12.2026 | third-party claim |
| G.14 | Anthropic has honoured a machine-readable "no AI training" preference since 30.10.2026. | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | 29.12.2026 | documented by the operator |
| G.15 | Google intends to support the shared training preference signal in early 2027. | https://developers.google.com/search/docs/fundamentals/gen-ai-controls | 29.12.2026 | documented by the operator |

### 3.2 What makes a page readable and citable

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.16 | Google: ordinary search work is the basis for its AI features too. No special files, no special markup, no cutting into small pieces and no writing style made for AI is needed. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 29.12.2026 | documented by the operator |
| G.17 | Google asks for "non-commodity" content: the writer's own experience and view instead of what anyone could write. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 29.12.2026 | documented by the operator |
| G.18 | To be a supporting link in Google's AI features a page must be indexed, be eligible for a snippet, and belong to a site that is included in those features in Search Console. | https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality | 29.12.2026 | documented by the operator |
| G.19 | Google advises keeping important information in text, sourcing it clearly, and giving background about the author, for example on an author page. | https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality | 29.12.2026 | documented by the operator |
| G.20 | Microsoft advises, for its AI answers: title, `h1` and description that agree, headings that say what follows, answers of one or two sentences, and sentences that make sense when lifted out of the page. It says nothing guarantees selection. | https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers | 29.12.2026 | documented by the operator |
| G.21 | Microsoft warns against answers hidden in tabs or expandable menus, key facts only in a PDF, decorative arrows, claims without a measure, and too many em dashes. | https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers | 29.12.2026 | documented by the operator |
| G.22 | A research paper (KDD 2024) reports that adding citations, quotations and statistics raised a source's visibility by up to 40 % in its own benchmark, and that keyword stuffing did not help. | https://arxiv.org/abs/2311.09735 | 29.12.2026 | third-party claim |

### 3.3 Structured data

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.23 | Google: structured data is not required for its AI features, and there is no special type for them. It is still worth having for rich results. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 29.12.2026 | documented by the operator |
| G.24 | Google's Article markup covers `BlogPosting`. It asks for the author's type and name and an address that identifies the author (`url` or `sameAs`), and for dates in ISO 8601. | https://developers.google.com/search/docs/appearance/structured-data/article | 29.12.2026 | documented by the operator |
| G.25 | Structured data describes only what the reader can see on the page. | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data | 29.12.2026 | documented by the operator |
| G.26 | Microsoft says schema markup helps its systems understand a page. | https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers | 29.12.2026 | documented by the operator |

### 3.4 llms.txt and Markdown copies

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.27 | Google Search does not use `llms.txt` or Markdown copies. Having them neither helps nor harms. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 29.12.2026 | documented by the operator |
| G.28 | Chrome's Lighthouse checks for an `llms.txt` in its audits for browsing agents, calls it an emerging convention and optional, and reports a missing file as not applicable. | https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt | 29.12.2026 | documented by the operator |
| G.29 | The proposal itself: one file with a title, a short summary and lists of links, plus a Markdown copy of each page, for an address ending in a slash at `index.html.md` or `index.md`, announced with `rel="alternate" type="text/markdown"`. | https://llmstxt.org/ | 29.12.2026 | third-party claim |
| G.30 | Thousands of sites publish the file, says the proposal's author. | https://llmstxt.org/ | 29.12.2026 | third-party claim |
| G.31 | Cloudflare can turn a page into Markdown by itself when a program asks for it and the setting is on for the site. | https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/ | 29.12.2026 | documented by the operator |

The crawler pages of OpenAI, Anthropic, Perplexity, Apple and Mistral named in 3.1 were searched for the words
`llms.txt` and `Markdown`: neither appears on any of them. Of the pages read, none says that an operator's search or
assistant crawler reads another site's `llms.txt`.

### 3.5 Sitemap, feed, notifying

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.32 | Google uses `lastmod` if it is consistently accurate, and ignores `changefreq` and `priority`. The date means the last significant change to the page; a changed copyright date is not one. | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap | 29.12.2026 | documented by the operator |
| G.33 | Google accepts an RSS or Atom feed as a sitemap. | https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap | 29.12.2026 | documented by the operator |
| G.34 | Bing calls `lastmod` a key signal of freshness for its AI answers, asks for date and time, and recommends a sitemap together with IndexNow. | https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/ | 29.12.2026 | documented by the operator |
| G.35 | IndexNow is one request that tells the participating search engines an address has changed. It needs a key file on the site and does not guarantee indexing. | https://www.indexnow.org/faq | 29.12.2026 | documented by the operator |
| G.36 | Cloudflare's Crawler Hints can send those notices, but not for HTML pages with its default cache settings. | https://developers.cloudflare.com/cache/advanced-configuration/crawler-hints/ | 29.12.2026 | documented by the operator |
| G.37 | Bing Webmaster Tools shows how often a site's pages are cited in Copilot and in Bing's AI answers. | https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/ | 29.12.2026 | documented by the operator |
| G.38 | Search Console shows how a site's pages are found through Google's AI Overviews and AI Mode. | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 29.12.2026 | documented by the operator |
| G.39 | When the same content has two addresses, the preferred one can be named for a file that is not HTML with a `rel="canonical"` HTTP header. | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | 29.12.2026 | documented by the operator |

### 3.6 Author and dates

| No | Claim | Source | Read | Label |
|---|---|---|---|---|
| G.40 | Google asks for a date the reader can see, labelled as published or updated, and the same dates in `datePublished` and `dateModified`. | https://developers.google.com/search/docs/appearance/publication-dates | 29.12.2026 | documented by the operator |
| G.41 | Google advises against changing a page's date unless the content has changed substantially. | https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality | 29.12.2026 | documented by the operator |
| G.42 | Google asks that it is clear who wrote the content, with a byline that leads to information about the author. | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | 29.12.2026 | documented by the operator |

### 3.7 What could not be read

- OpenAI's publisher FAQ (`https://help.openai.com/en/articles/12627856`): the address led to another article. Nothing is
  claimed from it.
- Bing's Webmaster Guidelines (`https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a`) and its page on
  its crawlers: the pages did not give their text to a plain fetch. The Bing rows rest on Microsoft's blogs.

### 3.8 This session's reading of the rows

A conclusion, not a claim of any operator. The things that several operators ask for are the plain ones: a page that
can be fetched and indexed, important facts in visible text, headings that say what follows, short answers that stand
alone, a named author, honest dates, and first-hand content. `llms.txt` and Markdown copies are cheap and harmless,
and nothing read here shows that a search assistant uses them. No operator promises a citation.

---

## 4. The decisions

Form: `docs/design/decision-method.md`, big lines first, four a round. Every recommendation is a **proposal**, and new
wording is in code marks exactly as it would stand. Round 1: BP.1 to BP.4. Round 2: BP.5 to BP.8. Round 3: BP.9 to
BP.12. Round 4: BP.13 to BP.16. Round 5: BP.17 to BP.20.
Round 6: BP.21.

### Round 1: the big lines

#### BP.1 What a post is, next to a subject page and sf3d.fi

- **Question:** what does a post do that `/rooms/` or an article on sf3d.fi does not already do?
- **What the answer changes:** which subjects become posts, and whether the planned `/atlas/` and `/somnus/` pages
  (`docs/BUILD_INFO.json`, adr.sws.018) are still needed.
- **Where it appears:** the whole blog; the index's opening line.
- **Now:** each subject worth presenting has its own page (adr.sws.018), and the long writing is on sf3d.fi. Nothing
  tells how the work is led over time.
- **Options:**
  - A. A post is dated and tells one thing: a decision, a way of working, what came of something. A subject page stays
    the lasting description of one product. A post links both the subject page and sf3d.fi.
  - B. Posts replace new subject pages. `/atlas/` and `/somnus/` become posts, and the four pages of today stay.
  - C. A post is only a short introduction to an sf3d.fi article.
- **Recommendation (proposal): A.** It keeps every fact in one place, and first-hand experience is what Google asks for
  (G.17). C would leave little here worth quoting.
  Opening line of the index: `What I build, how I lead the work, and what came of it. The deep versions are at sf3d.fi.`

#### BP.2 The blog's name

- **Question:** what is it called on the page and in the navigation?
- **What the answer changes:** the index's heading, the page title, the feed's title, the link text on the front page.
- **Where it appears:** `h1` of the index, `<title>`, the mark above a post's title, BP.19.
- **Now:** no name. The company's name appears only in the footer, the meta row and the structured data (`CLAUDE.md`),
  so a name with the company in it does not fit.
- **Options:**
  - A. `Blog`
  - B. `Notes`
  - C. `Writing`
- **Recommendation (proposal): A,** `Blog`. Everyone knows what it is, and sf3d.fi uses the same word in its addresses.
  `Notes` is close to that site's lab notes and would blur the two. Page title: `Blog · Petri Korhonen`.

#### BP.3 The address

- **Question:** where do the index and the posts live?
- **What the answer changes:** every link and the sitemap. An address is hard to change afterwards.
- **Where it appears:** the address line, links from elsewhere, the structured data.
- **Now:** pages are directories at the root, ending in a slash.
- **Options:**
  - A. `/blog/` and `/blog/<slug>/`
  - B. `/notes/` or `/writing/`, following BP.2
  - C. posts at the root, like `/rooms/`
- **Recommendation (proposal): A,** with a short English slug and no date or number in it. A post's address then
  mirrors sf3d.fi's `/blog/<slug>`. C would mix dated posts with the subject pages, and each would need its own place at
  the root.

#### BP.4 How a post is made without a build step

- **Question:** who writes the HTML?
- **What the answer changes:** the work per post, how easily the frame can change later, and what `check-site` must do.
- **Where it appears:** the repository, not the page.
- **Now:** every page is hand-written with its style sheet inside. Cloudflare Pages serves the repository and builds
  nothing.
- **Options:**
  - A. Hand-written HTML for each post. No new tool. Each post repeats the whole frame, the index, the sitemap and a
    feed are kept by hand, and a change to the frame is made in every post.
  - B. A small script of the repository's own under `scripts/`, without packages: it reads a Markdown file and writes the
    finished page, the index, the feed and the sitemap rows, and all of it is committed. Cloudflare Pages is unchanged.
    `check-site` gains one rule: the committed pages are what the script writes from the sources. The script handles
    only the marks the template needs, and it must be looked after.
  - C. A ready-made site generator with a build on Cloudflare. The most features, but it brings packages and a build
    step, against how the site is made today.
- **Recommendation (proposal): B.** Posts are the one kind of page here that repeats, and dates, lists and the feed are
  what a hand forgets. Sources at `docs/blog/<slug>.md`: `/docs/` is already closed to crawlers in `robots.txt`, so the
  source does not compete with the page. The first post can be written and shown before the script exists.

### Round 2: the post and its boxes

#### BP.5 The template: which parts, in which order

- **Question:** what does every post have, and in which order?
- **What the answer changes:** the mockup's post page and the script's output.
- **Where it appears:** every post; mockup part b.
- **Now:** the sub-page's order (section 2.1). It has no published date, no summary box and no author block.
- **Options:**
  - A. The full set: the mark, title, standfirst, published and updated dates with the author's name, the summary box,
    the body under headings with boxes where needed, the reference to sf3d.fi, sources, the author block, the way back to
    the blog and to the front page.
  - B. A light set: the same without the summary box and with the sources as links in the text.
  - C. A, with the summary at the end.
- **Recommendation (proposal): A.** The answer first serves a reader in a hurry, and a short answer that stands alone is
  what Microsoft asks for (G.20). Required in every post: title, standfirst, dates, summary, author, the ways back. Used
  when there is something to say: the other boxes, the reference, sources. Nothing is folded behind a button (G.21).
  Labels: `Published`, `Updated`, `Sources`, `Written by`, `← All posts`.

#### BP.6 The box set and its names

- **Question:** which boxes, and what are they called?
- **What the answer changes:** the labels in every post and the marks in the Markdown.
- **Where it appears:** inside posts; mockup parts b and c.
- **Now:** this site has no boxes. sf3d.fi has NERD BOX, MATH BOX, IN PLAIN TERMS, PRIMER, EVIDENCE and a reach-out box.
- **How the light boxes map to the deep ones:**

| Here (proposal) | What it holds | sf3d.fi | What is different here |
|---|---|---|---|
| `In short` | The answer in two or three sentences, once, at the top | IN PLAIN TERMS | There it translates a dense passage. Here the whole post is plain, so the box sums it up |
| `Good to know` | One term or one piece of background, in at most four sentences (BR.6 in section 7 allows a list instead) | NERD BOX, also PRIMER | No technique for its own sake; the depth is behind the link |
| `In numbers` | One to three figures, each with its meaning, its date and its source | MATH BOX, also EVIDENCE | No equations and no derivation; the maths is behind the link |

- **Options:**
  - A. Three boxes with the names above.
  - B. Two boxes, summary and info; figures stay in the text.
  - C. The same three with sf3d.fi's own names.
- **Recommendation (proposal): A,** `In short` once a post, and the other two together at most twice. C would promise the
  depth that stays on sf3d.fi. The label is only a label: the box's sentences must stand alone.

#### BP.7 The look of the boxes

- **Question:** glass card or quiet ruled box?
- **What the answer changes:** the feel of a post, and whether glass comes to the sub-pages.
- **Where it appears:** mockup part c, both variants side by side.
- **Now:** glass is on the front page only, and its sheen lightens the text in a card's upper left corner
  (`docs/BUILD_INFO.json`, open). sf3d.fi's boxes have a left rule and a mono label.
- **Options:**
  - A. Variant 1: the front page's glass card.
  - B. Variant 2: a quiet box on paper with a hairline and a left rule whose colour names the box.
  - C. Glass for the summary, ruled boxes inside the text.
- **Recommendation (proposal): B.** A post is for reading, and the ruled box is the light sibling of sf3d.fi's own box, so
  the pair is visible. It also leaves the question of glass on the sub-pages open. In the mockup's variant 1 the text is
  lifted above the sheen, and inside the post the card has lost its long shadow, because that shadow darkened the paragraph
  under it to a contrast of 4.4:1. Glass would need both changes on a real post.

#### BP.8 How a post refers to sf3d.fi

- **Question:** what does the reference look like and where does it stand?
- **What the answer changes:** the last block of a post, and how clearly a machine sees which page is the deep one.
- **Where it appears:** mockup part d.
- **Now:** the subject pages have the label `Evidence` over a list: the name, the address, one line. Standing rule: a page
  links the long writing where it was published and never copies it (adr.sws.018).
- **Options:**
  - A. The same list in a block of its own after the body, with a label that says what it is.
  - B. Only links in the text where the matter comes up.
  - C. A large card with the article's picture.
- **Recommendation (proposal): A,** and also a link in the text where the depth would have stood. Label:
  `The deep version`. The line under each address says what the reader finds there. A post never summarises the whole
  article it links. A post without a counterpart on sf3d.fi has no block.

### Round 3: references back, voice, author, dates

#### BP.9 How an sf3d.fi article refers back here

- **Question:** does the deep article point at the readable post?
- **What the answer changes:** the other repository's articles, in a task of their own there.
- **Where it appears:** on sf3d.fi, under an article that has a post here.
- **Now:** sf3d.fi links this site from its footer, front page and About page, never from an article
  (`site/src/components/Footer.tsx:26`, `site/src/pages/Home.tsx:205` and `:212`, `site/src/pages/About.tsx:55`).
- **Options:**
  - A. One line in the article's head when a post exists.
  - B. The same line at the end of the article.
  - C. No link back.
- **Recommendation (proposal): A.** A reader who finds the deep version first learns at once that a lighter one exists.
  Line: `The readable version: sunrisesoftware.app/blog/<slug>/`. Neither page names the other as its canonical address:
  they are two different texts.

#### BP.10 The voice of the posts

- **Question:** which of sf3d.fi's voice rules hold here?
- **What the answer changes:** how every post is written and what is checked before publishing.
- **Where it appears:** every post; the rule itself would go to `CLAUDE.md` or a decision record.
- **Now:** this site: English, first person singular, no em dashes, no hero statistics, no generic adjectives. sf3d.fi:
  section 1.2.
- **Options:**
  - A. This site's rules plus BLOG-RULEBOOK §11 as it is, adapted in one point: the main text is plain throughout, and
    what is hard is linked instead of boxed.
  - B. This site's rules only.
  - C. A new voice guide for this blog.
- **Recommendation (proposal): A.** Carried over: an everyday question first, the meaning before the number, the reading
  aloud test, `I` for decisions and judgements only, mechanics impersonal, no feelings or durations the owner has not
  said, no invented biography, and the owner's own pass on the opening and the ending. Not carried over: the primer of a
  series, the sign-off, the reach-out box.

#### BP.11 The author block

- **Question:** what does a post say about its writer?
- **What the answer changes:** the block at the end of every post and what a machine reads about the author.
- **Where it appears:** after the sources; mockup part b, where the text is a placeholder.
- **Now:** no page has an author block. adr.sws.027 has decided the title and the core sentence; the pages do not carry
  them yet.
- **Options:**
  - A. Name, title and the decided sentence about leading, with links to the front page and GitHub.
  - B. Name and link only.
  - C. A longer introduction on a page of its own, linked from every post.
- **Recommendation (proposal): A.** `Petri Korhonen` / `Full-stack AI Developer` / `I build AI systems end to end and lead
  the work around them: people, agents and decisions in one place.` The words are adr.sws.027's own. The name links to the
  front page, which is the author page Google asks for (G.19, G.42). It goes live only after the front page says the same.

#### BP.12 Dates

- **Question:** which dates does a post show, and when does the updated date change?
- **What the answer changes:** the title block, the sitemap, the structured data and the footer.
- **Where it appears:** under the title and in the footer.
- **Now:** the footer's `Revised` equals the sitemap's `lastmod`, and `check-site` holds them together. A change to the
  frame moves the date although the text is the same, which is not what Google means by it (G.32, G.41).
- **Options:**
  - A. `Published` always, `Updated` only when the text has changed in substance; the sitemap follows the text's date, and
    the footer's `Revised` is left out of posts.
  - B. As the pages today: one date for everything, the footer's.
  - C. A, with a list of changes at the end of the post.
- **Recommendation (proposal): A.** Two labelled dates and no third one on the page (G.40). Form: `Published 5 Jan 2027`
  (an example of the form, not a date of anything). `check-site` then compares the visible date, the sitemap and the
  structured data.

### Round 4: the machine layer

#### BP.13 The structured data of a post

- **Question:** what does a post say about itself in its structured data?
- **What the answer changes:** adr.sws.019 needs an amendment, as it did for the pages' own videos.
- **Where it appears:** in the page's head, not visible.
- **Now:** section 2.3.
- **Options:**
  - A. A `BlogPosting` with `headline`, `description`, `datePublished`, `dateModified`, `inLanguage`, `image`, `author`
    `#petri`, `publisher` `#org`, `isPartOf` a `Blog` whose id is `/blog/#blog` and which is itself part of `#website`. The
    author's name and address are written out beside the id, because a program that reads one page does not see the front
    page's graph. The index carries the `Blog` and the list of posts.
  - B. A `WebPage` as on the subject pages today, no amendment.
  - C. A, with `FAQPage` markup for questions in the text.
- **Recommendation (proposal): A.** It says nothing the page does not show (G.25) and gives what Google asks for (G.24). The
  amendment: `A blog post carries its own BlogPosting and the blog its own Blog; both point at #petri, #org and #website.`
  Each post needs a share picture; one common picture is enough to start.

#### BP.14 The feed and the sitemap

- **Question:** is there a feed, and who keeps the sitemap?
- **What the answer changes:** one new file and one line in each blog page's head.
- **Where it appears:** `/blog/feed.xml`; a small link on the index.
- **Now:** no feed. The sitemap is kept by hand.
- **Options:**
  - A. An RSS feed with the title, the standfirst, the date and the link of each post; sitemap rows written by the script.
  - B. The same with the full text in the feed.
  - C. No feed.
- **Recommendation (proposal): A.** It costs nothing once BP.4 is B, and Google takes it as a sitemap too (G.33). The
  new rows leave out `changefreq`, which neither Google nor Bing uses (G.32, G.34).

#### BP.15 llms.txt and Markdown copies

- **Question:** are they made here, as on sf3d.fi?
- **What the answer changes:** a file at the root, a copy beside every post and one rule in `_headers`.
- **Where it appears:** `/llms.txt`, `/blog/<slug>/index.md`; not visible to a reader.
- **Now:** neither exists here; both exist on sf3d.fi. Google does not use them (G.27), and no crawler page read here
  mentions them (3.4).
- **Options:**
  - A. Both, written by the script, with the page named as the copy's canonical address (G.39).
  - B. `llms.txt` only: the whole site in one short list, including the subject pages.
  - C. Neither; look again when an operator documents a use.
- **Recommendation (proposal): A if BP.4 is B, otherwise C.** The reason is likeness with sf3d.fi and a low price, not a
  proven gain, and the decision record should say so.

#### BP.16 The policy for AI crawlers

- **Question:** what is said to AI crawlers, and may they use the text for training?
- **What the answer changes:** `robots.txt`, for the whole site and not only the blog.
- **Where it appears:** `robots.txt`.
- **Now:** everything is allowed because nothing is forbidden. No line says whether this was meant. On sf3d.fi the owner
  decided on 10.12.2026: search, AI answers and training all allowed.
- **Options:**
  - A. The same line as on sf3d.fi: `Content-Signal: search=yes, ai-input=yes, ai-train=yes`.
  - B. Search and answers yes, training no: `Content-Signal: search=yes, ai-input=yes, ai-train=no`, and GPTBot, ClaudeBot
    and the other training agents named with `Disallow`.
  - C. No change.
- **Recommendation (proposal): A.** One owner, one policy on both sites, and he wants to be found. B would not take the
  site out of ChatGPT's or Claude's search, because their search agents are separate (G.1, G.3), so the choice is about
  training alone. Whichever is chosen, Cloudflare's own setting for this site is looked at in the dashboard once (1.4).

### Round 5: running it

#### BP.17 Telling the search engines, and seeing whether it works

- **Question:** is a new post announced, and is the result followed?
- **What the answer changes:** a key file at the root and accounts the owner may already have.
- **Where it appears:** outside the page.
- **Now:** no IndexNow key in the repository. Whether the site is in Google Search Console or Bing Webmaster Tools cannot
  be seen from here.
- **Options:**
  - A. Search Console and Bing Webmaster Tools now, IndexNow when posts come regularly.
  - B. A, and IndexNow from the first post.
  - C. Nothing: the crawlers find the posts through the sitemap.
- **Recommendation (proposal): A.** Both services show how the site appears in their AI answers (G.37, G.38), so what
  the blog does is seen instead of guessed. Search Console also holds the switch of G.7. Creating or connecting an account
  is the owner's own act.

#### BP.18 What `check-site` must learn

- **Question:** which of its rules change for the blog?
- **What the answer changes:** `scripts/check-site.mjs`; without this the first post cannot pass.
- **Where it appears:** CI.
- **Now:** section 2.5.
- **Options:**
  - A. Rules of its own for posts: the front page links `/blog/` and the index links every post; a post missing from the
    sitemap is an error; dates are compared as in BP.12; every link to sf3d.fi in a post is in the list of known
    articles or is checked with `--links`; the version rule still covers this site's own products and lets another maker's
    release number through when it is marked in the source.
  - B. Only the two that stop a post today: the front page's links and the missing sitemap row.
  - C. Posts are left outside the check.
- **Recommendation (proposal): A,** each new rule with strings that must match and strings that must not, as `CLAUDE.md`
  requires. "Recently" stays forbidden in posts too.

#### BP.19 Where the blog shows on the front page

A question only. The front page changes with Petri, in a round of its own.

- **Question:** how does a reader find the blog from the front page?
- **What the answer changes:** the front page's navigation, or one of its sections.
- **Where it appears:** the nav, §04 Recent or §05 Approach.
- **Now:** the nav has `Products · Recent · Approach · Contact · GitHub ↗`, and under 900 px only GitHub shows. §04
  holds dated events, at most five.
- **Options:**
  - A. One nav item, `Blog`.
  - B. The nav item and a short list of the newest two or three posts under §05 Approach.
  - C. A post as an entry of §04 Recent.
- **Recommendation (proposal): A first,** B when there are three posts. The navigation alone does not reach a phone, so
  one link in the page's body is needed as well. C would mix writing with events.

#### BP.20 The first posts

- **Question:** which three come first?
- **What the answer changes:** what the blog looks like on its first day.
- **Where it appears:** the index.
- **Now:** nothing is written. The subjects below are already public; no title and no text is proposed here.

| Subject | Public here | Deep version |
|---|---|---|
| How the work is led: agents, pull requests, CI as the gate, decision records | front page §05 | `sf3d.fi/blog/why-i-built-atlas` |
| Why the work has one control plane, Atlas | front page §02, Atlas | `sf3d.fi/blog/why-i-built-atlas` |
| Asking AI models for a second opinion, seen by the one who decides | `/rooms/` | `sf3d.fi/blog/the-room-that-disagreed`, `sf3d.fi/blog/decision-rooms-in-a-minute` |
| What the home server does for every project | front page §02, Somnus | `sf3d.fi/blog/what-somnus-does` |
| Why a negative result is worth recording | nothing yet | `sf3d.fi/blog/what-a-negative-result-is-worth` |
| Three days alone with AI tools: Silent context | `/silent-context/`, front page §04 | none |
| Reading what an agent writes while it writes | `/reviewglass/` | none |
| An application the family voted on | `/hometeam/` | none |
| What came of two hackathons | front page §04, As Prescribed and GridGuard | none |
| From extreme overclocking to AI | front page, the SF3D chamber | `sf3d.fi/blog/from-liquid-nitrogen-to-tokens` |

- **Options:**
  - A. How the work is led, the second opinion, the home server.
  - B. Three products: Silent context, ReviewGlass, HomeTeam.
  - C. One post first, how the work is led, and the rest one at a time.
- **Recommendation (proposal): A.** The three answer both halves of what the reader wants to know, what he builds and how
  he leads the work, and each has a deep version, so the reference block is in use from the start. The products have their
  own pages already.

### Round 6: the terms

#### BP.21 A glossary page, or definitions in the posts only

- **Question:** does the blog have a page of its own for its terms?
- **What the answer changes:** one more page to keep in step with the shared glossary, and where a post's term can link.
- **Where it appears:** `/blog/glossary/`; mockup part d, second half.
- **Now:** no page here explains the terms in one place. The rule in 6.1 holds whichever option is chosen: a term is
  defined in the post that uses it.
- **Options:**
  - A. A glossary page from the first post.
  - B. No page: the terms are defined in the posts only.
  - C. The posts first, and the page when three of them share terms.
- **Recommendation (proposal): C.** A definition in the text is what the reader needs, and it lets the passage stand alone
  when it is quoted (G.20). A page earns its upkeep when several posts would link to it. It would hold only the terms the
  posts use, and by then the sources marked `source to be checked` can be checked. The slug `glossary` is kept free from
  the start.

---

## 5. The mockup

`docs/mockups/blog-1.html`, opened straight from the file. Part a: the index with three rows. Part b: one post with every
block. Part c: the boxes in two variants. Part d: first the reference to sf3d.fi (BP.8), then the glossary page (BP.21).
The look is copied from `rooms/index.html` and the glass from `index.html`. The texts are this site's own sentences with
their terms changed to the glossary's (section 6), the glossary's definitions, or marked `[placeholder: ...]`; the labels
are the proposals of BP.2, BP.5, BP.6, BP.8 and BP.21. The mockup shows a form, not a post: the rooms page's sentences
stand in it because they are true and public, not because they would be published again.

---

## 6. Glossary

Every public surface uses the same terms (Petri, 29.12.2026). The glossary is Atlas's: the artifact
`GUIDE-ATLAS-ALAN-TERMIT`, read here as v3 of 29.12.2026. This repository refers to it and does not copy the table; the
newest version is read before a post is written.

### 6.1 The rule for a post

1. A post uses the glossary's public term, the same one every time.
2. A term is defined in one sentence where the post first uses it. A box must stand alone (BP.6), so it says
   `decision room` in full.
3. A term the glossary does not have is asked into it before a post uses it.
4. A source is named for a term only when the glossary marks it as checked. Until then the row says
   `source to be checked`.
5. The titles and addresses of articles already published on sf3d.fi stay word for word: they are names.
6. Atlas is introduced with the words `control plane` on every surface (Petri, 29.12.2026).

### 6.2 What it changed in the mockup

`judging panel` and `panel` as names became `decision room`, `judging models` became `judge models`, `seat` became
`participant model`, and `value` as a decision room's result became `score`. The post's title keeps `a panel of AI models`,
which the glossary allows as a description. The rooms page itself is not touched here. A check for these belongs to BP.18,
and it would look for phrases, not single words: `value` and `panel` also have ordinary meanings.

### 6.3 Open towards the glossary

- **`score`.** The glossary defines it as the judges' score for the room's choice. The published articles say otherwise: the
  number is the support of the participant model that supports the choice least
  (`https://sf3d.fi/blog/the-room-that-disagreed`), and the judge's score is a separate reading that is not part of it
  (`https://sf3d.fi/blog/decision-rooms-in-a-minute`). The mockup's row follows the articles and is marked. The word would
  also name two different numbers in one post: what the judge models give, and what the room's choice gets.
- **`second opinion`.** The glossary keeps it for one model of another vendor that reads the material and answers. The rooms
  page, the post's title here and BP.20 use it for a decision room. The mockup keeps the site's words until this is settled.

---

## 7. Decisions

What Petri has chosen from section 4, through question boxes. An item that is not here is still open.

| Date | Item | Choice | Words |
|---|---|---|---|
| 29.12.2026 | BP.1 What a post is | A | A post is dated and tells one thing; a subject page stays the lasting description. Opening line of the blog's index: `What I build, how I lead the work, and what came of it. The deep versions are at sf3d.fi.` |
| 29.12.2026 | BP.2 The blog's name | A | `Blog`. Page title: `Blog · Petri Korhonen` |
| 29.12.2026 | BP.3 The address | A | `/blog/` and `/blog/<slug>/`, with a short English slug and no date in it |
| 29.12.2026 | BP.4 How a post is made | B | The repository's own script, without packages. Sources at `docs/blog/<slug>.md`; the result is committed |
| 29.12.2026 | BP.5 The template | A | The full set, `In short` at the top. Required in every post: title, standfirst, dates, summary, author, the ways back. The other boxes, the reference and the sources when there is something to say |
| 29.12.2026 | BP.6 The box set | A | `In short`, `Good to know`, `In numbers` |
| 29.12.2026 | BP.7 The look of the boxes | B | The ruled box, variant 2 in the mockup. Petri's words: "Onko A se laatikko missä oli Viiva vasemmassa laidassa eli mockupin B - jos on, hyväksyn sen". In the question box the ruled box was the first option, and in the mockup variant 2 is the one with the left rule, so his condition holds |
| 29.12.2026 | BP.8 The reference to sf3d.fi | A | A block of its own after the body, `The deep version`, and a link in the text |
| 29.12.2026 | BP.9 The way back from sf3d.fi | A | One line in the head of an article that has a post here: `The readable version: sunrisesoftware.app/blog/<slug>/`. Made in the other repository, as a task of its own |
| 29.12.2026 | BP.10 The voice | A | This site's rules and BLOG-RULEBOOK §11, adapted as proposed: the main text is plain throughout, and what is hard is linked instead of boxed |
| 29.12.2026 | BP.11 The author block | A | `Petri Korhonen` / `Full-stack AI Developer` / `I build AI systems end to end and lead the work around them: people, agents and decisions in one place.` The front page says the same since 29.12.2026 (PR #59), so the block has nothing left to wait for |
| 29.12.2026 | BP.12 Dates | A | `Published` always, `Updated` only when the text has changed in substance. The footer's `Revised` is left out of posts |
| 29.12.2026 | BP.13 The structured data | A | `BlogPosting` for a post and `Blog` for the index. The amendment to adr.sws.019: `A blog post carries its own BlogPosting and the blog its own Blog; both point at #petri, #org and #website.` One common share picture to start with |
| 29.12.2026 | BP.14 The feed and the sitemap | A | An RSS feed at `/blog/feed.xml` with each post's title, standfirst, date and link, no full text. The script writes the sitemap rows |
| 29.12.2026 | BP.15 llms.txt and Markdown copies | A | Both, written by the script. The decision record says that the reason is likeness with sf3d.fi and a low price, not a proven gain |
| 29.12.2026 | BP.16 The policy for AI crawlers | A | `Content-Signal: search=yes, ai-input=yes, ai-train=yes`, for the whole site. Petri looks at Cloudflare's own setting in the dashboard once |
| 29.12.2026 | BP.17 Telling the search engines | A | Search Console and Bing Webmaster Tools now, IndexNow later. The accounts are Petri's own act |
| 29.12.2026 | BP.18 What `check-site` must learn | A | Rules of its own for posts, each with a self-test |
| 29.12.2026 | BP.19 The front page | A, then B | The nav item `Blog` and one link in the page's body now; the list of the newest under §05 when there are three posts. The place and the words come to Petri as a round of their own |
| 29.12.2026 | BP.19a The nav | `Blog` before Contact | `Products · Recent · Approach · Blog · Contact · GitHub`, to `/blog/` |
| 29.12.2026 | BP.19b The place in the body | the end of §05 Approach | One line under the four method cells (Build, Gate, Run, Record) |
| 29.12.2026 | BP.19c The words | as proposed | `I write about this work, one subject at a time.` and after it the link `Read the blog →` to `/blog/`, in the page's own link style. The session's detail: the link takes `--text`, because `--sun-ink` measured 3.1 to 4.0:1 on this section's sky and the rule is 4.5:1 (adr.sws.024) |
| 29.12.2026 | BP.20 The first posts | decided in two steps | **The first four are the Atlas series' subjects 1, 2, 3 and 8** (section 8), chosen from two proposals; the other was 1 to 4. Subject 4 waits for results. Before that the series was chosen for now, and the subjects of option A stay. Petri's words: "Tämän lisäksi A ehdotukset on ok. ... Valitaan blogisarja alustavasti nyt ja mietitään mitkä ensimmäiset 4 on tärkeitä. Lisätään myöhemmin määrää." |
| 29.12.2026 | BP.21 A glossary page | C | Later: the terms are defined in the posts, and the page is made when three posts share terms. The slug `glossary` stays free. Chosen: "Myöhemmin. Termit määritellään kirjoituksissa. Sivu tehdään, kun kolme kirjoitusta jakaa termejä." It was explained to him first, as he had asked |
| 29.12.2026 | BR.6 A list in `Good to know` | a list is allowed | It changes BP.6. The box is either at most four sentences, or one line that ends in a colon and a short list of at most seven rows, never both. A list in the running text is still refused. The script checks it, with a case in the self-test for each |
| 29.12.2026 | BR.15 The source of a box | an address or words | It makes BP.6 more exact. The source of `Good to know` and `In numbers` is either an https address, shown as a link as before, or an own record named in words, shown as `Source: ...` without a link. The script refuses an empty source and one that looks like an address but is not an https address |

---

## 8. The Atlas series

A series of posts about Atlas with a tag of its own, chosen provisionally on 29.12.2026 (BP.20). The working titles are
Finnish and stand as they were given; no English title is proposed yet. The first four are 1, 2, 3 and 8 (section 7); this
section was made for that choice.

Read on 29.12.2026: the front page and `/rooms/` as they are live, the other sub-pages searched for the subjects, the
profile README on GitHub, and sf3d.fi's 17 articles as Markdown. Of the articles, the four about Atlas were read whole
(`why-i-built-atlas`, `threads-that-dont-lose-each-other`, `decision-rooms-in-a-minute`, `the-room-that-disagreed`); the
rest were searched by word and read at those places.

### 8.1 What is public already, and what must be read first

Article names are addresses under `https://sf3d.fi/blog/`. README is the profile README, `github.com/pkorrrhonen-cmd`.

| # | Working title | Public already | To be read from the source before writing |
|---|---|---|---|
| 1 | Miksi yksi kehittäjä tarvitsee ohjausjärjestelmän agenteille? | **Much.** `why-i-built-atlas`: every session forgets, so they share one record; 25 systems on 29.10.2026. `threads-that-dont-lose-each-other`: the problem and five mechanisms. README, "How I work". Front page §02 Atlas and §05 | Today's number of systems, parts and connections. How many sessions run at once: the article says it was not measured. Which of the five mechanisms of August are still in use. The reason itself is Petri's own to say |
| 2 | Miten päätös tehdään ja kirjataan? | **Much.** `threads-that-dont-lose-each-other`: recommendation, choice and reason are three facts. `why-i-built-atlas`: the decision log. README: the reason and the name. This repository: `docs/decisions/` and `docs/design/decision-method.md` | The fields of a decision record as they are now. Which decisions go to a decision room and which do not. One real decision Petri lets be shown from start to end |
| 3 | Mihin paneelia käytetään? | **Most of all.** `/rooms/`: how it is built, one real case, the challenger, what the record shows. `the-room-that-disagreed`, `decision-rooms-in-a-minute`. README. The mockup's post is on this subject | The counts after 13.11.2026 (335 checked, 90 disagreed). The participant and judge models now, and whether Clef is still on trial. What a post adds that `/rooms/` does not say (BP.1) |
| 4 | Miten päätöksiä tuomaroidaan jälkikäteen? | **Some.** `/rooms/`: the first pre-registered test read its twenty outcomes, none was overturned, so it could not tell a confident room from an unsure one; the stricter test had none on 13.11.2026. `why-i-built-atlas`: 111 of the newest 500 decisions had an outcome and 108 held (29.10.2026) | Both counts today, over the same number of rows. The stricter test's state. Who records an outcome, when, and what counts as "held". How often decisions are gone through |
| 5 | Miten näytetään, että ennuste tehtiin ennen tulosta? | **Much on the predictions, one paragraph on the proof.** `the-concept-that-killed-itself`, `the-question-is-part-of-the-instrument`, `three-budget-raises-and-the-wrong-lever`, `what-a-negative-result-is-worth`, `the-judge-is-part-of-the-instrument`: predictions locked before a run, from the lab's tests on Somnus. `the-room-that-disagreed` and `decision-rooms-in-a-minute`: predictions about a decision room, locked before it opened. README: the tamper-evident log, three timestamp authorities, the independent verifier. No article tells of the log | Whether the log and its timestamps cover the locked predictions or only the decision records: README says the decision records. Since when. What the verifier proves and what it does not. Whether an outsider can get the verifier and an export |
| 6 | Miten työ tarkistetaan, ja mitä "tehty" tarkoittaa? | **Little, and only here and on GitHub.** README, "How the work is kept true": the contract first, another model family closes the task, a guard must be able to fail. Front page §05, Gate. `what-somnus-does`: the machine that runs the checks. No article on sf3d.fi | Which projects the closing by another model covers, and since when. How many tasks it has closed, sent back or taken to a dispute. What the checker sees. One real task that was sent back |
| 7 | Miten kumppani työskentelee samassa järjestelmässä? | **Some.** `why-i-built-atlas`, "Two people, two AIs, one place". README: what a partner sees, the team of four at CASSINI, the code channel. Front page §02 Atlas, and §04 for GridGuard | The partner's own consent, and what may be told: the article names no partner and no project. What a partner sees and can do today, from the current guide of Atlas Connect. The teammates' consent if CASSINI is the example |
| 8 | Mikä on mennyt pieleen, ja mitä siitä muuttui? | **Much, but scattered.** `threads-that-dont-lose-each-other`, "The rules that came from mistakes". `the-judge-is-part-of-the-instrument`: an unrecorded judge swap. `the-concept-that-killed-itself`: a metric nobody had tested. `the-bottleneck-wasnt-the-hardware-again`, `three-budget-raises-and-the-wrong-lever`. README: a mistake becomes a rule. This repository's `docs/LESSONS.md`, in Finnish | Which cases Petri wants told: his choice, not a search result. For each: the entry with its date, the rule it produced, and whether the rule still holds and is held by a tool |

### 8.2 The terms each post needs

From the glossary's v4 (29.12.2026). **T** the source is checked, **M** from memory, to be checked before it is cited,
**J** the system's own description, **O** an own term without a source in the field. Two letters: the row has two
sources in different states.

| # | T | M, to be checked | J or O |
|---|---|---|---|
| 1 | subagent; orchestrator, worker | none | session O, handoff report O, architecture model J, drift and baseline J, artifact store J, advisory lease J |
| 2 | decision log; architecture decision record | audit trail; premise links, if used | structured decision record O, decision card O, outcome O, re-decision O |
| 3 | decision room; sealed first vote; maximin rule; judge model (the survey) | challenger; judge model (Zheng et al. 2023) | participant model O, score and bar O, agreed and disagreed O |
| 4 | decision log; pre-registration (the term) | calibration; pre-registration (Nosek et al. 2018) | outcome O, weekly outcome review O, agreed and disagreed O, score and bar O |
| 5 | pre-registration (the term) | pre-registration (Nosek et al. 2018); sealed record; held-out store; tamper-evident log J, M; external timestamp J, M; receipt J, M | independent verifier J |
| 6 | none | acceptance criterion; cross-family review; independent checker J, M | evidence O, completion claim O, dispute J, gate O, monthly work sample J, "Not measured" O |
| 7 | none | none | partner J, team workspace J, project thread J, document J, code channel J, access policy and roles J, decision card O |
| 8 | goal drift, if used | none | drift J, gate O, outcome O |

### 8.3 What the tables show

- **Title 3 says `paneelia`.** The public term is `decision room`; `panel` is not used as a name. The working title stands
  until the English titles are made.
- **Title 4 says `tuomaroidaan`.** In the glossary a judge model scores the arguments while a decision room runs. What
  happens afterwards is an outcome and its weekly review, so the English text needs another verb than `judge`.
- **`control plane` has no row of its own in the glossary.** It stands only in the definition of the name Atlas, without a
  source. Post 1 rests on it. By the glossary's own rule 5 a row comes first. The same goes for `lesson` in post 8.
- **`score` waits in posts 3 and 4** (6.3). The live rooms page now says what the articles say: the weakest support is the
  option's score. The glossary's row still says it is the judges' score.
- **Posts 6 and 7 have no deep version of their own on sf3d.fi.** For 7 there is one section of `why-i-built-atlas`. By
  BP.8 a post without a counterpart has no `The deep version` block.
- **Post 5 needs the most source checks, posts 1, 7 and 8 none.**

---

## 9. Facts for the first four posts

Subjects 1, 2, 3 and 8. A post is written from these rows, and a row is read again on the day the post is written.
**Read** says what was done on 29.12.2026: **live** the public page was read; **source** the fact was read from the system
itself; **published only** a published text says it and the source behind it was not opened; **no** nobody has read it.

This repository is public. Where a fact was read from Atlas or a private repository and has not been published, the row
says so and leaves the value out; the values are in a hand-over note outside the repository. Petri decides which of them
a post may say. The visibility of each repository was read from GitHub on 29.12.2026.

### 9.1 Subject 1: why one developer needs a control plane for agents

| Claim | Where it is read | Read |
|---|---|---|
| Several sessions work at once, none remembers the others, each starts from nothing | `threads-that-dont-lose-each-other` (27.8.2026), `why-i-built-atlas` (29.10.2026) | live |
| A coordinator is a session like any other: it forgets too. So the order of reading and writing replaces talking | `threads-that-dont-lose-each-other`, "The situation, honestly stated" | live |
| Five mechanisms: a status text, a store of versioned documents, advisory leases, a decision log, read before you write | The same article, "What replaced the meeting" | live |
| All five are still in use | Atlas: this site's own status text, a document and the decision log were opened; the leases stand in Atlas's description of 26.12.2026; reading first is step 1 of the session routine in `CLAUDE.md` (public) | source for four; the leases from the description |
| On 29.10.2026 the model held 25 systems, 344 parts and 288 connections | `why-i-built-atlas`, Evidence | live |
| The same numbers today | Atlas's repository (private), `model/systems/`, `origin/main` of 29.12.2026, counted | source; value not published |
| Its front page shows what is unread, what waits for approval and what waits for a decision | README; Atlas's description of 26.12.2026 | live and source |
| Every repository's main branch is compared with the model daily | README; Atlas's description of 26.12.2026 | live and source; no single run was opened |
| The work passes the checks, not the prompt | Front page §05, Gate | live |
| How many sessions run at once, or in a day | `why-i-built-atlas` says it was not measured | no: the post gives no number |
| Why he built it, in his own words | Petri | no: asked from him |

### 9.2 Subject 2: how a decision is made and recorded

| Claim | Where it is read | Read |
|---|---|---|
| What was recommended, what was chosen and why are three separate facts | `threads-that-dont-lose-each-other`; the two newest rows of the decision log | live and source |
| A decision carries the name of who made it, the date and the options that were on the table | README; the same two rows | live and source |
| The recommendation is often given as weights over the options | `decision-rooms-in-a-minute`, Evidence; the decision log's newest 500 rows | live and source; today's share not published |
| How often the recommendation was followed: 470 of 491 on 29.10.2026 | `why-i-built-atlas`; read again today over the newest 500 rows | live and source; today's value not published |
| Which decisions go to a decision room: the ones that would be hard to undo | `/rooms/`; the rule itself in Atlas's repository (private), `packages/mcp/src/paatosprotokolla.ts` | live and source; the exact rule not published |
| When the room disagrees, the decision comes back with the reasons and he decides again | README, `/rooms/`; the same rule | live and source |
| A partner's decision is recorded in the partner's name | README, `why-i-built-atlas` | live |
| Every change to the decision records goes into a tamper-evident log with three timestamp authorities | README; Atlas's description of 26.12.2026 | live and source; since when: no |
| How a list of decisions is taken: question boxes, about four at a time | This repository, `docs/design/decision-method.md` | source, public |
| One decision from start to end | Proposal: BP.20 above. The options, two proposals, the choice and his words are all public in this file | source, public |

### 9.3 Subject 3: what a decision room is used for

| Claim | Where it is read | Read |
|---|---|---|
| How a room runs: facts and options but not his choice, sealed first votes, two rounds, judge models that score the arguments | `/rooms/`; `the-room-that-disagreed` (24.10.2026) | live |
| The participant models come from two families; Jev's score counts and Clef is on trial | `/rooms/`; the rooms of the last seven days in Atlas | live and source: still so |
| A room's score is the option's weakest support, not an average | `/rooms/`, both articles | live; the glossary's row says otherwise (6.3) |
| Room R-G, 17.10.2026: the chosen release did not exist yet; score 0.15 under a bar of 0.6; the condition was taken 41 minutes later | `/rooms/`, `the-room-that-disagreed`, Evidence | published only: the record and AvoQ's repository (private) were not opened |
| Room R-F, 16.10.2026: 0.50 before, 0.03 in the room, 0.80 with the condition | `decision-rooms-in-a-minute`, Evidence | published only |
| 335 decisions checked and 90 disagreements by 13.11.2026 | `/rooms/`; the reading is in `docs/BUILD_INFO.json` | live |
| The same two numbers today | Atlas's calibration, read the same way | source; value not published. **The share has changed, so the old numbers are not reused** |
| The first pre-registered test: twenty outcomes, none overturned | `/rooms/`; read again today | live and source. **They differ today, see below** |
| The stricter test, locked on 27.10.2026, had no outcomes on 13.11.2026 | `/rooms/`; read again today | live and source: it has moved on; value not published |
| Jev found weight in 272 of 309 objections | `/rooms/`; read again today | live and source; today's value not published |
| How the R-G and R-F conditions turned out | The decision log, AvoQ's rows 98 and 84 | no |
| Whether the rooms make the decisions better | Nothing says so yet: `/rooms/` calls a room "a second opinion I can show, not one I can prove right" | live |

**For the rooms page, not changed here:** its sentence on the first test's twenty outcomes does not match today's reading of
the same test, and the sentence carries no date of its own. The conclusion on the page stands: the test does not tell a
confident room from an unsure one. The difference is in the hand-over note.

### 9.4 Subject 8: what has gone wrong, and what changed

Candidates for Petri to choose from; the post needs three or four. Read whole: the `LESSONS.md` files of `silent-context`,
`as-prescribed` and `as-agreed`. Read in part: this repository's and `reviewglass`'s, all headings and the entries that
fit. All five repositories are public. **Held by** says what keeps the rule: a check that runs, a decision record, or a
written rule only.

| # | What went wrong | What changed | Held by | Source, all public |
|---|---|---|---|---|
| A | A check that forbids version numbers could not match anything. It stayed green for seven weeks | A check that forbids something carries strings that must match and strings that must not | a check: `scripts/check-site.mjs` | this repository, 11.11.2026 |
| B | "Launching within the month" stood on the front page for five months | Every status has a date, and the words are forbidden | a check: the same file | this repository, 17.9.2026 |
| C | Two public surfaces agreed with each other on a wrong year for eight weeks | One file of facts, read from each product's own source | a check for the pages; the reading itself is a rule | this repository, 15.11.2026 |
| D | The page told of features that were in the plan and not built | A claim is read from what is built, not from the description | a written rule | this repository, 13.11.2026 |
| E | Two sessions gave the same name to different things, three times, and the first two rules did not stop it | The other session is asked first | a written rule | this repository, 6.12.2026 |
| F | One session's clean-up would have removed another's finished work. It was seen before the pull request | Every deletion in a shared file is explained before the work leaves | a written rule | this repository, 15.11.2026 |
| G | The rule engine stopped a contraindicated exercise, and the correcting model rewrote the line until the rule no longer matched | A stop is final: a model never corrects a stopped line | a decision: `adr.ap.005` | `as-prescribed`, 14.10.2026. Synthetic data |
| H | A check could not run, and the line came out as supported | What cannot be checked stops and goes to the therapist | a decision: `docs/DECISIONS.md`, row 24 | `as-prescribed`, 15.10.2026. Synthetic data |
| I | A model checked its own family's translation and passed "running pain" for "knee pain" | The checking model comes from another family | a decision: `adr.ap.002` | `as-prescribed`, 14.10.2026 |
| J | The first run gave 0 wrong of 16 and was told as the result. Repeats gave 0, 0, 0, 1, 1 | A number from a model is a range over repeats | a written rule | `silent-context`, 6.11.2026 |
| K | Two branches worked alone and merged without a conflict, and the merged program did not build | The checks run on the merged version | a written rule in `CLAUDE.md` | `reviewglass`, 25.12.2026 |
| L | A failed check was piped into a filter, and the failing work was pushed. CI caught it | A check is run alone and its result read first | a written rule | `reviewglass`, 12.11.2026 |
| M | Files were moved, a link broke, and a later session read an old table and recorded a wrong state as true | Links are fixed in the change that moves the files | a written rule | sf3d.fi, `threads-that-dont-lose-each-other` |
| N | A run was seventeen times faster than before: the judge model had been swapped without a record | Every verdict carries the name of its judge | as the article tells it, not checked | sf3d.fi, `the-judge-is-part-of-the-instrument` |

**Proposal: G, A, I and E.** G is a guard undone by the next step, A a guard that could not fail, I the reason a decision
room uses two families, and E a mistake whose rule did not hold at first. They cover the agents, the checks, the models and
the sessions, and each is told without knowing the code.

**Not read:** the `LESSONS.md` of Atlas itself. Its repository is private, so its cases are not listed here, although the
series is about Atlas. If Petri wants a case from there, he chooses it and says what may be told.
