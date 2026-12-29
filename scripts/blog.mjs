// The blog (adr.sws.031): docs/blog/<slug>.md in, the committed pages out. No packages.
//
//   node scripts/blog.mjs              writes blog/<slug>/index.html and index.md, blog/index.html,
//                                      blog/feed.xml, llms.txt and the blog's rows in sitemap.xml
//   node scripts/blog.mjs --check      writes nothing; exits with 1 when a committed file is not what the
//                                      script would write. check-site.mjs runs the same comparison in CI
//   node scripts/blog.mjs --self-test  runs the self-test alone
//
// A source is a head of "key: value" lines between two "---" lines, then a small part of Markdown:
//   paragraphs, "## " headings, [text](address), **strong**, *emphasis*, `code`
//   {release v2.0.0}   another maker's release number, marked so that the version rule lets it through
//   ::: short          the summary box, once and first (2 or 3 sentences)
//   ::: info           "Good to know": at most 4 sentences, or one line that ends in a colon and then 1 to 7 rows
//                      "- text" without sentences; never both (BR.6)
//   ::: numbers        "In numbers": 1 to 3 rows "- figure | its meaning, with its date"
//                      info and numbers may end in a line "source: https://...", shown as a link, or "source: words"
//                      that name an own record, shown as text (BR.15); together at most twice
//   ::: deep           "The deep version": rows "- [name](address) | what is there"
//   ::: sources        "Sources": rows "- text"
//   :::                ends a block
// Anything else is an error, not a guess: a list in the running text or a picture is added here when a post needs one.
//
// The head: title, kicker, standfirst, published; description (the standfirst when left out), updated (only when
// the text has changed in substance, BP.12), draft (true until the owner has read the opening and the ending, BP.10).
// A draft is written like any other post, so a preview shows it as it would be published; check-site fails until the
// line is taken out.

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writtenDate } from './profile.mjs';

const SITE = 'https://sunrisesoftware.app';
const NAME = 'Blog';
const LINE = 'What I build, how I lead the work, and what came of it. The deep versions are at sf3d.fi.';   // BP.1
const BLOG_ID = `${SITE}/blog/#blog`;
// One share picture for every post to start with (BP.13): the front page's, until the blog has its own.
const IMAGE = `${SITE}/images/og-front.jpg`;
const IMAGE_ALT = 'Sunrise Software: Understand the human first. Then build the better product for them.';
// Kept free for a page that is not a post (BP.21: the glossary page is made when three posts share terms).
const RESERVED = ['glossary'];

// The sf3d.fi addresses a blog page may link, read from https://sf3d.fi/llms.txt on 29.12.2026 (BP.18). A new
// article is added after its page has been opened; check-site --links asks every one that is linked.
const SF3D = new Set(['https://sf3d.fi', 'https://sf3d.fi/', ...[
  'abduction-produces-generalities', 'blind-to-anything-taken-away', 'decision-rooms-in-a-minute',
  'from-liquid-nitrogen-to-tokens', 'the-bottleneck-wasnt-the-hardware-again', 'the-concept-that-killed-itself',
  'the-judge-is-part-of-the-instrument', 'the-machine-that-falsifies-itself', 'the-question-is-part-of-the-instrument',
  'the-room-that-disagreed', 'the-value-function-that-reads-the-shape', 'threads-that-dont-lose-each-other',
  'three-budget-raises-and-the-wrong-lever', 'what-a-negative-result-is-worth', 'what-somnus-does',
  'what-this-site-is', 'why-i-built-atlas',
].map((s) => `https://sf3d.fi/blog/${s}`)]);

const lf = (s) => s.replace(/\r\n/g, '\n');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const absolute = (href) => (href.startsWith('/') ? SITE + href : href);
const bare = (href) => href.replace(/^https?:\/\//, '').replace(/\/$/, '');

// A box's source is an https address or an own record named in words (BR.15). A text that looks like an address or has
// a mark in it is neither: a mistyped address must not turn into words nobody can follow.
const isAddress = (s) => /^https:\/\/\S+$/.test(s);
const isWords = (s) => /\s/.test(s) && !/\/\/|^\/|[[\]*`{}<>]/.test(s);

// ---------- The words inside a line ----------

const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\{release ([^{}]+)\}/g;
function inline(s) {
  let out = '';
  let at = 0;
  const plain = (t) => {
    const stray = t.match(/[[\]*`{}<>]/);
    if (stray) throw new Error(`"${stray[0]}" is not part of a mark this script knows, in "${t.trim().slice(0, 60)}"`);
    return esc(t);
  };
  for (const m of s.matchAll(INLINE)) {
    out += plain(s.slice(at, m.index));
    at = m.index + m[0].length;
    if (m[1] !== undefined) {
      if (!/^(?:https:\/\/|\/)/.test(m[2])) throw new Error(`a link that is neither https nor from the root: ${m[2]}`);
      out += `<a href="${esc(m[2])}">${plain(m[1])}</a>`;
    } else if (m[3] !== undefined) out += `<strong>${plain(m[3])}</strong>`;
    else if (m[4] !== undefined) out += `<em>${plain(m[4])}</em>`;
    else if (m[5] !== undefined) out += `<code>${esc(m[5])}</code>`;
    else out += `<span data-release>${esc(m[6])}</span>`;
  }
  return out + plain(s.slice(at));
}
// The same words for the Markdown copy: whole addresses, and a marked release as plain text.
const forCopy = (s) => s.replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${absolute(href)})`).replace(/\{release ([^{}]+)\}/g, '$1');

// ---------- One source ----------

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isDate = (s) => DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const sentences = (s) => (s.match(/[.!?](?=\s|$)/g) || []).length;
const KEYS = ['title', 'kicker', 'standfirst', 'description', 'published', 'updated', 'draft'];

export function parsePost(slug, raw) {
  const die = (msg) => { throw new Error(`docs/blog/${slug}.md: ${msg}`); };
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) die('the name is not a short slug of small letters, numbers and hyphens');
  if (RESERVED.includes(slug)) die(`the address /blog/${slug}/ is kept free`);
  const m = lf(raw).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) die('no head between two "---" lines');
  const head = {};
  for (const line of m[1].split('\n')) {
    const [, key, value] = line.match(/^(\w+): (.+)$/) || die(`a head line that is not "key: value": "${line}"`);
    if (!KEYS.includes(key) || key in head) die(`the head has an unknown or a repeated key: ${key}`);
    head[key] = value.trim();
  }
  for (const key of ['title', 'kicker', 'standfirst', 'published']) if (!head[key]) die(`the head has no ${key}`);
  for (const key of ['published', 'updated']) if (head[key] && !isDate(head[key])) die(`${key} is not a date of the form 2026-12-29`);
  if (head.updated && head.updated <= head.published) die('updated is not after published');
  if (head.draft && head.draft !== 'true') die('draft is either true or left out');

  // The blocks, in the order of the text.
  const blocks = [];
  const lines = m[2].split('\n');
  const rows = (list, re, what) => list.map((l) => l.match(re) || die(`a row of ${what} that cannot be read: "${l}"`));
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (line.startsWith('::: ')) {
      const kind = line.slice(4).trim();
      const inside = [];
      for (i += 1; i < lines.length && lines[i].trim() !== ':::'; i += 1) if (lines[i].trim()) inside.push(lines[i].trim());
      if (i === lines.length) die(`the block "${kind}" has no end`);
      const block = { kind };
      if (['info', 'numbers'].includes(kind) && inside.length && inside.at(-1).startsWith('source:')) {
        block.source = inside.pop().slice(7).trim();
        if (!isAddress(block.source) && !isWords(block.source)) die(`a box's source is neither an https address nor an own record in words: "${block.source}" (BR.15)`);
      }
      if (!inside.length) die(`the block "${kind}" is empty`);
      if (kind === 'info' && inside.some((l) => l.startsWith('- '))) {
        const [lead, ...list] = inside;
        if (!lead.endsWith(':') || lead.startsWith('- ')) die('the list of an info box does not begin with one line that ends in a colon (BR.6)');
        block.text = lead;
        block.rows = rows(list, /^- (.+)$/, 'info').map(([, text]) => text);
        if (inside.some((l) => sentences(l))) die('an info box has both a list and sentences, it has one of them (BR.6)');
        if (block.rows.length > 7) die(`the list of an info box has ${block.rows.length} rows, at most 7 (BR.6)`);
      } else if (kind === 'short' || kind === 'info') {
        block.text = inside.join(' ');
        const n = sentences(block.text);
        if (kind === 'short' && (n < 2 || n > 3)) die(`the summary has ${n} sentences, it has 2 or 3 (BP.6)`);
        if (kind === 'info' && n > 4) die(`an info box has ${n} sentences, at most 4 (BP.6)`);
      } else if (kind === 'numbers') {
        block.rows = rows(inside, /^- (.+?) \| (.+)$/, 'numbers').map(([, figure, meaning]) => ({ figure, meaning }));
        if (block.rows.length > 3) die(`a numbers box has ${block.rows.length} rows, at most 3 (BP.6)`);
      } else if (kind === 'deep') {
        block.rows = rows(inside, /^- \[([^\]]+)\]\((https:\/\/[^)\s]+)\) \| (.+)$/, 'deep').map(([, name, href, line2]) => ({ name, href, line: line2 }));
      } else if (kind === 'sources') {
        block.rows = rows(inside, /^- (.+)$/, 'sources').map(([, text]) => text);
      } else die(`an unknown block "${kind}"`);
      blocks.push(block);
    } else if (line.startsWith('## ')) blocks.push({ kind: 'heading', text: line.slice(3).trim() });
    else {
      const p = [line.trim()];
      while (i + 1 < lines.length && lines[i + 1].trim() && !/^(?:## |::: )/.test(lines[i + 1])) { i += 1; p.push(lines[i].trim()); }
      if (/^(?:#|[-+*] |\d+\. |>|\||!\[|---)/.test(p[0])) die(`a kind of text this script does not know: "${p[0].slice(0, 50)}"`);
      blocks.push({ kind: 'p', text: p.join(' ') });
    }
  }
  const count = (...kinds) => blocks.filter((b) => kinds.includes(b.kind)).length;
  if (count('short') !== 1 || blocks[0].kind !== 'short') die('the text does not begin with one "::: short" block (BP.5)');
  if (count('info', 'numbers') > 2) die('more than two info and numbers boxes together (BP.6)');
  if (count('deep') > 1 || count('sources') > 1) die('more than one deep or sources block');
  if (!count('p')) die('no text');
  const tail = blocks.findIndex((b) => b.kind === 'deep' || b.kind === 'sources');
  if (tail >= 0 && blocks.slice(tail).map((b) => b.kind).join() !== ['deep', 'sources'].filter((k) => count(k)).join()) die('the deep and the sources block come last, in this order (BP.5)');
  const post = { slug, ...head, description: head.description || head.standfirst, draft: head.draft === 'true', blocks };
  post.path = `/blog/${slug}/`;
  post.url = SITE + post.path;
  post.changed = post.updated || post.published;
  try { rendered(post); } catch (e) { die(e.message); }
  return post;
}

// ---------- The post's page ----------

const time = (iso) => `<time datetime="${iso}">${writtenDate(iso)}</time>`;

function rendered(post) {
  const box = (cls, label, id, inner, source) => [
    `<aside class="box ${cls}" aria-labelledby="${id}">`,
    `  <p class="lab" id="${id}">${label}</p>`,
    ...inner.map((l) => `  ${l}`),
    ...(source ? [isAddress(source) ? `  <a class="deep" href="${esc(source)}">${esc(bare(source))}</a>` : `  <p class="from">Source: ${esc(source)}</p>`] : []),
    '</aside>',
  ].join('\n');
  let short = '';
  let n = 0;
  const sections = [];
  const tail = [];
  const into = () => { if (!sections.length) sections.push([]); return sections.at(-1); };
  for (const b of post.blocks) {
    if (b.kind === 'short') short = box('short', 'In short', 'in-short', [`<p>${inline(b.text)}</p>`]);
    else if (b.kind === 'heading') sections.push([`<h2>${inline(b.text)}</h2>`]);
    else if (b.kind === 'p') into().push(`<p>${inline(b.text)}</p>`);
    else if (b.kind === 'info') into().push(box('info', 'Good to know', `box-${n += 1}`, [`<p>${inline(b.text)}</p>`,
      ...(b.rows ? ['<ul>', ...b.rows.map((r) => `  <li>${inline(r)}</li>`), '</ul>'] : [])], b.source));
    else if (b.kind === 'numbers') {
      const rows = b.rows.map((r) => `  <li><b>${inline(r.figure)}</b> <span>${inline(r.meaning)}</span></li>`);
      into().push(box('nums', 'In numbers', `box-${n += 1}`, ['<ul>', ...rows, '</ul>'], b.source));
    } else if (b.kind === 'deep') {
      tail.push(['<div class="deepv"><span class="lbl">The deep version</span>', '<div class="ev">',
        ...b.rows.map((r) => `<a href="${esc(r.href)}"><b>${inline(r.name)}</b><small>${esc(bare(r.href))}</small><span>${inline(r.line)}</span></a>`), '</div>', '</div>'].join('\n'));
    } else tail.push(['<div class="src"><span class="lbl">Sources</span>', '<ul>', ...b.rows.map((r) => `<li>${inline(r)}</li>`), '</ul>', '</div>'].join('\n'));
  }
  return { short, body: [...sections.map((s) => `<section data-reveal>\n${s.join('\n')}\n</section>`), ...tail].join('\n') };
}

const updatedLine = (post) => (post.updated ? `<span>Updated ${time(post.updated)}</span>` : '');
const json = (x) => JSON.stringify(x, null, 2).replace(/</g, '\\u003c');
const person = (profile) => ({ '@type': 'Person', '@id': `${SITE}/#petri`, name: profile.name, jobTitle: profile.title, url: `${SITE}/` });
const company = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Sunrise Software Oy', url: `${SITE}/` };

function fill(frame, slots) {
  const used = new Set();
  const html = frame.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in slots)) throw new Error(`scripts/blog-frame.html asks for "${key}", which nothing fills`);
    used.add(key);
    return slots[key];
  });
  for (const key of Object.keys(slots)) if (!used.has(key)) throw new Error(`scripts/blog-frame.html has no place for "${key}"`);
  return html;
}
const FEED = `<link rel="alternate" type="application/rss+xml" title="${NAME} · Petri Korhonen" href="/blog/feed.xml">`;
const HOME = '      <a href="/">← Back to the front page</a>';

export function renderPost(post, frame, profile) {
  const { short, body } = rendered(post);
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${post.url}#post`,
    url: post.url,
    mainEntityOfPage: post.url,
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.changed,
    inLanguage: 'en',
    image: IMAGE,
    author: person(profile),
    publisher: company,
    isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: NAME, url: `${SITE}/blog/`, isPartOf: { '@id': `${SITE}/#website` } },
  };
  const main = `<!-- ============ ${post.path} (docs/blog/${post.slug}.md, scripts/blog.mjs) ============ -->
<main class="page" id="main">
  <div class="wrap">
<article class="col post">
<header class="title">
<span class="num" data-reveal>${NAME} · ${esc(post.kicker)}</span>
<h1 class="words" data-reveal data-split>${esc(post.title)}</h1>
<p class="lede">${esc(post.standfirst)}</p>
<p class="by"><span>${esc(profile.name)}</span><span>Published ${time(post.published)}</span>${updatedLine(post)}</p>
</header>
${short}
<div class="body">
${body}
<div class="author"><span class="lbl">Written by</span>
<b>${esc(profile.name)}</b>
<p>${esc(profile.title)}</p>
<p>${esc(profile.leading)}</p>
<div class="go"><a href="/">sunrisesoftware.app</a><a href="${esc(profile.sameAs[0])}">${esc(bare(profile.sameAs[0]))}</a></div>
</div>
</div>
<a class="allp" href="/blog/">← All posts</a>
</article>
  </div>
</main>`;
  return fill(frame, {
    title: `${esc(post.title)} · Petri Korhonen`, description: esc(post.description), url: post.url, ogType: 'article', image: IMAGE, imageAlt: esc(IMAGE_ALT),
    alternates: `<link rel="alternate" type="text/markdown" href="${post.path}index.md">\n${FEED}`,
    structured: json(structured), linksClass: 'links two', links: `      <a href="/blog/">← All posts</a>\n${HOME}`, main, revised: '',
  });
}

// ---------- The index, the feed and the copies ----------

const newest = (posts) => posts.map((p) => p.changed).sort().at(-1);

export function renderIndex(posts, frame, profile) {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': BLOG_ID,
    url: `${SITE}/blog/`,
    name: NAME,
    description: LINE,
    inLanguage: 'en',
    author: person(profile),
    publisher: company,
    isPartOf: { '@id': `${SITE}/#website` },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', '@id': `${p.url}#post`, url: p.url, headline: p.title, datePublished: p.published, dateModified: p.changed })),
  };
  const rows = posts.map((p) => {
    const deep = p.blocks.some((b) => b.kind === 'deep' && b.rows.some((r) => SF3D.has(r.href)));
    return `<li data-reveal><span class="when">${time(p.published)}</span><div>
<h2><a href="${p.path}">${esc(p.title)}</a></h2>
<p>${esc(p.standfirst)}</p>${deep ? '\n<span class="dv">The deep version: sf3d.fi</span>' : ''}</div></li>`;
  });
  const main = `<!-- ============ /blog/ (scripts/blog.mjs) ============ -->
<main class="page" id="main">
  <div class="wrap">
<div class="col">
<header class="title">
<h1>${NAME}</h1>
<p class="lede">${esc(LINE)}</p>
</header>
<ol class="posts">
${rows.join('\n')}
</ol>
<a class="feed" href="/blog/feed.xml">RSS feed</a>
</div>
  </div>
</main>`;
  const date = newest(posts);
  return fill(frame, {
    title: `${NAME} · Petri Korhonen`, description: esc(LINE), url: `${SITE}/blog/`, ogType: 'website', image: IMAGE, imageAlt: esc(IMAGE_ALT),
    alternates: FEED, structured: json(structured), linksClass: 'links', links: HOME, main,
    revised: `<span data-revised="${date}">Revised ${writtenDate(date)}</span>`,
  });
}

export function renderFeed(posts) {
  const items = posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${p.url}</link>
      <guid isPermaLink="true">${p.url}</guid>
      <pubDate>${new Date(p.published).toUTCString()}</pubDate>
      <description>${esc(p.standfirst)}</description>
    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${NAME} · Petri Korhonen</title>
    <link>${SITE}/blog/</link>
    <description>${esc(LINE)}</description>
    <language>en</language>
    <atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
}

export function renderCopy(post, profile) {
  const q = JSON.stringify;
  const out = ['---', `title: ${q(post.title)}`, `description: ${q(post.description)}`, `author: ${q(profile.name)}`, `published: ${post.published}`,
    ...(post.updated ? [`updated: ${post.updated}`] : []), `canonical: ${post.url}`, '---', '', `# ${post.title}`, '', post.standfirst];
  const source = (b) => (b.source ? ['', `Source: ${b.source}`] : []);
  for (const b of post.blocks) {
    out.push('');
    if (b.kind === 'heading') out.push(`## ${forCopy(b.text)}`);
    else if (b.kind === 'p') out.push(forCopy(b.text));
    else if (b.kind === 'short') out.push(`**In short.** ${forCopy(b.text)}`);
    else if (b.kind === 'info') out.push(`**Good to know.** ${forCopy(b.text)}`, ...(b.rows ? ['', ...b.rows.map((r) => `- ${forCopy(r)}`)] : []), ...source(b));
    else if (b.kind === 'numbers') out.push('**In numbers**', '', ...b.rows.map((r) => `- ${forCopy(r.figure)}: ${forCopy(r.meaning)}`), ...source(b));
    else if (b.kind === 'deep') out.push('## The deep version', '', ...b.rows.map((r) => `- [${r.name}](${r.href}): ${forCopy(r.line)}`));
    else out.push('## Sources', '', ...b.rows.map((r) => `- ${forCopy(r)}`));
  }
  out.push('', '## Written by', '', `[${profile.name}](${SITE}/), ${profile.title}. ${profile.leading}`, '');
  return out.join('\n');
}

// The whole site in one short list. A page's line is its own title and description, so nothing is said twice here.
export function renderLlms(posts, pages, profile) {
  return [`# ${profile.name}, Sunrise Software`, '', `> ${profile.title} in Tampere, Finland. ${profile.leading}`, '',
    '## Pages', '', ...pages.map((p) => `- [${p.title}](${p.url}): ${p.description}`), '',
    `## ${NAME}`, '', LINE, '', ...posts.map((p) => `- [${p.title}](${p.url}index.md): ${p.standfirst}`), '',
    '## Elsewhere', '', '- [SF3D AI Lab](https://sf3d.fi/llms.txt): the deep versions, with their evidence', `- [GitHub](${profile.sameAs[0]})`, ''].join('\n');
}

const BLOG_ROW = /[ \t]*<url>\s*<loc>https:\/\/sunrisesoftware\.app\/blog\/[^<]*<\/loc>[\s\S]*?<\/url>\n/g;
export function renderSitemap(current, posts) {
  const row = (loc, date) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${date}</lastmod>\n  </url>\n`;
  const rows = posts.length ? row(`${SITE}/blog/`, newest(posts)) + posts.map((p) => row(p.url, p.changed)).join('') : '';
  const rest = current.replace(BLOG_ROW, '');
  if (!rest.includes('</urlset>')) throw new Error('sitemap.xml has no </urlset>');
  return rest.replace('</urlset>', () => `${rows}</urlset>`);
}

// ---------- The whole blog ----------

export function loadPosts(root) {
  const dir = resolve(root, 'docs/blog');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.md'))
    .map((f) => parsePost(f.slice(0, -3), readFileSync(resolve(dir, f), 'utf8')))
    .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

// The site's other pages for llms.txt, from the sitemap and each page's own head.
function sitePages(root, sitemap) {
  const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return [...sitemap.replace(BLOG_ROW, '').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
    const file = `${url.slice(SITE.length + 1)}index.html`;
    const html = readFileSync(resolve(root, file), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/);
    const description = html.match(/<meta name="description" content="([^"]+)">/);
    if (!title || !description) throw new Error(`${file} has no title or description for llms.txt`);
    return { url, title: unesc(title[1]), description: unesc(description[1]) };
  });
}

// Every file the script writes, by its path.
export function buildBlog(root) {
  const read = (f) => lf(readFileSync(resolve(root, f), 'utf8'));
  const posts = loadPosts(root);
  const { profile } = JSON.parse(read('docs/facts.json'));
  const frame = read('scripts/blog-frame.html');
  const sitemap = read('sitemap.xml');
  const files = new Map([['sitemap.xml', renderSitemap(sitemap, posts)], ['llms.txt', renderLlms(posts, sitePages(root, sitemap), profile)]]);
  if (posts.length) {
    files.set('blog/index.html', renderIndex(posts, frame, profile));
    files.set('blog/feed.xml', renderFeed(posts));
  }
  for (const p of posts) {
    files.set(`blog/${p.slug}/index.html`, renderPost(p, frame, profile));
    files.set(`blog/${p.slug}/index.md`, renderCopy(p, profile));
  }
  return { posts, files };
}

// What differs between the files wanted and the files there are. on: path to text; extra: every file under blog/.
export function differences(files, on, under) {
  const out = [];
  for (const [f, want] of files) {
    const got = on(f);
    if (got === null) out.push(`${f} is missing (run node scripts/blog.mjs)`);
    else if (lf(got) !== want) out.push(`${f} is not what node scripts/blog.mjs writes (change the source under docs/blog/ or the frame, and run it)`);
  }
  for (const f of under) if (!files.has(f)) out.push(`${f} has no source under docs/blog/`);
  return out;
}
export function blogDifferences(root, files) {
  const dir = resolve(root, 'blog');
  const under = existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile())
    .map((d) => resolve(d.parentPath, d.name).slice(resolve(root).length + 1).replaceAll('\\', '/')) : [];
  return differences(files, (f) => (existsSync(resolve(root, f)) ? readFileSync(resolve(root, f), 'utf8') : null), under);
}

// ---------- The rules of a blog page (BP.18), used by check-site.mjs ----------

// A marked release number leaves the text before the version rule reads it. After one of the owner's own products
// the number stays, so the mark cannot carry their versions onto a page. Works on a page and on a source.
export function withoutReleases(s, ownNames) {
  const own = new RegExp(`(?:${ownNames.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?:'s)?(?:\\s+(?:version|release))?\\s*$`, 'i');
  return s.replace(/<span data-release>([^<]*)<\/span>|\{release ([^{}]*)\}/g, (_, a, b, at) => {
    const before = s.slice(Math.max(0, at - 200), at).replace(/<[^>]*>/g, '').replace(/\*/g, '');
    return own.test(before) ? (a ?? b) : '';
  });
}

// A post's page against its own dates, its parts and the sitemap's date. Read from the page, not from the source,
// so that a fault in the template is seen too.
export function checkPostPage(name, html, lastmod) {
  const fails = [];
  let data = {};
  try { data = JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1]); } catch { /* check-site says so */ }
  if (data['@type'] !== 'BlogPosting') fails.push(`${name}: the structured data is not a BlogPosting (adr.sws.019, amended 29.12.2026)`);
  const shown = (label) => {
    const m = html.match(new RegExp(`>${label} <time datetime="([^"]+)">([^<]+)</time>`));
    if (m && (!isDate(m[1]) || writtenDate(m[1]) !== m[2])) fails.push(`${name}: ${label} is shown as "${m[2]}", its date is ${m[1]}`);
    return m ? m[1] : null;
  };
  const published = shown('Published');
  const updated = shown('Updated');
  if (!published) fails.push(`${name}: no Published date`);
  else {
    if (data.datePublished !== published) fails.push(`${name}: Published is ${published}, the structured data says ${data.datePublished}`);
    const changed = updated || published;
    if (data.dateModified !== changed) fails.push(`${name}: the text's date is ${changed}, the structured data's dateModified is ${data.dateModified}`);
    if (lastmod !== changed) fails.push(`${name}: the text's date is ${changed}, its sitemap lastmod is ${lastmod}`);
  }
  if (html.includes('data-revised')) fails.push(`${name}: a post has no Revised date in its footer (BP.12)`);
  const parts = [['<p class="lede">', 'standfirst'], ['>In short</p>', 'summary box'], ['>Written by</span>', 'author block'], ['class="allp" href="/blog/"', 'way back to the blog']];
  for (const [needle, what] of parts) if (html.split(needle).length !== 2) fails.push(`${name}: the ${what} is not there once (BP.5)`);
  return fails;
}
export function unlinkedPosts(indexHtml, paths) {
  return paths.filter((p) => !indexHtml.includes(`href="${p}"`)).map((p) => `blog/index.html does not link ${p}`);
}
// A post's directory the sitemap does not name: check-site reads only the pages the sitemap has.
export function unlistedPosts(slugs, paths) {
  return slugs.filter((s) => !paths.includes(`/blog/${s}/`)).map((s) => `blog/${s}/index.html is a page but sitemap.xml does not name ${SITE}/blog/${s}/`);
}
// A draft fails the check whatever else is true: a pull request can show it, and stays red until it is read (BP.10).
export function draftPosts(posts) {
  return posts.filter((p) => p.draft).map((p) => `docs/blog/${p.slug}.md has "draft: true": Petri reads the opening and the ending first, and the line is taken out on his word, with the date set (BP.10)`);
}
export function unknownArticles(name, html) {
  const links = [...html.matchAll(/href="(https?:\/\/(?:www\.)?sf3d\.fi[^"]*)"/g)].map((m) => m[1]);
  return [...new Set(links)].filter((u) => !SF3D.has(u)).map((u) => `${name}: ${u} is not among the sf3d.fi articles known to scripts/blog.mjs (open it, then add it)`);
}

// ---------- The self-test ----------

export function blogSelfTest() {
  const broken = [];
  const profile = { name: 'Petri Korhonen', title: 'Full-stack AI Developer', leading: 'I lead.', sameAs: ['https://github.com/x'] };
  const frame = '<title>{{title}}</title><meta name="description" content="{{description}}">{{url}}{{ogType}}{{image}}{{imageAlt}}{{alternates}}<script type="application/ld+json">{{structured}}</script><i class="{{linksClass}}">{{links}}</i>{{main}}<div class="foot">{{revised}}</div>';
  const src = `---
title: A "title" & more
kicker: Rooms
standfirst: One line.
published: 2026-12-29
---

::: short
One sentence. Two sentences.
:::

## A heading

Text with [a page](/rooms/), *stress*, **weight**, \`a < b\` and
{release v2.0.0} of a tool.

::: info
One. Two. Three. Four.
source: https://sf3d.fi/blog/what-somnus-does
:::

::: numbers
- 0.5 | A half, 1 Dec 2026.
:::

::: deep
- [What Somnus Does](https://sf3d.fi/blog/what-somnus-does) | The long one
:::

::: sources
- A book, 1950.
:::
`;
  const same = (what, got, want) => { if (got !== want) broken.push(`blog self-test: ${what}: expected ${JSON.stringify(want)}, got ${JSON.stringify(got)}`); };
  let post;
  let page;
  try { post = parsePost('a-post', src); page = renderPost(post, frame, profile); } catch (e) { return [`blog self-test: a good source is refused: ${e.message}`]; }

  // The page: what must be on it, and what must not.
  for (const s of ['A &quot;title&quot; &amp; more</h1>', '<a href="/rooms/">a page</a>, <em>stress</em>, <strong>weight</strong>, <code>a &lt; b</code> and <span data-release>v2.0.0</span> of a tool.',
    '<h2>A heading</h2>', '>Good to know</p>', '>In numbers</p>', '>The deep version</span>', '>Sources</span>', 'Published <time datetime="2026-12-29">29 Dec 2026</time>']) {
    if (!page.includes(s)) broken.push(`blog self-test: the page does not have ${s}`);
  }
  for (const s of ['{{', ':::', 'Updated', 'Revised', '{release']) if (page.includes(s)) broken.push(`blog self-test: the page has "${s}"`);
  same('a post without a fault', checkPostPage('p', page, '2026-12-29').join('; '), '');
  same('Windows line ends', renderPost(parsePost('a-post', src.replace(/\n/g, '\r\n')), frame, profile), page);
  const later = parsePost('a-post', src.replace('published: 2026-12-29', 'published: 2026-12-29\nupdated: 2027-01-05'));
  same('an updated post', checkPostPage('p', renderPost(later, frame, profile), '2027-01-05').join('; '), '');

  // A list in an info box (BR.6): seven rows are a list on the page and in the copy, and its marks are read.
  const info = 'One. Two. Three. Four.';
  const listed = (n) => ['What it holds:', ...Array.from({ length: n }, (_, i) => `- *thing* ${i + 1}`)].join('\n').replace('*thing* 2', 'thing 2');
  try {
    const seven = parsePost('a-post', src.replace(info, listed(7)));
    const html = renderPost(seven, frame, profile);
    same('the rows of a list', (html.match(/<li>(?:<em>thing<\/em>|thing) \d<\/li>/g) || []).length, 7);
    same('the line before a list', html.includes('<p>What it holds:</p>\n  <ul>'), true);
    same('a list in the copy', renderCopy(seven, profile).includes('**Good to know.** What it holds:\n\n- *thing* 1\n- thing 2\n'), true);
    same('a list and its source', html.includes('</ul>\n  <a class="deep"'), true);
  } catch (e) { broken.push(`blog self-test: a list of seven rows is refused: ${e.message}`); }

  // A box's source (BR.15): an address is a link as before, an own record is text on the page and in the copy.
  const address = 'source: https://sf3d.fi/blog/what-somnus-does';
  same('a source that is an address', page.includes('<a class="deep" href="https://sf3d.fi/blog/what-somnus-does">sf3d.fi/blog/what-somnus-does</a>') && !page.includes('class="from"'), true);
  same('an address in the copy', renderCopy(post, profile).includes('\nSource: https://sf3d.fi/blog/what-somnus-does\n'), true);
  try {
    const own = parsePost('a-post', src.replace('- 0.5 | A half, 1 Dec 2026.', "- 0.5 | A half, 1 Dec 2026.\nsource: The system's own records, read on 1 Dec 2026."));
    same('a source in words', renderPost(own, frame, profile).includes("</ul>\n  <p class=\"from\">Source: The system's own records, read on 1 Dec 2026.</p>\n</aside>"), true);
    same('a source in words in the copy', renderCopy(own, profile).includes("\n- 0.5: A half, 1 Dec 2026.\n\nSource: The system's own records, read on 1 Dec 2026.\n"), true);
  } catch (e) { broken.push(`blog self-test: a source in words is refused: ${e.message}`); }

  // Sources that must be refused: [what, from, to, the words of the error].
  const bad = [
    ['no title', 'title: A "title" & more\n', '', 'no title'],
    ['an unknown key', 'kicker: Rooms', 'kicker: Rooms\nauthor: X', 'unknown'],
    ['a date that does not exist', '2026-12-29', '2026-02-30', 'not a date'],
    ['a draft mark that is not true', 'kicker: Rooms', 'kicker: Rooms\ndraft: yes', 'either true or left out'],
    ['an update before the publication', 'kicker: Rooms', 'kicker: Rooms\nupdated: 2026-12-29', 'not after published'],
    ['no summary', '::: short\nOne sentence. Two sentences.\n:::\n', '', '::: short'],
    ['a summary of one sentence', 'One sentence. Two sentences.', 'One sentence.', '1 sentences'],
    ['an info box of five sentences', 'Four.', 'Four. Five.', '5 sentences'],
    ['an empty source', address, 'source:', 'neither an https address nor'],
    ['a source address without https', address, 'source: http://sf3d.fi/blog/what-somnus-does', 'neither an https address nor'],
    ['a source address without its beginning', address, 'source: sf3d.fi/blog/what-somnus-does', 'neither an https address nor'],
    ['a source address with a space', address, 'source: https://sf3d.fi/blog/what somnus does', 'neither an https address nor'],
    ['a source with a link in its words', address, 'source: The records [here](/rooms/)', 'neither an https address nor'],
    ['a list of eight rows', info, listed(8), '8 rows'],
    ['a list and a sentence after it', info, `${listed(2)}\nOne more sentence.`, 'cannot be read'],
    ['a list and sentences before it', info, listed(2).replace('What it holds:', 'One. What it holds:'), 'both a list and sentences'],
    ['a list with a sentence in a row', info, listed(2).replace('thing 2', 'thing 2. And more.'), 'both a list and sentences'],
    ['a list without its first line', info, listed(2).replace('What it holds:\n', ''), 'ends in a colon'],
    ['four figures', '- 0.5 | A half, 1 Dec 2026.', '- 1 | a\n- 2 | b\n- 3 | c\n- 4 | d', '4 rows'],
    ['three boxes', '::: numbers', '::: info\nOne.\n:::\n\n::: numbers', 'more than two'],
    ['a block without an end', '- A book, 1950.\n:::', '- A book, 1950.', 'has no end'],
    ['an unknown block', '::: info', '::: note', 'unknown block'],
    ['a list in the running text', 'Text with', '- Text with', 'does not know'],
    ['a stray mark', 'Text with', 'Text* with', 'is not part of a mark'],
    ['HTML in the text', 'Text with', '<b>Text</b> with', 'is not part of a mark'],
    ['a relative link', '(/rooms/)', '(rooms/)', 'neither https nor'],
    ['the sources before the end', '::: deep', '::: sources\n- X\n:::\n\n::: deep', 'more than one'],
  ];
  for (const [what, from, to, say] of bad) {
    const s = src.replace(from, () => to);
    if (s === src) { broken.push(`blog self-test: "${what}" changes nothing`); continue; }
    try { parsePost('a-post', s); broken.push(`blog self-test: a source with ${what} is accepted`); } catch (e) {
      if (!e.message.includes(say)) broken.push(`blog self-test: ${what} gives another error: ${e.message}`);
    }
  }
  for (const slug of ['glossary', 'A-Post', 'a_post', 'a--b']) {
    try { parsePost(slug, src); broken.push(`blog self-test: the address ${slug} is accepted`); } catch { /* right */ }
  }

  // The rules on a page: each broken page gives exactly the failures it was broken for.
  const pageCases = [
    ['another visible date', 'datetime="2026-12-29">29 Dec', 'datetime="2026-12-28">28 Dec', 3],
    ['a date written wrong', '>29 Dec 2026<', '>28 Dec 2026<', 1],
    ['another date in the structured data', '"datePublished": "2026-12-29"', '"datePublished": "2026-12-28"', 1],
    ['another dateModified', '"dateModified": "2026-12-29"', '"dateModified": "2026-12-30"', 1],
    ['a Revised date', '<div class="foot">', '<div class="foot" data-revised="2026-12-29">', 1],
    ['no summary', '>In short</p>', '></p>', 1],
    ['no author', '>Written by</span>', '></span>', 1],
    ['another kind of entity', '"@type": "BlogPosting"', '"@type": "WebPage"', 1],
  ];
  for (const [what, from, to, want] of pageCases) {
    const s = page.replace(from, () => to);
    if (s === page) { broken.push(`blog self-test: the page "${what}" changes nothing`); continue; }
    const got = checkPostPage('p', s, '2026-12-29');
    if (got.length !== want) broken.push(`blog self-test: ${what}: expected ${want} failure(s), got ${got.length}: ${got.join('; ')}`);
  }
  same('another date in the sitemap', checkPostPage('p', page, '2026-12-30').length, 1);

  // The marked release numbers: what must be let through, and what must stay for the version rule to catch.
  const names = ['Atlas', 'Ultra Gravel'];
  same('a marked release', withoutReleases('the tool <span data-release>v2.0.0</span>.', names), 'the tool .');
  same('a marked release in a source', withoutReleases('the tool {release v2.0.0}.', names), 'the tool .');
  same('a release without a mark', withoutReleases('the tool v2.0.0.', names), 'the tool v2.0.0.');
  same('a marked version of an own product', withoutReleases('<b>Atlas</b> <span data-release>v0.9</span>', names), '<b>Atlas</b> v0.9');
  same('a marked version of an own product in a source', withoutReleases("**Ultra Gravel**'s version {release 1.2}", names), "**Ultra Gravel**'s version 1.2");
  same('a name earlier in the sentence', withoutReleases('Atlas reads the tool {release v2.0.0}', names), 'Atlas reads the tool ');

  same('a post the index does not link', unlinkedPosts('<a href="/blog/a/">', ['/blog/a/', '/blog/b/']).length, 1);
  same('a post the sitemap does not name', unlistedPosts(['a', 'b'], ['/', '/blog/', '/blog/a/']).length, 1);
  // A draft and a finished post, through the same reading of a source; the draft's page is the page it would be.
  const draft = parsePost('a-draft', src.replace('kicker: Rooms', 'kicker: Rooms\ndraft: true'));
  const failed = draftPosts([post, draft]);
  same('a draft fails and a finished post does not', failed.length, 1);
  same('the failure names the draft', String(failed[0]).startsWith('docs/blog/a-draft.md has "draft: true"'), true);
  same('finished posts alone', draftPosts([post]).length, 0);
  same('the page of a draft', renderPost({ ...draft, slug: post.slug, path: post.path, url: post.url }, frame, profile), page);

  same('known articles', unknownArticles('p', '<a href="https://sf3d.fi/blog/why-i-built-atlas"></a><a href="https://sf3d.fi/"></a><a href="https://example.com/sf3d.fi"></a>').length, 0);
  same('an unknown article', unknownArticles('p', '<a href="https://sf3d.fi/blog/why-i-build-atlas"></a>').length, 1);

  // The copies.
  const copy = renderCopy(post, profile);
  if (!copy.includes(`[a page](${SITE}/rooms/)`) || !copy.includes(' v2.0.0 of a tool.') || copy.includes(':::')) broken.push('blog self-test: the Markdown copy is not whole');
  if (!renderFeed([post]).includes('<title>A &quot;title&quot; &amp; more</title>')) broken.push('blog self-test: the feed does not escape a title');
  const map = '<urlset>\n  <url>\n    <loc>https://sunrisesoftware.app/</loc>\n  </url>\n</urlset>\n';
  const once = renderSitemap(map, [post]);
  same('the sitemap written twice', renderSitemap(once, [post]), once);
  same('the sitemap without posts', renderSitemap(once, []), map);
  same('the rows in the sitemap', (once.match(/<lastmod>2026-12-29<\/lastmod>/g) || []).length, 2);

  // The comparison with the committed files.
  const files = new Map([['blog/a', 'x\n']]);
  same('a file as written', differences(files, () => 'x\r\n', ['blog/a']).length, 0);
  same('a changed file', differences(files, () => 'y\n', ['blog/a']).length, 1);
  same('a missing file', differences(files, () => null, []).length, 1);
  same('a file without a source', differences(files, () => 'x\n', ['blog/a', 'blog/b/index.html']).length, 1);
  return broken;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const stop = (list) => { if (list.length) { console.error(list.map((x) => `  - ${x}`).join('\n')); process.exit(1); } };
  stop(blogSelfTest());
  if (process.argv.includes('--self-test')) console.log('blog self-test ok');
  else {
    let built;
    try { built = buildBlog(root); } catch (e) { stop([e.message]); }
    const { posts, files } = built;
    if (!process.argv.includes('--check')) {
      for (const [f, text] of files) {
        mkdirSync(dirname(resolve(root, f)), { recursive: true });
        writeFileSync(resolve(root, f), text);
      }
    }
    stop(blogDifferences(root, files));
    console.log(`blog ok: ${posts.length} post(s), ${files.size} files ${process.argv.includes('--check') ? 'as committed' : 'written'}`);
    for (const d of draftPosts(posts)) console.log(`draft, check-site fails on it: ${d}`);
  }
}
