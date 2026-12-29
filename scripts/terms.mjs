// The shared glossary's phrase guard (adr.sws.029): expressions the public texts do not use, each
// with the glossary's own term. check-site.mjs runs it over every page, the captions, docs/facts.json and,
// with --readme and --cards, the profile README and the English card sites. A finding fails the check.
//
// The glossary is Atlas's: the artifact GUIDE-ATLAS-ALAN-TERMIT. This file holds only the expressions a
// machine can tell apart, never the table or its definitions. A bare word is not forbidden, because "value",
// "room", "thread" and "panel" have other, right meanings on these pages (a coin's value, the next room, a
// chat thread, a panel in a window). So the guard sees phrases; whether a term is defined at its first use,
// and whether a word is used in the right meaning, stays a reader's work.
//
// Alone:  node scripts/terms.mjs --self-test
//         node scripts/terms.mjs <file> [<file> ...]     lists what it finds in any text, a draft too, and exits
//                                                        with 1 when it finds something

import { readFileSync } from 'node:fs';

// The version the expressions below were read from. The newest one is read from Atlas by the slug.
export const GLOSSARY = { slug: 'GUIDE-ATLAS-ALAN-TERMIT', version: 4, read: '2026-12-29' };

// true: a finding fails check-site and CI (adr.sws.029, accepted 29.12.2026). With false they would only be
// printed; check-site tries the step on every run and fails when a finding does not (section 9b there).
export const TERMS_FAIL = true;

// The step between a finding and the exit code, one place for check-site and its own test of it.
export const failTerms = (finds, fail) => { if (TERMS_FAIL) finds.forEach((f) => fail(f)); };

// Between two words: any space, line break or hyphen. Between a word and its s: any apostrophe.
const phrase = (source) => new RegExp(String.raw`\b(?:${source.replaceAll(' ', String.raw`[\s-]+`).replaceAll("'", "(?:'|\u2019|&rsquo;|&#39;)")})\b`, 'gi');

const EVERYWHERE = [
  ['judging panel, Delphi panel', phrase('(?:judging|Delphi) panels?'), 'decision room'],
  ['a panel as the name of a room', phrase('panels? (?:(?:dis)?agree[sd]?|decide[sd]?|vote[sd]?|(?:is|are) called)|ask(?:s|ed)? (?:my|our|the) panel'), 'decision room'],
  ['a room of models', phrase('rooms? of (?:AI |language |two |three )?models'), 'decision room, defined at its first use'],
  ['judging model', phrase('judging models?'), 'judge model'],
  ["a room's value", phrase("rooms?'s? value|(?:low|high) value is the room|value (?:was|is|of) (?:only |just )?[01]\\.\\d+"), 'score'],
  ['team room', phrase('team rooms?'), 'team workspace'],
  ['seat program', phrase('seat programs?'), 'local runner'],
  ['outcome batch', phrase('outcome batch(?:es)?'), 'weekly outcome review'],
  ['management room', phrase('management rooms?'), 'weekly management review'],
  ['a coding session as a chain or a thread', phrase('(?:Claude Code|coding) (?:chain|thread)s?'), 'session'],
  ['artifact channel', phrase('artifacts? channels?'), 'artifact store'],
];
// "seat" is an ordinary word, so it is forbidden only on a surface about the rooms: one whose name or text says so.
const ON_ROOMS = [['seat', phrase('seats?(?! programs?)'), 'participant model']];
const aboutRooms = (name, s) => /\brooms\b/.test(name) || phrase('decision rooms?').test(s);

// Named exceptions (adr.sws.029): a file, why, and exactly the expressions it may keep, in their order. One more
// of them is still a finding, and so is an exception the file no longer needs.
export const EXCEPTIONS = [
  {
    file: 'media/rooms-en.vtt',
    why: 'published with its video on sf3d.fi on 24 Oct 2026, before the glossary; captions follow the voice (round BO.28)',
    said: ['seats', 'judging model', 'seat', 'judging model'],
  },
];

// ---------- Reading ----------

// Blanks keep the length and the line breaks, so a finding's place is its place in the file.
const blank = (s) => s.replace(/[^\n]/g, ' ');

// A page is read twice, and no character in both: as a reader reads it (a phrase split by a tag is still a
// phrase), and its tags and scripts (alt texts, labels, descriptions, the structured data). Comments and
// styles are read by nobody.
function readings(name, raw) {
  if (!/\.html$/.test(name)) return [raw];
  const s = raw.replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>/g, blank).replace(/&nbsp;|&#160;/g, blank);
  const markup = /<script[\s\S]*?<\/script>|<[^>]+>/g;
  let code = '';
  let at = 0;
  for (const m of s.matchAll(markup)) { code += blank(s.slice(at, m.index)) + m[0]; at = m.index + m[0].length; }
  return [s.replace(markup, blank), code + blank(s.slice(at))];
}

// Every finding of one text: { line, said, term }, in the order of the text; a needless exception has no line.
export function checkTerms(name, raw) {
  const found = [];
  const rules = [...EVERYWHERE, ...(aboutRooms(name, raw) ? ON_ROOMS : [])];
  for (const s of readings(name, raw)) {
    for (const [, re, term] of rules) {
      for (const m of s.matchAll(re)) found.push({ at: m.index, line: s.slice(0, m.index).split('\n').length, said: m[0].replace(/\s+/g, ' '), term });
    }
  }
  const kept = EXCEPTIONS.filter((e) => name === e.file || name.endsWith(`/${e.file}`)).flatMap((e) => e.said);
  const left = found.sort((a, b) => a.at - b.at).filter((f) => {
    const i = kept.indexOf(f.said);
    if (i >= 0) kept.splice(i, 1);
    return i < 0;
  });
  return [...left.map(({ line, said, term }) => ({ line, said, term })), ...kept.map((said) => ({ line: null, said, term: null }))];
}
export const sayTerm = (name, f) => (f.line === null)
  ? `terms: ${name}: the exception for "${f.said}" is no longer needed (EXCEPTIONS in scripts/terms.mjs)`
  : `terms: ${name}:${f.line}: "${f.said}": the glossary's term is "${f.term}"`;

// ---------- The self-test ----------

// Each rule has strings it must catch, and all rules together have strings none may catch. A rule without a
// string of its own fails the test, so a new rule cannot come in untested.
export function termsSelfTest() {
  const broken = [];
  const mustHit = {
    'judging panel, Delphi panel': ['I ask my judging panel.', 'a Delphi panel of models', 'JUDGING PANELS', 'my judging\n  panel'],
    'a panel as the name of a room': ['If the panel disagrees with me', 'the panel agreed', 'a panel is called a room', 'I asked the panel'],
    'a room of models': ['a room of models from two vendors', 'a room of language models'],
    'judging model': ['two judging models score them', 'a fast judging model', 'the judging-model score'],
    "a room's value": ['Its value was only 0.15', "the room's value", 'the room\u2019s value', 'the room&rsquo;s value', 'a low value is the room saying it is unsure', 'at a value of 0.15'],
    'team room': ['worked in one team room in Atlas'],
    'seat program': ['the seat program starts the models'],
    'outcome batch': ['the weekly outcome batch', 'two outcome batches'],
    'management room': ['the management room meets weekly'],
    'a coding session as a chain or a thread': ['a Claude Code thread', 'two coding chains'],
    'artifact channel': ['the artifact channel'],
    seat: ['So the two seats come from two families', 'The weaker seat gives it', 'at the Seat that'],
  };
  const mustMiss = [
    'I ask a panel of AI models for a second opinion.', 'Language models in a panel tend to agree with each other', 'a panel of every running coding session',
    'a Surgical De-tone panel for stubborn artifacts', 'the panel under the row', 'two judge models score the arguments', 'The judging criteria were',
    'Elisa\'s reviewers judged usability first', 'coins with a euro value or plain euros', 'things that keep their value: real money', 'each with its coin value',
    'Its score was only 0.15', 'a GPU box in the next room', 'the control room', 'how the decision rooms work', 'a decision room of its own', 'a team workspace', 'our team of four',
    'the chat thread the engineers already use', 'the mastering chain', 'Claude Code sessions in git worktrees', 'every outcome is recorded', 'a code channel', 'each seals its first vote',
    'one participant model cannot carry an option',
  ];
  const all = [...EVERYWHERE, ...ON_ROOMS];
  const hits = (re, s) => [...s.matchAll(re)].length > 0;
  for (const [what, re] of all) {
    if (!mustHit[what]) { broken.push(`terms self-test broken: no string for the rule "${what}"`); continue; }
    for (const s of mustHit[what]) if (!hits(re, s)) broken.push(`terms guard broken: "${what}" does not catch "${s}"`);
    for (const s of mustMiss) if (hits(re, s)) broken.push(`terms guard too wide: "${what}" catches "${s}"`);
  }
  for (const what of Object.keys(mustHit)) if (!all.some(([w]) => w === what)) broken.push(`terms self-test broken: the rule "${what}" is gone`);

  // Whole texts: [what, name, text, the findings expected, as "line said"].
  const keptText = 'it seats two\na judging model\nthe weaker seat\na fast judging model';
  const cases = [
    ['a phrase split by a tag and a line', 'a/index.html', '<p>\nmy <b>judging</b>\npanel</p>', ['2 judging panel']],
    ['an attribute and the structured data', 'a/index.html', '<img alt="a judging model">\n<script type="application/ld+json">{"d":"two judging models"}</script>', ['1 judging model', '2 judging models']],
    ['a comment and a style are not text', 'a/index.html', '<!-- judging panel --><style>/* team room */</style><p>text</p>', []],
    ['one place is reported once', 'a/index.html', '<p title="x">a team room</p>', ['1 team room']],
    ['a seat where the text is about the rooms', 'a/index.html', '<h1>Decision rooms</h1>\n<p>two seats</p>', ['2 seats']],
    ['a seat where the name says it', 'media/rooms-xx.vtt', 'The weaker seat', ['1 seat']],
    ['the excepted captions as published', 'media/rooms-en.vtt', keptText, []],
    ['the excepted captions by a full path', 'C:/site/media/rooms-en.vtt', keptText, []],
    ['one seat more than was published', 'media/rooms-en.vtt', `${keptText}\na seat`, ['5 seat']],
    ['another expression in the excepted captions', 'media/rooms-en.vtt', `${keptText}\nthe judging panel`, ['5 judging panel']],
    ['an exception no longer needed', 'media/rooms-en.vtt', keptText.replace('a judging model', 'a judge model'), ['null judging model']],
    ['the same words in another file', 'media/rooms-xx.vtt', keptText, ['1 seats', '2 judging model', '3 seat', '4 judging model']],
    ['a seat anywhere else', 'a/index.html', '<p>a car with two seats</p>', []],
    ['a plain text', 'README.md', 'one\r\ntwo in one team\r\nroom', ['2 team room']],
  ];
  for (const [what, name, s, want] of cases) {
    const got = checkTerms(name, s).map((f) => `${f.line} ${f.said}`);
    if (got.join('|') !== want.join('|')) broken.push(`terms check broken: ${what}: expected [${want.join(', ')}], got [${got.join(', ')}]`);
  }
  return broken;
}

if (process.argv[1] && process.argv[1].endsWith('terms.mjs')) {
  const broken = termsSelfTest();
  if (broken.length) { console.error(broken.map((x) => `  - ${x}`).join('\n')); process.exit(1); }
  const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  if (files.length === 0) console.log(`terms self-test ok (${EVERYWHERE.length + ON_ROOMS.length} rules, ${GLOSSARY.slug} v${GLOSSARY.version})`);
  for (const file of files) {
    const found = checkTerms(file.replaceAll('\\', '/'), readFileSync(file, 'utf8'));
    for (const f of found) console.log(sayTerm(file, f));
    failTerms(found, () => { process.exitCode = 1; });
    console.log(`${file}: ${found.length} finding(s)`);
  }
}
