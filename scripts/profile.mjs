// The profile facts (adr.sws.027, adr.sws.028): the title, the founding year, the leading sentence,
// the person's addresses and the dated events, one place for all of them: the "profile" block of docs/facts.json.
// check-site.mjs checks every page against it in CI and, with --readme, the profile README.
//
// Most of these checks forbid something, so they carry their own self-test below (CLAUDE.md, LESSONS
// 11.11.2026): strings and pages that must be caught, and ones that must not. check-site runs it on
// every run, before it trusts a green result.
//
// What this cannot see: LinkedIn, the GitHub bio and repository fields, and text drawn into a picture
// or a video (images/og-front.jpg carries the founding year as pixels).

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-11-29" as both surfaces write it: "29 Nov 2026".
export function writtenDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

// The shape of the block, so a typo fails loudly instead of switching a check off.
export function validateProfile(profile) {
  if (!profile) return ['docs/facts.json has no profile block (adr.sws.028)'];
  const errors = [];
  for (const key of ['name', 'title', 'leading', 'checked']) {
    if (typeof profile[key] !== 'string' || !profile[key].trim()) errors.push(`facts profile: no ${key}`);
  }
  if (!Number.isInteger(profile.founded) || profile.founded < 2000 || profile.founded > 2100) errors.push('facts profile: founded is not a year');
  if (!Array.isArray(profile.sameAs) || profile.sameAs.length === 0 || !profile.sameAs.every((u) => /^https:\/\/\S+$/.test(u))) errors.push('facts profile: sameAs is not a list of https addresses');
  if (!Array.isArray(profile.events) || profile.events.length === 0) errors.push('facts profile: no events');
  for (const e of profile.events || []) {
    const at = `facts profile event ${e.name || '(no name)'}`;
    if (!e.name || !e.subject) errors.push(`${at}: needs a name and a subject`);
    if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e.date || '')) errors.push(`${at}: date is not YYYY-MM-DD`);
    if (e.result !== null && (typeof e.result !== 'string' || !e.result)) errors.push(`${at}: result is a text, or null when there was no placing`);
    if (e.result && !(e.result.match(PLACING_RE) || []).length) errors.push(`${at}: the result "${e.result}" is not a placing the check can read`);
  }
  return errors;
}

// ---------- Reading ----------

const entities = (s) => s
  .replace(/&nbsp;|&#160;|\u00a0/g, ' ').replace(/&middot;/g, '·').replace(/&#39;|&rsquo;/g, "'").replace(/&amp;/g, '&');
const squeeze = (s) => s.replace(/\s+/g, ' ').trim();
const text = (html) => squeeze(entities(html.replace(/<[^>]+>/g, ' ')));

// A page without its styles, its code and its comments; the structured data stays, as it is a claim too.
const copyOf = (html) => html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, '');

// Every object in a page's structured data, nested ones too. A block that does not parse is check-site's
// own failure (section 2) and is skipped here.
function entitiesIn(html) {
  const found = [];
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === 'object') { found.push(x); Object.values(x).forEach(walk); }
  };
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { walk(JSON.parse(m[1])); } catch { /* reported by check-site */ }
  }
  return found;
}
const isA = (x, type) => [].concat(x['@type'] || []).includes(type);

// ---------- The guards on a text ----------

// A founding year: "Est. 2024", "established 2024", "founded in 2025", "founded in March 2025".
const YEAR_RE = /\b(?:est\.?|established|founded)\s+(?:in\s+)?(?:(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+)?(\d{4})\b/gi;

// A title that is not the decided one. A title is written with "Full-stack " in front of "AI Developer";
// Founder may stand in a sentence ("the founder of ...") but not as a label, a job title or an opening.
const TITLE_RES = [
  /(?<!\bfull-stack )\b(?:lead |senior )?AI (?:developer|engineer|architect|lead)\b/gi,
  /\bfull[- ]?stack (?:software |web )?(?:developer|engineer)\b/gi,
  /\bfull-stack AI (?:engineer|architect|lead)\b/gi,
  />\s*Founder\s*</g,
  /\bFounder\s*(?:&|and\b|,|·)\s*(?:CEO|Full|AI|Lead|Developer)/g,
  /\bPetri Korhonen\s*[,·:]\s*Founder\b/g,
  /^Founder\b/gm,
];

// A placing in a competition: "second place", "third of fifteen".
const PLACING_RE = /\b(?:first|second|third|fourth|fifth)\s+(?:place\b|of\s+(?:\d+|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b)/gi;

// Withdrawn 29.12.2026: these words stand on no surface, in capitals or not.
const WITHDRAWN_RE = /none of it is improvised/gi;

const around = (s, i, len) => squeeze(s.slice(Math.max(0, i - 40), i + len + 20));

function wrongYears(s, profile) {
  return [...s.matchAll(YEAR_RE)].filter((m) => Number(m[1]) !== profile.founded).map((m) => around(s, m.index, m[0].length));
}
function wrongTitles(s) {
  return TITLE_RES.flatMap((re) => [...s.matchAll(re)].map((m) => around(s, m.index, m[0].length)));
}
// Only a placing written next to an event's name is that event's: SF3D's third place in a league is not.
function wrongPlacings(s, profile) {
  return [...s.matchAll(PLACING_RE)].filter((m) => {
    const near = s.slice(Math.max(0, m.index - 120), m.index + m[0].length + 120).toLowerCase();
    const named = profile.events.filter((e) => near.includes(e.name.toLowerCase()));
    return named.length > 0 && !named.some((e) => (e.result || '').toLowerCase() === m[0].toLowerCase());
  }).map((m) => around(s, m.index, m[0].length));
}
// The leading sentence is written whole, or in its one decided short form, which ends at "around them."
// (round BJ.1, the bio and the banner's alt text).
function brokenLeading(s, profile) {
  const broken = [];
  const opening = profile.leading.split(' and ')[0];
  const allowed = [profile.leading, `${profile.leading.split(':')[0]}.`];
  for (let i = s.indexOf(opening); i >= 0; i = s.indexOf(opening, i + 1)) {
    if (!allowed.some((a) => s.startsWith(a, i))) broken.push(squeeze(s.slice(i, i + 110)));
  }
  return broken;
}

function withdrawnWords(s) {
  return [...s.matchAll(WITHDRAWN_RE)].map((m) => around(s, m.index, m[0].length));
}
const withdrawn = (where, readings) => readings.map(withdrawnWords).reduce((a, b) => (b.length > a.length ? b : a)).map((x) => `${where}: a withdrawn sentence: "${x}"`);

// The drift checks every surface gets: a page, the 404 page, the README. A page is given twice, with its
// tags (for attributes and labels) and as a reader reads it (for a phrase split by a tag); each guard
// reports the reading that found more, so one fault is not reported twice.
function drift(where, readings, profile) {
  const guards = [
    [wrongYears, (x) => `${where}: a founding year other than ${profile.founded}: "${x}"`],
    [wrongTitles, (x) => `${where}: a title other than "${profile.title}": "${x}"`],
    [wrongPlacings, (x) => `${where}: a placing the event in docs/facts.json does not have: "${x}"`],
    [brokenLeading, (x) => `${where}: the leading sentence is not word for word: "${x}..."`],
  ];
  return guards.flatMap(([guard, say]) => readings.map((s) => guard(s, profile)).reduce((a, b) => (b.length > a.length ? b : a)).map(say));
}

// The dated events of one surface against the facts: the same dates in the same order, and each entry
// naming its event, its subject and its placing.
function checkEvents(where, got, profile) {
  const fails = [];
  const want = profile.events;
  if (got.length === 0) return [`${where}: no dated events were found, the facts have ${want.length}`];
  for (const g of got) if (!want.some((e) => e.date === g.date)) fails.push(`${where}: an event dated ${g.date} has no fact in docs/facts.json`);
  for (const e of want) {
    const g = got.find((x) => x.date === e.date);
    if (!g) { fails.push(`${where}: the event of ${writtenDate(e.date)} (${e.name}) is missing`); continue; }
    for (const part of [e.name, e.subject, e.result].filter(Boolean)) {
      if (!g.text.toLowerCase().includes(part.toLowerCase())) fails.push(`${where}: the event of ${writtenDate(e.date)} does not say "${part}": "${g.text.slice(0, 90)}..."`);
    }
    if (!e.result && (g.text.match(PLACING_RE) || []).length) fails.push(`${where}: the event of ${writtenDate(e.date)} claims a placing, the facts have none: "${g.text.slice(0, 90)}..."`);
  }
  if (fails.length === 0 && got.map((g) => g.date).join() !== want.map((e) => e.date).join()) fails.push(`${where}: the events are in a different order than in docs/facts.json`);
  return fails;
}

// ---------- The surfaces ----------

// One page. kind is 'front', 'sub' or 'bare' (the 404 page: no footer, only the drift checks).
export function checkProfilePage(name, html, profile, kind) {
  const fails = [];
  const est = `Est. ${profile.founded}`;
  let copy = copyOf(html);

  // The kicker and the footer must say the year. They are taken out of the copy afterwards, so a wrong
  // year in them is reported once, by its place.
  const takeOut = (what, re) => {
    const m = copy.match(re);
    const said = m ? text(m[1]) : null;
    if (said === null) fails.push(`${name}: ${what} was not found, so its year was not checked`);
    else if (!said.includes(est)) fails.push(`${name}: ${what} says "${said}", the facts say "${est}"`);
    if (m) copy = copy.replace(m[0], '');
  };
  if (kind === 'front') takeOut('the hero kicker', /<div class="kicker"[^>]*>([\s\S]*?)<\/div>/);
  if (kind !== 'bare') takeOut('the footer', /<div class="foot"[^>]*>([\s\S]*?)<\/div>/);

  // The structured data, wherever it states one of the facts.
  const graph = entitiesIn(html);
  for (const x of graph) {
    if ('foundingDate' in x && String(x.foundingDate) !== String(profile.founded)) fails.push(`${name}: the structured data's foundingDate is "${x.foundingDate}", the facts say "${profile.founded}"`);
    if ('jobTitle' in x && x.jobTitle !== profile.title) fails.push(`${name}: the structured data's jobTitle is "${x.jobTitle}", the facts say "${profile.title}"`);
    for (const a of [].concat(x.award || [])) {
      const won = profile.events.some((e) => e.result && [e.name, e.result].every((p) => String(a).toLowerCase().includes(p.toLowerCase())));
      if (!won) fails.push(`${name}: the structured data's award "${a}" does not name an event of docs/facts.json with its placing`);
    }
  }
  if (kind === 'front') {
    if (!graph.some((x) => isA(x, 'Organization') && 'foundingDate' in x)) fails.push(`${name}: the structured data's Organization has no foundingDate`);
    const same = graph.filter((x) => isA(x, 'Person') && x.name === profile.name).flatMap((x) => x.sameAs || []);
    for (const u of profile.sameAs) if (!same.includes(u)) fails.push(`${name}: the structured data's Person does not have ${u} in its sameAs`);
    if (!graph.some((x) => isA(x, 'Person') && x.name === profile.name && 'jobTitle' in x)) fails.push(`${name}: the structured data has no Person named ${profile.name} with a jobTitle`);
    const items = [...copy.matchAll(/<li class="tl-item"[^>]*>([\s\S]*?)<\/li>/g)].map((m) => {
      const time = m[1].match(/<time datetime="([^"]+)"[^>]*>([^<]*)<\/time>/);
      if (time && /^\d{4}-\d{2}-\d{2}$/.test(time[1]) && squeeze(time[2]) !== writtenDate(time[1])) fails.push(`${name}: the event of ${writtenDate(time[1])} is shown as "${squeeze(time[2])}"`);
      return { date: time ? time[1] : 'no date', text: text(m[1]) };
    });
    fails.push(...checkEvents(name, items, profile));
  }

  // The withdrawn words are forbidden in the whole file, comments and code included.
  fails.push(...withdrawn(name, [squeeze(entities(html)), text(html)]));

  // Everything else on the page.
  fails.push(...drift(name, [squeeze(entities(copy)), text(copy)], profile));
  return [...new Set(fails)];
}

// The profile README: its opening, the year, the leading sentence and the events of "## Recent".
export function checkProfileReadme(name, readme, profile) {
  const fails = [];
  const md = readme.replace(/\r\n/g, '\n');
  const s = squeeze(md);
  const opening = md.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^(?:!\[|#|<)/.test(p)) || '';
  if (!opening.startsWith(profile.title)) fails.push(`${name}: the opening does not start with "${profile.title}": "${opening.slice(0, 60)}..."`);
  if (![...s.matchAll(YEAR_RE)].some((m) => Number(m[1]) === profile.founded)) fails.push(`${name}: does not say the company was founded in ${profile.founded}`);
  if (!s.includes(profile.leading)) fails.push(`${name}: the leading sentence is missing: "${profile.leading.slice(0, 60)}..."`);
  const recent = (md.split(/^## Recent[ \t]*$/m)[1] || '').split(/^## /m)[0];
  const items = [...recent.matchAll(/^- (.+)$/gm)].map((m) => {
    const d = m[1].match(/^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4}):/);
    const month = d ? MONTHS.indexOf(d[2]) + 1 : 0;
    return { date: month ? `${d[3]}-${String(month).padStart(2, '0')}-${d[1].padStart(2, '0')}` : 'no date', text: m[1] };
  });
  fails.push(...checkEvents(name, items, profile));
  // Line by line, so that "Founder ..." opening a paragraph is seen as an opening.
  for (const line of md.split('\n')) fails.push(...drift(name, [line], profile));
  fails.push(...withdrawn(name, [s]));
  return [...new Set(fails)];
}

// ---------- The self-test ----------

// Strings each guard must catch and must not, then whole pages and READMEs, each broken in one way.
// Every broken one must give exactly the failure it was broken for, so a check that dies is noticed.
export function profileSelfTest() {
  const broken = [];
  const profile = {
    name: 'Petri Korhonen', title: 'Full-stack AI Developer', founded: 2025,
    leading: 'I build AI systems end to end and lead the work around them: people, agents and decisions in one place.',
    checked: 'self-test', sameAs: ['https://github.com/x', 'https://www.linkedin.com/in/x/'],
    events: [
      { date: '2026-11-29', name: 'CASSINI Hackathon', subject: 'GridGuard', result: 'second place' },
      { date: '2026-10-18', name: 'AMD Developer Hackathon', subject: 'As Prescribed', result: null },
    ],
  };

  const guards = [
    ['year', (s) => wrongYears(s, profile),
      ['Sunrise Software · Tampere, Finland · Est. 2024', 'EST. 2024', 'established 2024', 'the company I founded in 2024', 'founded in March 2024', 'Est. 2026'],
      ['Est. 2025', 'the company I founded in 2025', 'founded in March 2025', 'the latest 2024 figures', 'SF3D, 2006 to 2016', 'Live · 2026 →', 'Revised 6 Dec 2026', 'the best 2024 record']],
    ['title', wrongTitles,
      ['AI Developer in Tampere', 'Founder & AI Developer', 'Lead AI Developer', 'Full stack AI Developer', 'Full-stack Developer', 'Full-stack AI Engineer', '<b>Founder</b>Petri Korhonen', 'Petri Korhonen, Founder', 'Founder of Sunrise Software Oy'],
      ['Full-stack AI Developer in Tampere, Finland', 'full-stack AI developer: how I work', 'the AMD Developer Hackathon', 'Petri Korhonen, founder of Sunrise Software, arms folded', '"founder": { "@id": "#petri" }', 'I lead the work around them', 'two AI agents from two model families', 'the AI developers of today', 'development manager at a rehabilitation company']],
    ['placing', (s) => wrongPlacings(s, profile),
      ['first place at the CASSINI Hackathon', 'CASSINI Hackathon: third of fifteen', 'second place at the AMD Developer Hackathon'],
      ['GridGuard, second place at the CASSINI Hackathon', 'the league table with SF3D in third place worldwide', 'ours was placed first', 'first of the teams on the challenge', 'the first 7 GHz processor', 'a second opinion']],
    ['leading sentence', (s) => brokenLeading(s, profile),
      ['I build AI systems end to end and manage the work.', 'I build AI systems end to end and lead the work around them: MasterForge and more.'],
      [`Text before. ${profile.leading} Text after.`, profile.leading, 'I build AI systems end to end and lead the work around them. 20 years in clinics.', 'I build it.']],
    ['withdrawn words', withdrawnWords,
      ['None of it is improvised: the work runs', 'And none of it is improvised.', 'NONE OF IT IS IMPROVISED'],
      ['None of it is stored', 'an improvised fix', 'The work runs inside a system']],
  ];
  for (const [what, guard, mustHit, mustMiss] of guards) {
    for (const s of mustHit) if (guard(s).length === 0) broken.push(`profile ${what} guard broken: it does not catch "${s}"`);
    for (const s of mustMiss) if (guard(s).length > 0) broken.push(`profile ${what} guard too wide: it catches "${s}"`);
  }

  const graph = (org, person) => `<script type="application/ld+json">${JSON.stringify({ '@graph': [{ '@type': 'Organization', ...org }, { '@type': 'Person', name: 'Petri Korhonen', ...person }] })}</script>`;
  const item = (iso, shown, body) => `<li class="tl-item"><time datetime="${iso}">${shown}</time><article><h3>${body}</h3></article></li>`;
  const front = `<head><title>T</title>${graph({ foundingDate: '2025', sameAs: ['https://x.example/'] }, { sameAs: ['https://github.com/x', 'https://www.linkedin.com/in/x/'], jobTitle: 'Full-stack AI Developer', description: profile.leading, award: ['GridGuard, second place at the CASSINI Hackathon'] })}<style>.est{}</style></head>
<body><div class="kicker" data-reveal>Sunrise Software · Est. 2025</div><div><b>Full-stack AI Developer</b>Petri Korhonen</div><ol>${item('2026-11-29', '29 Nov 2026', 'GridGuard, second place at the CASSINI Hackathon in Finland')}${item('2026-10-18', '18 Oct 2026', 'As Prescribed, for the AMD Developer Hackathon')}</ol>
<div class="foot"><span>Sunrise Software Oy</span><span>Est. 2025</span></div></body>`;
  const sub = '<body><h1>A page</h1><div class="foot"><span>Sunrise Software Oy</span><span>Est. 2025</span></div></body>';
  const readme = `![Petri Korhonen, Full-stack AI Developer: I build AI systems end to end and lead the work around them.](banner.svg)\n\n# Petri Korhonen\n\nFull-stack AI Developer in Tampere. ${profile.leading} The company I founded in 2025.\n\n## Recent\n\n- 29 Nov 2026: second place at the 12th CASSINI Hackathon with GridGuard.\n- 18 Oct 2026: As Prescribed, for the AMD Developer Hackathon.\n\n## Contact\n\n- mail\n`;
  const page = (kind) => (html) => checkProfilePage('page', html, profile, kind);
  const md = (s) => checkProfileReadme('README', s, profile);
  // [what, check, a good text, what to replace, with what, the words the one failure must carry]
  const cases = [
    ['a front page that matches', page('front'), front, null],
    ['a sub-page that matches', page('sub'), sub, null],
    ['a page without a footer, checked for drift only', page('bare'), '<body><h1>Not here</h1></body>', null],
    ['a README that matches', md, readme, null],
    ['a README with Windows line ends', md, readme.replace(/\n/g, '\r\n'), null],
    ['a year in a style or a comment is not copy', page('sub'), sub.replace('<h1>', '<!-- Est. 2024 --><style>/* Est. 2024 */</style><h1>'), null],
    ['the old year in the kicker', page('front'), front, 'Software · Est. 2025', 'Software · Est. 2024', 'the hero kicker says'],
    ['no year in the kicker', page('front'), front, 'Software · Est. 2025', 'Software', 'the hero kicker says'],
    ['no kicker', page('front'), front, 'class="kicker"', 'class="k"', 'the hero kicker was not found'],
    ['the old year in the footer', page('sub'), sub, 'Est. 2025', 'Est. 2024', 'the footer says'],
    ['no footer', page('sub'), sub, 'class="foot"', 'class="f"', 'the footer was not found'],
    ['the old year in the body', page('sub'), sub, 'A page', 'Founded in <b>2024</b>', 'a founding year other than 2025'],
    ['the old year on the 404 page', page('bare'), sub, 'A page', 'Est. 2024', 'a founding year other than 2025'],
    ['the old foundingDate', page('front'), front, '"foundingDate":"2025"', '"foundingDate":"2024"', "foundingDate is \"2024\""],
    ['no foundingDate', page('front'), front, '"foundingDate":"2025"', '"x":"2025"', 'Organization has no foundingDate'],
    ['the old jobTitle', page('front'), front, '"jobTitle":"Full-stack AI Developer"', '"jobTitle":"Founder"', 'jobTitle is "Founder"'],
    ['no jobTitle', page('front'), front, '"jobTitle"', '"x"', 'no Person named Petri Korhonen with a jobTitle'],
    ['an address missing from the person', page('front'), front, ',"https://www.linkedin.com/in/x/"]', ']', 'https://www.linkedin.com/in/x/ in its sameAs'],
    ['the address on the company and not on the person', page('front'), front.replace(',"https://www.linkedin.com/in/x/"]', ']'), 'https://x.example/', 'https://www.linkedin.com/in/x/', 'https://www.linkedin.com/in/x/ in its sameAs'],
    ['Founder as the label', page('front'), front, '<b>Full-stack AI Developer</b>', '<b>Founder</b>', 'a title other than'],
    ['another title in an attribute', page('sub'), sub, '<h1>', '<img alt="Petri Korhonen, AI Developer"><h1>', 'a title other than'],
    ['withdrawn words in the structured data', page('front'), front, profile.leading, 'None of it is improvised.', 'a withdrawn sentence'],
    ['withdrawn words in a comment', page('sub'), sub, '<h1>', '<!-- None of it is improvised --><h1>', 'a withdrawn sentence'],
    ['withdrawn words split by a tag on a sub-page', page('sub'), sub, 'A page', 'None of it <b>is improvised</b>', 'a withdrawn sentence'],
    ['an award for an event without a placing', page('front'), front, '"GridGuard, second place at the CASSINI Hackathon"', '"As Prescribed, AMD Developer Hackathon"', "award \"As Prescribed"],
    ['a wrong placing on a sub-page', page('sub'), sub, 'A page', 'First place at the CASSINI Hackathon', 'a placing the event'],
    ['an event without a fact', page('front'), front, '</ol>', `${item('2026-12-01', '1 Dec 2026', 'Another')}</ol>`, 'has no fact'],
    ['an event missing', page('front'), front, item('2026-10-18', '18 Oct 2026', 'As Prescribed, for the AMD Developer Hackathon'), '', 'is missing'],
    ['an event shown with another date', page('front'), front, '>29 Nov 2026<', '>28 Nov 2026<', 'is shown as'],
    ['an event without its placing', page('front'), front, '<h3>GridGuard, second place at', '<h3>GridGuard, at', 'does not say "second place"'],
    ['the timeline not read at all', page('front'), front.replaceAll('class="tl-item"', 'class="x"'), '', '', 'no dated events were found'],
    ['another title opening the README', md, readme, 'Full-stack AI Developer in Tampere.', 'Builder in Tampere.', 'the opening does not start with'],
    ['the old year in the README', md, readme, 'founded in 2025', 'founded in 2024', 'a founding year other than 2025', 'does not say the company was founded in 2025'],
    ['no leading sentence in the README', md, readme, profile.leading, 'I lead.', 'the leading sentence is missing'],
    ['withdrawn words in the README, broken over two lines', md, readme, '## Contact', 'None of it\nis improvised.\n\n## Contact', 'a withdrawn sentence'],
    ['a README event without its placing', md, readme, 'second place at', 'at', 'does not say "second place"'],
    ['a README without the Recent section', md, readme, '## Recent', '## News', 'no dated events were found'],
  ];
  for (const [what, check, good, from, to, ...want] of cases) {
    if (from === null) {
      const got = check(good);
      if (got.length) broken.push(`profile check too strict: ${what} (${got.join('; ')})`);
      continue;
    }
    const bad = good.replace(from, () => to);
    if (from && bad === good) { broken.push(`profile self-test broken: "${what}" changes nothing`); continue; }
    const got = check(bad);
    if (got.length !== want.length || !want.every((w) => got.some((g) => g.includes(w)))) {
      broken.push(`profile check broken: ${what}: expected ${want.length} failure(s) with ${want.map((w) => `"${w}"`).join(' and ')}, got ${got.length}: ${got.join('; ') || 'none'}`);
    }
  }

  if (validateProfile(profile).length) broken.push(`profile validation broken: it rejects a good block (${validateProfile(profile).join('; ')})`);
  if (validateProfile(undefined).length !== 1) broken.push('profile validation broken: it accepts facts without a profile block');
  const bad = { ...profile, founded: '2025', leading: '', sameAs: ['github.com/x'], events: [{ date: '29 Nov 2026', name: 'X', subject: 'Y', result: 'won' }] };
  if (validateProfile(bad).length !== 5) broken.push(`profile validation broken: expected 5 errors, got ${validateProfile(bad).length} (${validateProfile(bad).join('; ')})`);
  return broken;
}

// Run on its own: node scripts/profile.mjs --self-test
if (process.argv[1] && process.argv[1].endsWith('profile.mjs') && process.argv.includes('--self-test')) {
  const b = profileSelfTest();
  if (b.length) { console.error(b.map((x) => `  - ${x}`).join('\n')); process.exit(1); }
  console.log('profile self-test ok: every string and page that must be caught is caught, and none that must not');
}
