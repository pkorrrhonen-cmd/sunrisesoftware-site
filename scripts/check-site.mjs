// Dependency-free checks for the static site. Run: node scripts/check-site.mjs [--links] [--readme <path>] [--cards]
// CI runs it without --links and --cards (no network in the gate); --links HEAD-checks every external URL.
// --readme <path> also compares the profile README with docs/facts.json: its product table (adr.sws.014)
// and its title, founding year, leading sentence and events (adr.sws.028).
// --cards fetches the card sites and compares them with the "cards" block of docs/facts.json (adr.sws.030).
// Every page the sitemap names is checked: the front page and each sub-page (the SEED, section 5.8), the blog's index
// and its posts (adr.sws.031).
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFacts, validateFacts, checkPages, selfTest, renderReadmeBlock, readmeBlock } from './facts.mjs';
import { validateProfile, checkProfilePage, checkProfileReadme, profileSelfTest } from './profile.mjs';
import { checkTerms, sayTerm, termsSelfTest, failTerms, EXCEPTIONS, GLOSSARY } from './terms.mjs';
import { validateCards, checkCard, cardTerms, checkRobots, robotsUrl, fetchCard, cardsSelfTest, AI_CRAWLERS } from './cards.mjs';
import { buildBlog, blogDifferences, blogSelfTest, withoutReleases, checkPostPage, unlinkedPosts, unlistedPosts, unknownArticles, draftPosts } from './blog.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://sunrisesoftware.app';
const buildInfo = JSON.parse(readFileSync(resolve(root, 'docs/BUILD_INFO.json'), 'utf8'));
const failures = [];
const fail = (msg) => failures.push(msg);

// 0. The pages: every <url> in sitemap.xml, each with its own lastmod. A page's file is the
// address's path plus index.html, so /silent-context/ is silent-context/index.html.
const sitemap = readFileSync(resolve(root, 'sitemap.xml'), 'utf8');
const pages = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>)?/g)]
  .map(([, loc, lastmod]) => {
    const path = loc.startsWith(SITE) ? loc.slice(SITE.length) : null;
    const file = path === null ? null : (path.replace(/^\//, '') + (path.endsWith('/') ? 'index.html' : ''));
    // A post is a page under /blog/ (adr.sws.031): the blog's index links it, and it has dates of its own.
    return { loc, lastmod, path, file: file || 'index.html', post: /^\/blog\/[^/]+\/$/.test(path || '') };
  });
if (!pages.some((p) => p.loc === `${SITE}/`)) fail('sitemap.xml does not name the canonical address');
for (const p of pages) {
  if (p.path === null) fail(`sitemap.xml names an address outside the site: ${p.loc}`);
  else if (!p.path.endsWith('/')) fail(`sitemap.xml address does not end in a slash: ${p.loc}`);
  if (!p.lastmod) fail(`sitemap.xml has no <lastmod> for ${p.loc}`);
  if (!existsSync(resolve(root, p.file))) fail(`sitemap.xml names ${p.loc}, but ${p.file} does not exist`);
}
// ...and every sub-page on disk is in the sitemap (a directory at the root holding an index.html).
const NOT_PAGES = new Set(['docs', 'scripts', 'images', 'media', 'scc', 'source-assets', 'node_modules', '.git', '.github', '.claude', '.wrangler']);
for (const d of readdirSync(root)) {
  if (NOT_PAGES.has(d) || !statSync(resolve(root, d)).isDirectory()) continue;
  if (existsSync(resolve(root, d, 'index.html')) && !pages.some((p) => p.file === `${d}/index.html`)) {
    fail(`${d}/index.html is a page but sitemap.xml does not name ${SITE}/${d}/`);
  }
}

// ...and every post on disk, one level down.
const blogDir = resolve(root, 'blog');
const slugsOnDisk = existsSync(blogDir) ? readdirSync(blogDir).filter((d) => existsSync(resolve(blogDir, d, 'index.html'))) : [];
for (const f of unlistedPosts(slugsOnDisk, pages.map((p) => p.path))) fail(f);

// The facts are read here because the version guard on a post needs the names of the site's own products; they
// are checked in section 9.
const facts = loadFacts(root);
const ownNames = (facts.groups || []).flatMap((g) => (g.products || []).map((p) => p.name));

// The version guard. The escapes in this pattern were eaten once (\b became a literal backspace and
// \d became "d"), so from 20.9. to 11.11.2026 the guard matched nothing at all.
// The self-test below keeps a broken pattern from passing silently again.
const VERSION_RE = /\bv\d+\.\d+(?:\.\d+)?\b|\b(?:MasterForge|Luviamo|Virustutka|Atlas|Somnus|SpectralForge|TilastoSilta|ReviewGlass)\s+\d+\.\d+/;
const mustHit = ['Luviamo v0.385', 'Atlas v0.9', 'MasterForge 4.44', 'SpectralForge v2.0'];
const mustMiss = ['1335.90 pts', 'version="1.0"', 'cubic-bezier(.22,1,.36,1)', 'Revised 20 Sep 2026'];
for (const s of mustHit) if (!VERSION_RE.test(s)) fail(`version guard broken: it does not catch "${s}"`);
for (const s of mustMiss) if (VERSION_RE.test(s)) fail(`version guard too wide: it catches "${s}"`);

// Forbidden strings: withheld names, corrected errors, relative-time copy (adr.sws.004, 006).
const forbidden = [
  'Premius',
  '2008&ndash;2016',
  '2008–2016',
  'Launching within the month',
  'coming soon',
  'within the month',
  'recently',
];

// A local reference: images/, media/, source-assets/ or fonts/, written relative to the page, from
// the root (/media/...), or as the site's own absolute URL (og:image); in an attribute, in each
// entry of a srcset, or in a CSS url() (the self-hosted fonts, adr.sws.025). data-full is the
// full-size picture the lightbox opens for a carousel card that shows a smaller width of it.
const LOCAL = String.raw`(?:https:\/\/sunrisesoftware\.app)?\/?(?:images|media|source-assets|fonts)\/`;
const REF_RE = new RegExp(String.raw`(?:src|href|content|poster|data-poster|data-full)="(${LOCAL}[^"]+)"`, 'g');
const SRCSET_RE = /srcset="([^"]+)"/g;
const URL_RE = new RegExp(String.raw`url\((${LOCAL}[^)'"\s]+)\)`, 'g');
const LOCAL_START = new RegExp(`^${LOCAL}`);
function localRefs(html) {
  const refs = new Set([...html.matchAll(REF_RE)].map((m) => m[1]));
  for (const m of html.matchAll(SRCSET_RE)) {
    for (const entry of m[1].split(',')) {
      const url = entry.trim().split(/\s+/)[0];
      if (LOCAL_START.test(url)) refs.add(url);
    }
  }
  for (const m of html.matchAll(URL_RE)) refs.add(m[1]);
  return refs;
}
// Self-test: references that must be found, and ones that must not (LESSONS 11.11.2026).
{
  const sample = [
    '<img src="images/a.webp" srcset="images/a-440.webp 440w, /images/a.webp 880w" sizes="440px">',
    '<video poster="/media/p-1280.jpg" data-poster="/media/p-720.jpg"></video>',
    "<style>@font-face{src:url(/fonts/x-latin-v1.woff2) format('woff2')}</style>",
    '<link rel="preload" href="/fonts/x-latin-v1.woff2" as="font">',
    '<div data-zoom data-cap="images/not-a-file.webp" data-full="images/d-full.webp"><img src="images/d-820.webp"></div>',
    '<img srcset="https://cdn.example.com/b.webp 1x"><a href="https://example.com/images/c.png">',
    "<div style=\"background:url(data:image/svg+xml,abc)\"></div>",
  ].join('\n');
  const want = ['images/a.webp', 'images/a-440.webp', '/images/a.webp', '/media/p-1280.jpg', '/media/p-720.jpg', '/fonts/x-latin-v1.woff2', 'images/d-full.webp', 'images/d-820.webp'];
  const got = localRefs(sample);
  const wrong = [...want.filter((w) => !got.has(w)).map((w) => `not found: ${w}`), ...[...got].filter((g) => !want.includes(g)).map((g) => `found but foreign: ${g}`)];
  if (wrong.length) { console.error(`check-site's reference self-test failed: ${wrong.join('; ')}`); process.exit(1); }
}
let localCount = 0;
const allHtml = [];

for (const page of pages) {
  if (!existsSync(resolve(root, page.file))) continue;
  const name = page.file;
  const html = readFileSync(resolve(root, page.file), 'utf8');
  const front = page.file === 'index.html';
  allHtml.push(html);

  // 1. Every local image and media reference exists.
  const refs = localRefs(html);
  for (const ref of refs) {
    const fromRoot = ref.startsWith('/') || ref.startsWith(SITE);
    const rel = ref.replace(SITE, '').replace(/^\//, '');
    const target = fromRoot ? resolve(root, rel) : resolve(root, dirname(page.file), rel);
    if (!existsSync(target)) fail(`missing file referenced from ${name}: ${ref}`);
  }
  localCount += refs.size;

  // 2. Required head elements, and a canonical link to the page's own address.
  const required = [
    ['<meta name="description"', 'meta description'],
    ['<link rel="canonical"', 'canonical link'],
    ['property="og:title"', 'Open Graph title'],
    ['property="og:image"', 'Open Graph image'],
    ['property="og:image:alt"', 'Open Graph image alt'],
    ['type="application/ld+json"', 'JSON-LD structured data'],
    ['<link rel="icon"', 'favicon'],
  ];
  for (const [needle, what] of required) {
    if (!html.includes(needle)) fail(`missing ${what} in the <head> of ${name}`);
  }
  if (!html.includes(`<link rel="canonical" href="${page.loc}">`)) fail(`${name}: canonical is not ${page.loc}`);
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block[1]); } catch (e) { fail(`${name}: JSON-LD does not parse (${e.message})`); }
  }

  // 3. No em dashes in on-page copy (style and script blocks excluded).
  const body = html.slice(html.indexOf('<body'), html.lastIndexOf('</body>'))
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '');
  if (/—|&mdash;/.test(body)) fail(`em dash in on-page copy of ${name} (use a comma, a colon, or restructure)`);

  // 3b. No product version numbers: they age silently (adr.sws.015). Statuses carry a date.
  // Checked over the whole file so the drawn instruments' card data is covered too.
  // In a post another maker's release number passes when its source marks it (BP.18, scripts/blog.mjs).
  const versionHit = (page.post ? withoutReleases(html, ownNames) : html).match(VERSION_RE);
  if (versionHit) fail(`product version number in ${name}: "${versionHit[0]}" (adr.sws.015: statuses carry a date, not a version)`);

  // 4. Forbidden strings.
  for (const s of forbidden) {
    if (html.toLowerCase().includes(s.toLowerCase())) fail(`forbidden string in ${name} (body, script or head): "${s}"`);
  }

  // 5. The footer revision date: the front page's equals BUILD_INFO.updated (adr.sws.004), and
  // every page's equals its own lastmod in the sitemap. A post has no footer date (BP.12): its Published and
  // Updated are compared with the sitemap and the structured data instead.
  const revised = html.match(/data-revised="(\d{4}-\d{2}-\d{2})"/);
  if (page.post) {
    for (const f of checkPostPage(name, html, page.lastmod)) fail(f);
  } else if (!revised) fail(`${name}: footer has no data-revised="YYYY-MM-DD" attribute`);
  else {
    if (front && revised[1] !== buildInfo.updated) {
      fail(`footer revision ${revised[1]} differs from docs/BUILD_INFO.json updated ${buildInfo.updated}`);
    }
    if (page.lastmod && revised[1] !== page.lastmod) {
      fail(`${name}: footer revision ${revised[1]} differs from its sitemap lastmod ${page.lastmod}`);
    }
  }

  if (front) {
    // 6. The GitHub profile link appears where adr.sws.007 says (nav, meta row, §05, JSON-LD).
    const github = (html.match(/https:\/\/github\.com\/pkorrrhonen-cmd(?!\/)/g) || []).length;
    if (github < 4) fail(`GitHub profile link appears ${github} times, expected at least 4 (adr.sws.007)`);
    // The front page links every sub-page and the blog's index; the index links the posts (6c).
    for (const p of pages) {
      if (p.path && p.path !== '/' && !p.post && !html.includes(`href="${p.path}"`)) {
        fail(`the front page does not link ${p.path}`);
      }
    }
  } else {
    // 6b. A sub-page has the back button in the nav row and again at its foot (the SEED, 2.1).
    const back = (html.match(/href="\/"/g) || []).length;
    if (back < 3) fail(`${name}: links the front page ${back} times, expected the wordmark and the back button twice`);
    if (!/>[^<]*Back to the front page</.test(html)) fail(`${name}: no "Back to the front page" button`);
  }
}

// 6c. The blog (adr.sws.031). The self-test runs first. The committed pages, copies, feed, llms.txt and sitemap rows
// are exactly what scripts/blog.mjs writes; the index links every post; every link to sf3d.fi goes to a known article;
// and the sources, the feed and llms.txt keep the rules of the pages' words. A draft is a failure:
// a preview and a pull request show it as it would be published, and the check stays red until Petri has read it (BP.10).
for (const b of blogSelfTest()) fail(b);
const blogTexts = [];
try {
  const { posts, files } = buildBlog(root);
  for (const f of blogDifferences(root, files)) fail(f);
  const onDisk = (f) => (existsSync(resolve(root, f)) ? readFileSync(resolve(root, f), 'utf8') : '');
  if (posts.length) for (const f of unlinkedPosts(onDisk('blog/index.html'), pages.filter((p) => p.post).map((p) => p.path))) fail(f);
  for (const p of pages) if (p.path && p.path.startsWith('/blog/')) for (const f of unknownArticles(p.file, onDisk(p.file))) fail(f);
  for (const p of posts) blogTexts.push(`docs/blog/${p.slug}.md`);
  blogTexts.push('llms.txt', ...(posts.length ? ['blog/feed.xml'] : []));
  for (const f of blogTexts) {
    const text = onDisk(f);
    for (const s of forbidden) if (text.toLowerCase().includes(s.toLowerCase())) fail(`forbidden string in ${f}: "${s}"`);
    const hit = withoutReleases(text, ownNames).match(VERSION_RE);
    if (hit) fail(`product version number in ${f}: "${hit[0]}" (adr.sws.015; another maker's release is marked {release ...})`);
    if (/\u2014|&mdash;/.test(text)) fail(`em dash in ${f}`);
  }
  for (const f of draftPosts(posts)) fail(f);
} catch (e) { fail(`the blog cannot be built: ${e.message}`); }

// 7. The front page's lastmod equals BUILD_INFO.updated (SEED 5.3).
const frontPage = pages.find((p) => p.loc === `${SITE}/`);
if (frontPage && frontPage.lastmod !== buildInfo.updated) {
  fail(`sitemap.xml lastmod ${frontPage.lastmod} differs from docs/BUILD_INFO.json updated ${buildInfo.updated}`);
}

// 8. The files a crawler, a browser and a phone ask for by name must exist as
// files, not be answered by the front page (adr.sws.017).
for (const f of ['404.html', 'favicon.ico', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'site.webmanifest']) {
  if (!existsSync(resolve(root, f))) fail(`missing site file: ${f}`);
}

// 9. The facts the page shares with the profile README (adr.sws.014): every product's status on the
// front page (its group, state, year, address, licence) and on its sub-page against docs/facts.json,
// and no product on the page without a fact. The check's own self-test runs first (facts.mjs).
for (const b of selfTest()) fail(b);
for (const e of validateFacts(facts)) fail(e);
// The facts feed a public README, so the page's own rules hold for their words too.
const factsText = readFileSync(resolve(root, 'docs/facts.json'), 'utf8');
for (const s of forbidden) if (factsText.toLowerCase().includes(s.toLowerCase())) fail(`forbidden string in docs/facts.json: "${s}"`);
const factsVersion = factsText.match(VERSION_RE);
if (factsVersion) fail(`product version number in docs/facts.json: "${factsVersion[0]}" (adr.sws.015)`);
if (/—/.test(factsText)) fail('em dash in docs/facts.json (use a comma, a colon, or restructure)');
const subpages = Object.fromEntries(pages
  .filter((p) => p.path && p.path !== '/' && existsSync(resolve(root, p.file)))
  .map((p) => [p.path, readFileSync(resolve(root, p.file), 'utf8')]));
const factCheck = checkPages(facts, readFileSync(resolve(root, 'index.html'), 'utf8'), subpages);
for (const f of factCheck.fails) fail(f);

// 9a. The profile facts (adr.sws.028): the title, the founding year, the leading sentence and the dated events
// on every page against the "profile" block of docs/facts.json. Its failures begin with "profile:". The
// self-test runs first (profile.mjs), and nothing is checked against a block that is not whole.
for (const b of profileSelfTest()) fail(b);
const profileErrors = validateProfile(facts.profile);
for (const e of profileErrors) fail(e);
if (profileErrors.length === 0) {
  const surfaces = pages.filter((p) => existsSync(resolve(root, p.file))).map((p) => [p.file, p.file === 'index.html' ? 'front' : 'sub']);
  if (existsSync(resolve(root, '404.html'))) surfaces.push(['404.html', 'bare']);
  for (const [file, kind] of surfaces) {
    for (const f of checkProfilePage(file, readFileSync(resolve(root, file), 'utf8'), facts.profile, kind)) fail(`profile: ${f}`);
  }
}

// 9b. The shared glossary's phrases (adr.sws.029): the pages, the 404 page, the captions under media/, and
// docs/facts.json, which feeds the README; the README and the cards below. A finding fails the check. The
// self-test runs first, and then a made-up finding goes through the step that fails the real ones.
for (const b of termsSelfTest()) fail(b);
{
  const heard = [];
  failTerms(checkTerms('x.html', '<p>a team room</p>'), (f) => heard.push(f));
  if (heard.length !== 1) fail('terms guard broken: a finding does not fail the check (failTerms and TERMS_FAIL in scripts/terms.mjs)');
}
const termFinds = [];
const readTerms = (name, text) => termFinds.push(...checkTerms(name, text).map((f) => sayTerm(name, f)));
for (const file of [...pages.map((p) => p.file), '404.html', ...readdirSync(resolve(root, 'media')).filter((f) => f.endsWith('.vtt')).map((f) => `media/${f}`), 'docs/facts.json', ...blogTexts]) {
  if (existsSync(resolve(root, file))) readTerms(file, readFileSync(resolve(root, file), 'utf8'));
}

// 9c. Optional: the profile README's generated product table equals what readme-facts.mjs would
// write, and the README carries none of the forbidden strings. Not run in CI (the README is in
// another repository); the session routine runs it against the profile checkout.
const readmeAt = process.argv.indexOf('--readme');
let readmeChecked = null;
if (readmeAt > 0) {
  const path = process.argv[readmeAt + 1];
  if (!path || !existsSync(path)) fail(`--readme: no README at ${path}`);
  else {
    const readme = readFileSync(path, 'utf8');
    const block = readmeBlock(readme);
    if (!block) fail(`${path}: no "<!-- facts:start" ... "<!-- facts:end -->" markers`);
    else if (block.text !== renderReadmeBlock(facts, readme.includes('\r\n') ? '\r\n' : '\n')) {
      fail(`${path}: the product table differs from docs/facts.json (run node scripts/readme-facts.mjs ${path})`);
    }
    for (const s of forbidden) if (readme.toLowerCase().includes(s.toLowerCase())) fail(`forbidden string in ${path}: "${s}"`);
    if (/—/.test(readme)) fail(`em dash in ${path}`);
    if (profileErrors.length === 0) for (const f of checkProfileReadme(path, readme, facts.profile)) fail(`profile: ${f}`);
    readTerms(path, readme);
    readmeChecked = path;
  }
}

// 9d. The card sites (adr.sws.030). The self-test and the shape of the facts are checked on every run; the live
// pages only with --cards, as that needs the network. The session routine runs it.
for (const b of cardsSelfTest()) fail(b);
const cardErrors = validateCards(facts.cards);
for (const e of cardErrors) fail(e);
const cardsRead = [];
if (process.argv.includes('--cards') && cardErrors.length === 0 && profileErrors.length === 0) {
  for (const card of facts.cards.sites) {
    for (const page of card.pages) {
      const got = await fetchCard(page);
      const found = checkCard(card, page, got, facts.profile);
      for (const f of found) fail(`card: ${f}`);
      if (got.html) termFinds.push(...cardTerms(page, got.html).map((f) => sayTerm(page.url, f)));
      cardsRead.push(`${page.url} ${found.length === 0 ? 'matches' : 'differs'}`);
    }
    for (const f of checkRobots(card, await fetchCard({ url: robotsUrl(card) }))) fail(`card: ${f}`);
    cardsRead.push(`${AI_CRAWLERS.join(' and ')} ${card.ai_crawlers} in its robots.txt, as the facts say`);
  }
}

// 10. Optional: external links answer (2xx/3xx). Not run in CI.
if (process.argv.includes('--links')) {
  const urls = [...new Set(allHtml.flatMap((h) => [...h.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1])))]
    .filter((u) => !u.startsWith('https://fonts.') && !u.startsWith(SITE));
  const results = await Promise.all(urls.map(async (u) => {
    try {
      let r = await fetch(u, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(20000) });
      // Some hosts refuse HEAD (the Silent context demo answers 405); ask them with GET instead.
      if (r.status === 405 || r.status === 501) r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(30000) });
      return [u, r.status];
    } catch (e) {
      return [u, `error: ${e.message}`];
    }
  }));
  for (const [u, status] of results) {
    const ok = typeof status === 'number' && status < 400;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${status} ${u}`);
    if (!ok) fail(`external link ${u} answered ${status}`);
  }
}

// A pending difference is a decided fact the page does not carry yet (docs/facts.json "pending"):
// shown on every run so it is not forgotten, and a failure once the page is fixed and the record stays.
for (const n of factCheck.notes) console.log(n);

failTerms(termFinds, fail);
console.log(`terms: ${termFinds.length} finding(s) against ${GLOSSARY.slug} v${GLOSSARY.version}, each fails the check; excepted by name: ${EXCEPTIONS.map((e) => e.file).join(', ') || 'none'}`);

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed:`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`${pages.length} page(s) ok (${pages.map((p) => p.path).join(', ')}): ${localCount} local files, revision ${buildInfo.updated}, version ${buildInfo.version}`);
console.log(`facts ok: ${facts.groups.reduce((n, g) => n + g.products.length, 0)} products against docs/facts.json (checked ${facts.checked}), ${factCheck.notes.length} pending${readmeChecked ? `; ${readmeChecked} matches` : ''}`);
if (cardsRead.length) console.log(`cards ok: ${cardsRead.join(', ')}`);
console.log(`profile ok: "${facts.profile.title}", founded ${facts.profile.founded}, ${facts.profile.events.length} events on ${pages.length} page(s) and 404.html`);
