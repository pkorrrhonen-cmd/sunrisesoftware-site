// Flow 5 mockup builder (6.12.2026).
// Takes the live front page as it is in the repository and swaps sections §02 to §04 for the
// mockup's own (sections.html), adding its styles and script after the page's own. The result is
// docs/mockups/flow-5.html: the whole page with the proposed sections in place, so the change is
// looked at in its real surroundings. The live page (index.html) is only read, never written.
//
//   node docs/mockups/flow-5/build.mjs
//
// Serve the repository root and open /docs/mockups/flow-5.html (the page's fonts and media are
// root-absolute). ?v=stage|plates and ?m=full|calm pick a variant; ?static=1 stills the page.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..');
const read = name => readFileSync(join(here, name), 'utf8');

// The mockup stands on the front page as it was before V7 was built into it (main 8dbf29e, 6.12.2026):
// since the stage went into index.html the §02 markers this script cuts at are no longer in the page.
const V6_PAGE = '8dbf29e:index.html';
let page = execFileSync('git', ['show', V6_PAGE], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const FROM = '<!-- ============ §02 living plates ============ -->';
const TO = '<!-- ============ Cryo chamber ============ -->';
const a = page.indexOf(FROM), b = page.indexOf(TO);
if (a < 0 || b < 0 || b < a) throw new Error('flow-5: the section markers were not found in index.html');

const must = (ok, what) => { if (!ok) throw new Error(`flow-5: ${what}`); };
const swap = (text, pattern, replacement, what) => { must(pattern.test(text), `${what} not found`); return text.replace(pattern, replacement); };

const PANEL = `
<div class="mock" id="mock" role="group" aria-label="Mockup controls">
  <span><b>Flow 5</b> · mockup, not the live page</span>
  <span class="seg" aria-label="Section 02"><button data-v="stage">§02 stage</button><button data-v="plates">§02 plates</button></span>
  <span class="seg" aria-label="Motion"><button data-m="full">Motion full</button><button data-m="calm">Calm</button></span>
</div>
`;

page = page.slice(0, a) + read('sections.html') + page.slice(b);
page = swap(page, /<\/style>\s*<\/head>/, () => `${read('style.css')}</style>\n</head>`, 'the end of the page styles');
page = swap(page, /<\/script>\s*<\/body>/, () => `</script>\n<script>\n${read('script.js')}</script>\n${PANEL}</body>`, 'the end of the page script');
page = swap(page, /<title>[^<]*<\/title>/, '<title>Flow 5 mockup · not the live page</title>', 'the title');
page = swap(page, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">', 'the robots meta');
// the page's relative asset addresses, made root-absolute so the mockup works two folders down
page = page.replace(/(["'(]|,\s)(images|media)\//g, '$1/$2/');

writeFileSync(join(root, 'docs', 'mockups', 'flow-5.html'), page);
console.log(`flow-5.html written: ${page.length} bytes, ${page.split('\n').length} lines`);
