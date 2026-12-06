"""The race, forced: hold the portrait's image back and read which element the browser itself reports as the largest paint.

  python docs/mockups/hero-lcp/lcp-forced.py <repeats> <label=url> [<label=url> ...]
  python docs/mockups/hero-lcp/lcp-forced.py 8 "live=https://sunrisesoftware.app/"

Round BA.1 (6.12.2026, docs/design/look-2026-12.md). Needs Playwright with Edge. Run it when nothing else is measuring on
the machine.

For each address the page is loaded three ways, <repeats> times each: as it comes, with the portrait's image 0.6 s late and
with it 1.5 s late. The last `largest-contentful-paint` entry the browser reports is counted by its element. A load whose
entry is later than 5 s is a stalled machine, not a result, and is counted apart.
"""
import sys
import time
from collections import Counter
from playwright.sync_api import sync_playwright

READ = """() => new Promise(done => {
  const seen = [];
  new PerformanceObserver(list => { for (const e of list.getEntries()) seen.push({ el: e.element ? e.element.tagName + (e.element.className ? '.' + String(e.element.className).split(' ')[0] : '') : '?', t: Math.round(e.startTime) }); })
    .observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => done(seen), 300);
})"""

def load(b, url, delay):
    c = b.new_context(viewport={"width": 412, "height": 823}, device_scale_factor=1)
    pg = c.new_page()
    if delay:
        def hold(route):
            time.sleep(delay)
            route.continue_()
        pg.route("**/petri-cutout*", hold)
    pg.goto(url, wait_until="load")
    pg.wait_for_timeout(3000)
    seen = pg.evaluate(READ)
    shown = pg.evaluate("() => getComputedStyle(document.getElementById('portrait')).opacity")
    c.close()
    return seen, shown

repeats = int(sys.argv[1])
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True)
    for arg in sys.argv[2:]:
        label, url = arg.split("=", 1)
        for delay in (0, 0.6, 1.5):
            count, times, hidden = Counter(), [], 0
            for _ in range(repeats):
                seen, shown = load(b, url, delay)
                last = seen[-1] if seen else {"el": "none", "t": -1}
                if last["t"] > 5000:
                    count["stalled"] += 1
                else:
                    count[last["el"]] += 1
                    times.append(last["t"])
                if float(shown) < 0.99:
                    hidden += 1
            span = f"{min(times)} to {max(times)} ms" if times else "-"
            print(f"{label}, image {'as it comes' if not delay else str(delay) + ' s late'}: {dict(count)} ({span}); portrait not fully shown at the end: {hidden}")
    b.close()
