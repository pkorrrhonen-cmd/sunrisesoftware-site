// The card sites (adr.sws.030): small company pages whose source is kept and deployed in another repository,
// while their facts and their check are kept here. The facts are the "cards" block of docs/facts.json;
// check-site.mjs --cards fetches the live pages and compares them. That needs the network, so it is part of
// the session routine and never of CI. CI checks the shape of the block and runs the self-test below.
//
// What it compares is what the card says today with what was read and written down. It does not say what the
// card ought to say: those questions are Petri's, listed in docs/design/cards.md.
//
// Alone:  node scripts/cards.mjs --self-test

import { checkProfilePage } from './profile.mjs';
import { checkTerms } from './terms.mjs';

const LANGS = ['fi', 'en'];
const isText = (x) => typeof x === 'string' && x.trim() !== '';
// The crawlers whose way in is a fact of the card, and the two answers the fact can have (round BQ.7).
export const AI_CRAWLERS = ['GPTBot', 'ClaudeBot'];
const CRAWLER_STATES = ['blocked', 'allowed'];
const isHttps = (x) => /^https:\/\/\S+$/.test(x || '');

// The shape of the block, so a typo fails loudly instead of switching a check off.
export function validateCards(cards) {
  if (!cards || !Array.isArray(cards.sites) || cards.sites.length === 0) return ['docs/facts.json has no card sites (adr.sws.030)'];
  const errors = [];
  for (const c of cards.sites) {
    const at = `facts card ${c.site || '(no site)'}`;
    for (const key of ['site', 'source', 'deploy', 'checked']) if (!isText(c[key])) errors.push(`${at}: no ${key}`);
    const pages = Array.isArray(c.pages) ? c.pages : [];
    if (pages.length === 0) errors.push(`${at}: no pages`);
    for (const p of pages) {
      if (!LANGS.includes(p.lang) || !isHttps(p.url)) errors.push(`${at}: a page needs a lang (${LANGS.join(' or ')}) and an https url`);
      if (typeof p.structured_data !== 'boolean') errors.push(`${at}: the page ${p.url} does not say whether it has structured data`);
      if (!isText(c.person?.role?.[p.lang])) errors.push(`${at}: no role in the language "${p.lang}"`);
      if (!isHttps(c.company?.product?.href?.[p.lang])) errors.push(`${at}: no product address in the language "${p.lang}"`);
    }
    for (const key of ['name', 'business_id', 'town']) if (!isText(c.company?.[key])) errors.push(`${at}: the company has no ${key}`);
    if (!isText(c.company?.product?.name)) errors.push(`${at}: the company has no product name`);
    if (!Number.isInteger(c.company?.founders)) errors.push(`${at}: the number of founders is not a number`);
    if (c.company && c.company.founded !== null && !Number.isInteger(c.company.founded)) errors.push(`${at}: founded is a year, or null when the card states none`);
    if (!isText(c.person?.name)) errors.push(`${at}: the person has no name`);
    if (!CRAWLER_STATES.includes(c.ai_crawlers)) errors.push(`${at}: ai_crawlers is not "${CRAWLER_STATES.join('" or "')}"`);
  }
  return errors;
}

// ---------- Reading ----------

const squeeze = (s) => s.replace(/\s+/g, ' ').trim();
const entities = (s) => s.replace(/&nbsp;|&#160;/g, ' ').replace(/&middot;/g, '·').replace(/&#39;|&rsquo;/g, "'").replace(/&amp;/g, '&');
const text = (html) => squeeze(entities(html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')));

function structured(html) {
  const found = [];
  const broken = [];
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === 'object') { found.push(x); Object.values(x).forEach(walk); }
  };
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { walk(JSON.parse(m[1])); } catch (e) { broken.push(e.message); }
  }
  return { found, broken };
}
const isA = (x, type) => [].concat(x['@type'] || []).includes(type);

// A founding year in either language: "founded in 2025", "since 2025", "perustettu vuonna 2025".
const YEAR_RE = /\b(?:est\.?|established|founded|since|perustettu|perustettiin|vuodesta)\s+(?:in\s+|vuonna\s+)?(\d{4})\b/gi;

// The parts of the card that are about the person: every element that names them, and their own entries in the
// structured data. The profile guard reads these and nothing else, so another founder's title or the card
// company's own year is not measured against the profile.
function personParts(html, name, found) {
  const blocks = [...html.matchAll(/<(li|p|dd|h[1-6])\b[^>]*>[\s\S]*?<\/\1>|<meta\b[^>]*>/g)].map((m) => m[0]).filter((b) => entities(b).includes(name));
  const own = found.filter((x) => isA(x, 'Person') && x.name === name);
  return `${blocks.join('\n')}\n<script type="application/ld+json">${JSON.stringify(own)}</script>`.replace(YEAR_RE, ' ');
}

// ---------- The check ----------

// One live page against its facts. got is { status, url, html }, the address being the one that answered.
export function checkCard(card, page, got, profile) {
  const at = page.url;
  if (got.error) return [`${at}: no answer (${got.error})`];
  if (got.status !== 200) return [`${at}: answered ${got.status}`];
  const { html } = got;
  const { company, person } = card;
  const fails = [];

  // 200 alone proves nothing: a site without a 404 page answers any address with its front page. The page has to
  // be the one asked for, in its own language.
  const lang = html.match(/<html\b[^>]*\blang="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (got.url !== page.url) fails.push(`${at}: the answer came from ${got.url}`);
  if (lang !== page.lang || canonical !== page.url) {
    return [...fails, `${at}: not the page asked for: lang "${lang}" and canonical ${canonical}, the facts say "${page.lang}" and ${page.url}`];
  }

  // The company.
  const said = text(html.slice(html.indexOf('<body')));
  const say = (what, value) => { if (!said.includes(value)) fails.push(`${at}: does not say the company's ${what} "${value}"`); };
  say('name', company.name);
  say('business id', company.business_id);
  say('town', company.town);
  say('product', company.product.name);
  for (const [id] of html.matchAll(/\b\d{7}-\d\b/g)) if (id !== company.business_id) fails.push(`${at}: another business id, ${id}`);
  if (!html.includes(`href="${company.product.href[page.lang]}"`)) fails.push(`${at}: does not link ${company.product.href[page.lang]}`);

  // The person and the number of founders.
  const people = [...html.matchAll(/<li class="person">([\s\S]*?)<\/li>/g)].map((m) => ({
    name: text(m[1].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1] || ''),
    role: text(m[1].match(/<p class="role">([\s\S]*?)<\/p>/)?.[1] || ''),
  }));
  if (people.length !== company.founders) fails.push(`${at}: shows ${people.length} founder(s), the facts say ${company.founders}`);
  const entry = people.find((p) => p.name === person.name);
  if (!entry) fails.push(`${at}: no founder named ${person.name}`);
  else if (entry.role !== person.role[page.lang]) fails.push(`${at}: ${person.name}'s role is "${entry.role}", the facts say "${person.role[page.lang]}"`);

  // The structured data, where the page has it.
  const { found, broken } = structured(html);
  for (const b of broken) fails.push(`${at}: the structured data does not parse (${b})`);
  const org = found.find((x) => isA(x, 'Organization'));
  if (Boolean(org) !== page.structured_data && broken.length === 0) fails.push(`${at}: ${org ? 'has' : 'has no'} Organization in its structured data, the facts say otherwise`);
  if (org) {
    const same = (what, value, want) => { if (value !== want) fails.push(`${at}: the structured data's ${what} is "${value}", the facts say "${want}"`); };
    same('name', org.name, company.name);
    same('legalName', org.legalName, company.name);
    same('business id', org.identifier?.value, company.business_id);
    same('town', org.address?.addressLocality, company.town);
    same('brand', org.brand?.name, company.product.name);
    const founders = [].concat(org.founder || []);
    same('number of founders', founders.length, company.founders);
    if (!founders.some((x) => x.name === person.name)) fails.push(`${at}: the structured data's founders do not name ${person.name}`);
    if ('foundingDate' in org && String(org.foundingDate).slice(0, 4) !== String(company.founded)) fails.push(`${at}: the structured data's foundingDate is "${org.foundingDate}", the facts have ${company.founded ?? 'none'}`);
  }

  // A founding year is the card company's own, unless Petri's company is named beside it.
  for (const m of said.matchAll(YEAR_RE)) {
    const near = said.slice(Math.max(0, m.index - 80), m.index + m[0].length + 80);
    const [whose, year] = near.includes('Sunrise Software') ? ['Sunrise Software', profile.founded] : [company.name, company.founded];
    if (Number(m[1]) !== year) fails.push(`${at}: a founding year for ${whose}, "${m[0]}", the facts have ${year ?? 'none'}`);
  }

  // The profile's own guard (adr.sws.028) on what the card says of the person: the title, the job title in the
  // structured data, the placings, the leading sentence and the withdrawn words.
  fails.push(...checkProfilePage(at, personParts(html, person.name, found), profile, 'bare').map((f) => `profile: ${f}`));
  return fails;
}

// The glossary's phrases (adr.sws.029) in an English page. The glossary's Finnish terms have no guard yet.
export const cardTerms = (page, html) => (page.lang === 'en' ? checkTerms(`${page.url.replace(/^https:\/\//, '')}index.html`, html) : []);

// Whether robots.txt lets a crawler read a path (RFC 9309): the groups that name the crawler, or the ones for *
// when none does; the longest rule that fits decides, and an allow wins a tie. A text without rules, such as a
// web page in the place of a missing file, forbids nothing.
export function robotsAllows(robots, crawler, path) {
  const groups = [];
  let open = null;
  for (const raw of robots.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, '').match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') {
      if (!open || open.rules.length) groups.push(open = { agents: [], rules: [] });
      open.agents.push(m[2].toLowerCase());
    } else if (open) open.rules.push({ allow: key === 'allow', path: m[2] });
  }
  const named = groups.filter((g) => g.agents.includes(crawler.toLowerCase()));
  const rules = (named.length ? named : groups.filter((g) => g.agents.includes('*'))).flatMap((g) => g.rules);
  const fits = (rule) => rule.path !== '' && new RegExp(`^${rule.path.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replaceAll('*', '.*')}`).test(path);
  const best = rules.filter(fits).sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow))[0];
  return !best || best.allow;
}

// The card's robots.txt against the fact. Every page of the card counts, for every crawler above.
export const robotsUrl = (card) => new URL('/robots.txt', card.pages[0].url).href;
export function checkRobots(card, got) {
  const at = robotsUrl(card);
  if (got.error) return [`${at}: no answer (${got.error})`];
  if (got.status !== 200 && got.status !== 404) return [`${at}: answered ${got.status}`];
  const robots = got.status === 404 ? '' : got.html;
  return AI_CRAWLERS.flatMap((crawler) => card.pages.flatMap((page) => {
    const state = robotsAllows(robots, crawler, new URL(page.url).pathname) ? 'allowed' : 'blocked';
    return state === card.ai_crawlers ? [] : [`${at}: ${crawler} is ${state} from ${page.url}, the facts say "${card.ai_crawlers}"`];
  }));
}

export async function fetchCard(page) {
  try {
    const r = await fetch(page.url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    return { status: r.status, url: r.url, html: await r.text() };
  } catch (e) {
    return { error: e.message };
  }
}

// ---------- The self-test ----------

// A made-up card that must pass, and the same card broken one way at a time: each must give exactly one failure,
// the one named, so a check that has stopped seeing is itself seen (LESSONS 11.11.2026).
export function cardsSelfTest() {
  const profile = {
    name: 'Petri Korhonen', title: 'Full-stack AI Developer', founded: 2025, leading: 'I build it and lead the work: people and agents.',
    sameAs: ['https://example.com/p'], events: [{ date: '2026-11-08', name: 'Some Hackathon', subject: 'A thing', result: 'third of fifteen' }],
  };
  const card = {
    site: 'card.example', source: 's', deploy: 'd', checked: 'c', ai_crawlers: 'blocked',
    pages: [{ lang: 'fi', url: 'https://card.example/', structured_data: true }, { lang: 'en', url: 'https://card.example/en/', structured_data: false }],
    company: { name: 'Example Oy', business_id: '1234567-1', town: 'Tampere', founders: 2, founded: null, product: { name: 'Thing', href: { fi: 'https://thing.example', en: 'https://thing.example/en/' } } },
    person: { name: 'Petri Korhonen', role: { fi: 'Perustaja · kehitys', en: 'Founder · development' } },
  };
  const org = {
    '@type': 'Organization', name: 'Example Oy', legalName: 'Example Oy', identifier: { value: '1234567-1' }, address: { addressLocality: 'Tampere' },
    founder: [{ '@type': 'Person', name: 'Petri Korhonen' }, { '@type': 'Person', name: 'Another Founder' }], brand: { name: 'Thing' },
  };
  const make = (i, data = org) => {
    const p = card.pages[i];
    return `<!doctype html><html lang="${p.lang}"><head><link rel="canonical" href="${p.url}">${p.structured_data ? `<script type="application/ld+json">${JSON.stringify(data)}</script>` : ''}</head>`
      + `<body><p class="lead">Example Oy makes Thing.</p><a href="${card.company.product.href[p.lang]}">Thing</a><ul>`
      + `<li class="person"><h3>Petri Korhonen</h3><p class="role">${card.person.role[p.lang]}</p></li><li class="person"><h3>Another Founder</h3><p class="role">Senior AI engineer</p></li></ul>`
      + '<dl><dd>1234567-1</dd><dd>33100 Tampere</dd></dl><span>© 2026 Example Oy</span></body></html>';
  };
  const [fi, en] = [make(0), make(1)];
  const live = (i, html, more = {}) => ({ status: 200, url: card.pages[i].url, html, ...more });
  const swap = (s, a, b) => { if (!s.includes(a)) throw new Error(`cards self-test: "${a}" is not in the sample`); return s.replaceAll(a, b); };
  const add = (s, x) => swap(s, '<dl>', `${x}<dl>`);

  const cases = [
    // [what, page index, the answer, a part of the one failure expected, or null for none]
    ['the Finnish card as written down', 0, live(0, fi), null],
    ['the English card as written down', 1, live(1, en), null],
    ['no answer', 0, { error: 'timeout' }, 'no answer'],
    ['a server error', 0, live(0, fi, { status: 503 }), 'answered 503'],
    ['the front page in place of the English one', 1, live(1, fi), 'not the page asked for'],
    ['a redirect elsewhere', 1, live(1, en, { url: 'https://other.example/' }), 'the answer came from'],
    ['another role', 1, live(1, swap(en, 'Founder · development', 'Founder · sales')), "role is \"Founder · sales\""],
    ['the person gone', 1, live(1, swap(en, '<h3>Petri Korhonen</h3>', '<h3>Someone Else</h3>')), 'no founder named'],
    ['a third founder', 1, live(1, swap(en, '</ul>', '<li class="person"><h3>Third</h3><p class="role">x</p></li></ul>')), 'shows 3 founder(s)'],
    ['the company name gone', 1, live(1, swap(en, 'Example Oy', 'Other')), "does not say the company's name"],
    ['the product name gone', 1, live(1, swap(en, 'Thing', 'It')), "does not say the company's product"],
    ['the town gone', 1, live(1, swap(en, 'Tampere', 'Turku')), 'does not say the company\'s town'],
    ['the business id gone', 1, live(1, swap(en, '<dd>1234567-1</dd>', '')), 'does not say the company\'s business id'],
    ['a second business id', 1, live(1, add(en, '<p>7654321-9</p>')), 'another business id'],
    ['the product link gone', 1, live(1, swap(en, 'href="https://thing.example/en/"', 'href="https://thing.example/fi/"')), 'does not link'],
    ['the structured data gone', 0, live(0, fi.replace(/<script[\s\S]*?<\/script>/, '')), 'has no Organization'],
    ['the structured data broken', 0, live(0, swap(fi, '"@type":"Organization",', '"@type":,')), 'does not parse'],
    ['structured data the facts do not know', 1, live(1, swap(en, '</head>', `<script type="application/ld+json">${JSON.stringify(org)}</script></head>`)), 'has Organization'],
    ['another name in the structured data', 0, live(0, make(0, { ...org, name: 'Other Oy' })), "data's name"],
    ['another legal name in the structured data', 0, live(0, make(0, { ...org, legalName: 'Other Oy' })), "data's legalName"],
    ['no business id in the structured data', 0, live(0, make(0, { ...org, identifier: undefined })), "data's business id"],
    ['another town in the structured data', 0, live(0, make(0, { ...org, address: { addressLocality: 'Turku' } })), "data's town"],
    ['a third founder in the structured data', 0, live(0, make(0, { ...org, founder: [...org.founder, { '@type': 'Person', name: 'Third' }] })), "data's number of founders"],
    ['the person not among the founders', 0, live(0, make(0, { ...org, founder: [{ '@type': 'Person', name: 'Someone' }, org.founder[1]] })), "data's founders do not name"],
    ['another brand in the structured data', 0, live(0, make(0, { ...org, brand: { name: 'Other' } })), "data's brand"],
    ['a founding date in the structured data', 0, live(0, make(0, { ...org, foundingDate: '2020' })), 'foundingDate is "2020"'],
    ['a founding year the facts do not have', 1, live(1, add(en, '<p>Founded in 2020.</p>')), 'a founding year for Example Oy'],
    ['the same in Finnish', 0, live(0, add(fi, '<p>Perustettu vuonna 2020.</p>')), 'a founding year for Example Oy'],
    ["a wrong year for Petri's company", 1, live(1, add(en, '<p>Petri Korhonen runs Sunrise Software, founded in 2024.</p>')), 'a founding year for Sunrise Software'],
    ["the right year for Petri's company", 1, live(1, add(en, '<p>Petri Korhonen runs Sunrise Software, founded in 2025.</p>')), null],
    ['another title for Petri in the text', 1, live(1, add(en, '<p>Petri Korhonen is a senior AI engineer.</p>')), 'a title other than'],
    ['the same title for someone else', 1, live(1, add(en, '<p>We hired a senior AI engineer.</p>')), null],
    ['the profile title', 1, live(1, add(en, '<p>Petri Korhonen is a Full-stack AI Developer.</p>')), null],
    ['another job title in the structured data', 0, live(0, make(0, { ...org, founder: [{ ...org.founder[0], jobTitle: 'CTO' }, org.founder[1]] })), "data's jobTitle"],
    ["another founder's job title", 0, live(0, make(0, { ...org, founder: [org.founder[0], { ...org.founder[1], jobTitle: 'CMO' }] })), null],
    ['a placing the facts do not have', 1, live(1, add(en, '<p>Petri Korhonen took second place at Some Hackathon.</p>')), 'a placing'],
  ];
  const broken = [];
  for (const [what, i, got, want] of cases) {
    const fails = checkCard(card, card.pages[i], got, profile);
    const right = want === null ? fails.length === 0 : fails.length === 1 && fails[0].includes(want);
    if (!right) broken.push(`cards check broken: ${what}: expected ${want === null ? 'no failure' : `one with "${want}"`}, got [${fails.join(' | ')}]`);
  }

  // robots.txt: [what, the text, GPTBot allowed on /en/, ClaudeBot allowed on /en/].
  const both = 'User-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n';
  const robots = [
    ['both turned away by name, with everything open to the rest', `User-agent: *\nAllow: /\n\n${both}\nUser-agent: *\nAllow: /\n`, false, false],
    ['everything open', 'User-agent: *\nAllow: /\n', true, true],
    ['everything closed', 'User-agent: *\nDisallow: /\n', false, false],
    ['two names over one rule', 'User-agent: GPTBot\nUser-agent: claudebot\nDisallow: /\n', false, false],
    ['one of the two', 'User-agent: GPTBot\nDisallow: /\n', false, true],
    ['its own group goes before the one for all', 'User-agent: *\nDisallow: /\nUser-agent: GPTBot\nAllow: /\n', true, false],
    ['two groups for one name', 'User-agent: GPTBot\nAllow: /fi/\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: GPTBot\nDisallow: /\n', false, true],
    ['the longer rule decides', 'User-agent: *\nDisallow: /\nAllow: /en/\n', true, true],
    ['the longer rule decides, the other way', 'User-agent: *\nAllow: /\nDisallow: /en/\n', false, false],
    ['a comment after a rule', 'User-agent: * # all\nDisallow: / # everything\n', false, false],
    ['an allow wins a tie', 'User-agent: *\nDisallow: /en/\nAllow: /en/\n', true, true],
    ['a rule for another path', 'User-agent: *\nDisallow: /docs/\n', true, true],
    ['a rule with a star', 'User-agent: *\nDisallow: /*n/\n', false, false],
    ['a rule that ends elsewhere', 'User-agent: *\nDisallow: /e$\n', true, true],
    ['a rule that ends here', 'User-agent: *\nDisallow: /en/$\n', false, false],
    ['an empty disallow forbids nothing', 'User-agent: *\nDisallow:\n', true, true],
    ['a rule in a comment', 'User-agent: *\n# Disallow: /\nAllow: /\n', true, true],
    ['a name that only begins the same', 'User-agent: GPTBot-Other\nDisallow: /\n', true, true],
    ['a web page in its place', en, true, true],
  ];
  for (const [what, robotsText, gpt, claude] of robots) {
    const got = AI_CRAWLERS.map((c) => robotsAllows(robotsText, c, '/en/'));
    if (got[0] !== gpt || got[1] !== claude) broken.push(`cards robots check broken: ${what}: expected ${gpt} and ${claude}, got ${got.join(' and ')}`);
  }
  const open = { ...card, ai_crawlers: 'allowed' };
  const answers = [
    ['blocked, as the facts say', card, { status: 200, html: both }, 0], ['open, as the facts say', open, { status: 200, html: '' }, 0],
    ['no file, and the facts say open', open, { status: 404, html: both }, 0],
    ['opened, while the facts say blocked', card, { status: 200, html: '' }, 4], ['closed again, while the facts say open', open, { status: 200, html: both }, 4],
    ['one crawler of two', card, { status: 200, html: 'User-agent: GPTBot\nDisallow: /' }, 2], ['one page of two', card, { status: 200, html: 'User-agent: *\nDisallow: /en/' }, 2],
    ['no answer', open, { error: 'timeout' }, 1], ['a server error', open, { status: 503, html: '' }, 1],
  ];
  for (const [what, c, got, want] of answers) {
    const n = checkRobots(c, got).length;
    if (n !== want) broken.push(`cards robots check broken: ${what}: expected ${want} failure(s), got ${n}`);
  }

  const seen = (i, html) => cardTerms(card.pages[i], html).map((f) => f.said).join();
  if (seen(1, add(en, '<p>a team <b>room</b></p>')) !== 'team room') broken.push('cards check broken: a forbidden expression on the English card is not found');
  if (seen(1, en) !== '') broken.push('cards check broken: the English sample has a forbidden expression');

  if (validateCards({ sites: [card] }).length !== 0) broken.push(`cards facts validation broken: it refuses a whole card (${validateCards({ sites: [card] }).join('; ')})`);
  const without = (change) => { const c = structuredClone(card); change(c); return validateCards({ sites: [c] }); };
  const faults = [
    ['no source', (c) => { delete c.source; }], ['no checked', (c) => { c.checked = ''; }], ['no pages', (c) => { c.pages = []; }],
    ['an unknown language', (c) => { c.pages[1].lang = 'sv'; }], ['no word on the structured data', (c) => { delete c.pages[0].structured_data; }],
    ['an address without https', (c) => { c.pages[0].url = 'card.example'; }], ['no product address in a language', (c) => { delete c.company.product.href.en; }],
    ['no product name', (c) => { delete c.company.product.name; }], ['no name for the person', (c) => { c.person.name = ''; }],
    ['no role in a language', (c) => { delete c.person.role.en; }], ['no business id', (c) => { delete c.company.business_id; }],
    ['no word on the crawlers', (c) => { delete c.ai_crawlers; }], ['another word on the crawlers', (c) => { c.ai_crawlers = 'yes'; }],
    ['founded left out', (c) => { delete c.company.founded; }], ['founders as a word', (c) => { c.company.founders = 'two'; }],
  ];
  for (const [what, change] of faults) if (without(change).length === 0) broken.push(`cards facts validation broken: it passes ${what}`);
  if (validateCards(undefined).length === 0 || validateCards({ sites: [] }).length === 0) broken.push('cards facts validation broken: it passes an empty block');
  return broken;
}

if (process.argv[1] && process.argv[1].endsWith('cards.mjs')) {
  const broken = cardsSelfTest();
  if (broken.length) { console.error(broken.map((x) => `  - ${x}`).join('\n')); process.exit(1); }
  console.log('cards self-test ok: the whole card passes, and each broken one gives its own failure');
}
