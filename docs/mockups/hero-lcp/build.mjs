// Hero variants for the question of the largest paint (6.12.2026).
// In some Lighthouse runs the hero's largest paint is not the lede but an element the script fades in after
// the first paint: the portrait on Cloudflare, the h1 on a local server. Each variant below is the front page
// as it is on main with one small override, so the variants can be looked at and measured side by side.
//
//   node docs/mockups/hero-lcp/build.mjs
//
// Writes docs/mockups/hero-lcp-<variant>.html. Serve the repository root and open /docs/mockups/hero-lcp-a
// (and -b, -c, -e, -f). The live page (index.html) is not touched.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..');
// The variants stand on the front page as it was when the question was asked (main ff4f214, 6.12.2026),
// before variant E was built into it. The pages this writes are not committed (.gitignore).
const base = execFileSync('git', ['show', 'ff4f214:index.html'], { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });

const STILL = 'opacity:1;transform:none;transition:none';
const variants = {
  a: { name: 'as it is: the h1\'s words rise and the portrait fades in, both started by the script', css: '', js: '', markup: p => p },
  b: { name: 'the h1 and the portrait stand from the first paint',
       css: `.js .hero h1[data-reveal],.js .hero .portrait[data-reveal]{${STILL}}\n.js .hero h1.words .w>span{transform:none;transition:none}`, js: '', markup: p => p },
  c: { name: 'the portrait stands from the first paint; the h1\'s words rise as now',
       css: `.js .hero .portrait[data-reveal]{${STILL}}`, js: '', markup: p => p },
  f: { name: 'the h1 stands from the first paint; the portrait fades in as now',
       css: `.js .hero h1[data-reveal]{${STILL}}\n.js .hero h1.words .w>span{transform:none;transition:none}`, js: '', markup: p => p },
  e: { name: 'the portrait fades in only once its image has arrived and been drawn; the h1\'s words rise as now',
       css: `.js .portrait[data-reveal-img]{opacity:0;transform:translateY(20px);transition:opacity .9s var(--ease),transform .9s var(--ease)}\n.portrait[data-reveal-img].in{opacity:1;transform:none}\n.static .portrait[data-reveal-img],.reduced .portrait[data-reveal-img]{${STILL}}`,
       js: `(() => {
  /* the portrait's fade waits for its image: the image is drawn once while the figure is still clear, then the figure fades in */
  const f = document.getElementById('portrait'); if (!f) return;
  const img = f.querySelector('img'); const show = () => f.classList.add('in');
  if (/static/.test(location.search) || matchMedia('(prefers-reduced-motion: reduce)').matches) return show();
  const after = () => requestAnimationFrame(() => requestAnimationFrame(show));
  if (img.complete && img.naturalWidth) after();
  else { img.addEventListener('load', after, { once: true }); img.addEventListener('error', show, { once: true }); }
})();`,
       markup: p => {
         const a = '<figure class="portrait" data-reveal style="transition-delay:.15s" id="portrait">';
         if (!p.includes(a)) throw new Error('hero-lcp: the portrait figure was not found');
         return p.replace(a, '<figure class="portrait" data-reveal-img id="portrait">');
       } },
};

for (const [key, v] of Object.entries(variants)) {
  let page = v.markup(base);
  const must = (re, what) => { if (!re.test(page)) throw new Error(`hero-lcp ${key}: ${what} not found`); };
  must(/<\/style>\s*<\/head>/, 'the end of the styles');
  must(/<\/script>\s*<\/body>/, 'the end of the script');
  page = page.replace(/<\/style>\s*<\/head>/, () => `/* hero-lcp variant ${key}: ${v.name} */\n${v.css}\n</style>\n</head>`);
  if (v.js) page = page.replace(/<\/script>\s*<\/body>/, () => `</script>\n<script>\n${v.js}\n</script>\n</body>`);
  page = page.replace(/<title>[^<]*<\/title>/, `<title>Hero variant ${key.toUpperCase()} · not the live page</title>`);
  page = page.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">');
  page = page.replace(/(["'(]|,\s)(images|media)\//g, '$1/$2/');   // the page's relative addresses, root-absolute two folders down
  writeFileSync(join(root, 'docs', 'mockups', `hero-lcp-${key}.html`), page);
  console.log(`hero-lcp-${key}.html: ${v.name}`);
}
