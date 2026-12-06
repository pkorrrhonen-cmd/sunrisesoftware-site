/* Flow 5 (mockup, 6.12.2026): the stage, the carousel, the timeline and the sun rail.
   Runs after the live page's own script and touches only the mockup's own elements. */
(() => {
  const html = document.documentElement;
  const STATIC = /static/.test(location.search);
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOVE = !STATIC && !REDUCED;
  const FINE = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const pref = k => { try { return localStorage.getItem('flow5.' + k); } catch (e) { return null; } };
  const keep = (k, v) => { try { localStorage.setItem('flow5.' + k, v); } catch (e) {} };
  const q = new URLSearchParams(location.search);
  let variant = q.get('v') || pref('v') || 'stage';          /* stage | plates */
  let motion = q.get('m') || pref('m') || 'full';            /* full | calm */
  html.classList.toggle('calm', motion === 'calm');

  /* ---------- the glass catches the pointer ---------- */
  if (MOVE && FINE) {
    let lit = null;
    addEventListener('pointermove', e => {
      const g = e.target.closest ? e.target.closest('.glass') : null;
      if (lit && lit !== g) lit.classList.remove('lit');
      lit = g; if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      g.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      g.classList.add('lit');
    }, { passive: true });
  }

  /* ---------- §02: the stage ---------- */
  const story = document.getElementById('story');
  const acts = Array.from(story.querySelectorAll('.act'));
  const N = acts.length;
  const trks = Array.from(story.querySelectorAll('.trk'));
  const stageNo = document.getElementById('stageNo');
  const gA = document.getElementById('stageGroupA'), gB = document.getElementById('stageGroupB');
  acts.forEach(a => { a._m = a.querySelector('.act-media'); a._t = a.querySelector('.act-text'); a._s = a.querySelector('.act-screen'); a._v = a.querySelector('video'); });
  let staged = false, seg = 1, tail = 1, active = -1;

  /* posters arrive when the stage comes near (as on the live page, round AW.1) */
  const setPosters = () => acts.forEach(a => { if (a._v && a._v.dataset.poster && !a._v.poster) a._v.poster = a._v.dataset.poster; });
  if (STATIC || !('IntersectionObserver' in window)) setPosters();
  else { const pio = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setPosters(); pio.disconnect(); } }, { rootMargin: '800px 0px' }); pio.observe(story); }

  function play(i) {
    acts.forEach((a, k) => {
      if (!a._v) return;
      if (k === i && MOVE) a._v.play().then(() => a._s.classList.add('playing')).catch(() => {});
      else { a._v.pause(); a._s.classList.remove('playing'); if (!a._v.muted) { a._v.muted = true; a._s.classList.remove('sound'); } }
    });
  }
  acts.forEach(a => a._s.addEventListener('click', e => {
    if (e.target.closest('.pill')) return;
    const v = a._v;
    if (v.muted) { v.muted = false; v.currentTime = 0; v.play(); a._s.classList.add('playing', 'sound'); }
    else { v.muted = true; a._s.classList.remove('sound'); }
  }));

  function layoutStage() {
    const want = MOVE && variant === 'stage' && innerWidth >= 1000 && innerHeight >= 680;
    if (want !== staged) {
      staged = want; story.classList.toggle('staged', want); active = -1;
      if (!want) { story.style.height = ''; acts.forEach(a => { a._m.style.cssText = ''; a._t.style.cssText = ''; a.style.zIndex = ''; a.classList.remove('is-on'); }); }
    }
    if (staged) { seg = innerHeight * 0.9; tail = innerHeight * 0.5; story.style.height = `${Math.round(innerHeight + (N - 1) * seg + tail)}px`; }
  }

  function stageUpdate() {
    const k = motion === 'calm' ? 0.35 : 1;
    if (staged) {
      const r = story.getBoundingClientRect();
      const scrolled = clamp(-r.top, 0, r.height - innerHeight);
      const raw = scrolled / seg;
      const i0 = Math.min(N - 1, Math.floor(raw)), f = clamp(raw - i0, 0, 1);
      const pos = Math.min(N - 1, i0 + smooth(0.56, 1, f));                   /* rest on a product, then hand over */
      acts.forEach((a, i) => {
        const d = i - pos;
        if (d >= 0) {                                                        /* this one, or waiting behind it */
          const dd = Math.min(d, 3);
          a._m.style.transformOrigin = '50% 0%';
          a._m.style.transform = `translate3d(0,${(-dd * 34).toFixed(1)}px,0) scale(${(1 - dd * 0.06).toFixed(4)})`;
          a._m.style.opacity = clamp(1 - dd * 0.3, 0, 1).toFixed(3);
          a._t.style.opacity = clamp(1 - d * 2.3, 0, 1).toFixed(3);
          a._t.style.transform = `translate3d(0,${(d * 44).toFixed(1)}px,0)`;
        } else {                                                             /* leaving: lifted off the pile */
          const o = Math.min(1, -d);
          a._m.style.transformOrigin = '50% 62%';
          a._m.style.transform = `translate3d(${(-o * 44 * k).toFixed(2)}%,${(-o * 7 * k).toFixed(2)}%,0) rotate(${(-o * 7 * k).toFixed(2)}deg) scale(${(1 + o * 0.03).toFixed(4)})`;
          a._m.style.opacity = clamp(1 - o * 1.25, 0, 1).toFixed(3);
          a._t.style.opacity = clamp(1 - o * 2.6, 0, 1).toFixed(3);
          a._t.style.transform = `translate3d(0,${(-o * 44).toFixed(1)}px,0)`;
        }
        a.style.zIndex = d < 0 ? N + 2 : N - i;
        a.classList.toggle('is-on', Math.abs(d) < 0.5);
      });
      story.style.setProperty('--tool', smooth(0.9, 2, pos).toFixed(3));
      trks.forEach((t, i) => {
        const fill = i < N - 1 ? clamp(raw - i, 0, 1) : clamp((scrolled - (N - 1) * seg) / tail, 0, 1);
        t.style.setProperty('--f', fill.toFixed(3));
      });
      const now = Math.round(pos);
      if (now !== active) {
        active = now;
        stageNo.textContent = String(now + 1).padStart(2, '0');
        trks.forEach((t, i) => t.classList.toggle('on', i === now));
        const tool = acts[now].dataset.group === '1';
        gA.className = tool ? 'out' : ''; gB.className = tool ? '' : 'wait';
        const near = r.top < innerHeight && r.bottom > 0;
        play(near ? now : -1);
      }
      const inView = r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4;
      if (!inView && active !== -2) { play(-1); active = -2; }
    } else {
      /* plates: each one tilts up into place as it is scrolled to, then floats a little */
      const vh = innerHeight; let best = -1, bestD = 1e9;
      acts.forEach((a, i) => {
        const r = a.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const mid = r.top + r.height / 2, d = Math.abs(mid - vh / 2);
        if (d < bestD && r.top < vh * 0.8 && r.bottom > vh * 0.2) { bestD = d; best = i; }
        if (!MOVE) return;
        const e = smooth(0, 1, (vh * 0.96 - r.top) / (vh * 0.55));
        const c = (mid - vh / 2) / vh;
        a._m.style.transform = `perspective(1400px) rotateX(${((1 - e) * 11 * k).toFixed(2)}deg) translate3d(0,${((1 - e) * 54 * k + c * -16 * k).toFixed(1)}px,0) scale(${(0.94 + 0.06 * e).toFixed(4)})`;
        a._m.style.opacity = (0.2 + 0.8 * e).toFixed(3);
        a._t.style.opacity = smooth(0.25, 1, e).toFixed(3);
        a._t.style.transform = `translate3d(0,${((1 - e) * 30).toFixed(1)}px,0)`;
      });
      if (best !== active) { active = best; play(best); }
    }
  }
  trks.forEach(t => t.addEventListener('click', () => {
    const i = +t.dataset.go; const top = story.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + i * seg + 4, behavior: MOVE ? 'smooth' : 'auto' });
  }));

  /* ---------- §03: the carousel ---------- */
  const track = document.getElementById('carTrack');
  const cards = Array.from(track.querySelectorAll('.gcard'));
  const names = document.getElementById('carNames'), detail = document.getElementById('carDetail');
  const prev = document.getElementById('carPrev'), next = document.getElementById('carNext');
  let cur = -1, swapT = null;
  cards.forEach((c, i) => {
    const b = document.createElement('button'); b.className = 'car-name'; b.textContent = c.dataset.name; b.setAttribute('aria-label', `Show ${c.dataset.name}`);
    b.addEventListener('click', () => go(i)); names.appendChild(b);
  });
  const nameBtns = Array.from(names.children);
  function centreOf(c) { return c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2; }
  function go(i, instant) {
    i = clamp(i, 0, cards.length - 1);
    track.classList.add('dragging');                                        /* no snapping while the track travels */
    track.scrollTo({ left: centreOf(cards[i]), behavior: (MOVE && !instant) ? 'smooth' : 'auto' });
    clearTimeout(go._t); go._t = setTimeout(() => track.classList.remove('dragging'), instant ? 0 : 620);
  }
  function showDetail(i) {
    const c = cards[i];
    const fill = () => {
      detail.innerHTML = `<div><h4>${c.dataset.name}<small>${c.dataset.status}</small></h4>${c.querySelector('.gcard-more p').outerHTML}</div><div>${Array.from(c.querySelectorAll('.gcard-more > :not(p)')).map(n => n.outerHTML).join('')}</div>`;
      detail.classList.remove('swap');
    };
    clearTimeout(swapT);
    if (!MOVE || cur === -1) return fill();
    detail.classList.add('swap'); swapT = setTimeout(fill, 200);
  }
  function carUpdate() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => {
      const o = (centreOf(c) - track.scrollLeft) / (c.offsetWidth + gap);
      const a = Math.abs(o); if (a < bd) { bd = a; best = i; }
      if (MOVE) { c.style.setProperty('--o', clamp(o, -2.4, 2.4).toFixed(3)); c.style.setProperty('--a', Math.min(a, 2.4).toFixed(3)); }
    });
    if (best !== cur) {
      showDetail(best); cur = best;
      cards.forEach((c, i) => c.classList.toggle('is-active', i === best));
      nameBtns.forEach((b, i) => b.classList.toggle('on', i === best));
      prev.disabled = best === 0; next.disabled = best === cards.length - 1;
    }
  }
  let carTick = false;
  track.addEventListener('scroll', () => { if (!carTick) { carTick = true; requestAnimationFrame(() => { carTick = false; carUpdate(); }); } }, { passive: true });
  prev.addEventListener('click', () => go(cur - 1)); next.addEventListener('click', () => go(cur + 1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
  /* drag with the mouse; a card that is not in the middle comes to the middle on a click, the middle one opens its picture */
  let down = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); if (moved > 4) { track.classList.add('dragging'); track.scrollLeft = sl - dx; } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved > 4) go(cur); });
  track.addEventListener('click', e => {
    const c = e.target.closest('.gcard'); if (!c) return;
    const i = cards.indexOf(c);
    if (moved > 4) { e.preventDefault(); e.stopPropagation(); return; }
    if (i !== cur) { e.preventDefault(); e.stopPropagation(); go(i); }
  }, true);

  /* ---------- §04: the timeline ---------- */
  const tl = document.getElementById('tl');
  const items = Array.from(tl.querySelectorAll('.tl-item'));
  function tlUpdate() {
    const r = tl.getBoundingClientRect(), vh = innerHeight;
    if (r.bottom < -100 || r.top > vh + 100) return;
    const len = r.height - 44;
    const y = clamp(vh * 0.52 - (r.top + 10), 0, len);
    tl.style.setProperty('--tl', (MOVE ? y / len : 1).toFixed(4));
    tl.style.setProperty('--tly', `${(MOVE ? y : len).toFixed(1)}px`);
    items.forEach(it => {
      const ir = it.getBoundingClientRect();
      it.classList.toggle('lit', !MOVE || ir.top + 33 - (r.top + 10) <= y + 2);
      const card = it.querySelector('.tl-card');
      if (MOVE) card.style.setProperty('--e', smooth(0, 1, (vh * 0.97 - ir.top) / (vh * 0.42)).toFixed(3));
    });
  }

  /* ---------- ghost numerals ---------- */
  const ghosts = Array.from(document.querySelectorAll('.ghost'));
  function ghostUpdate() {
    if (!MOVE) return;
    const k = motion === 'calm' ? 0.3 : 1;
    ghosts.forEach(g => {
      const r = g.parentElement.getBoundingClientRect();
      if (r.bottom < -300 || r.top > innerHeight + 300) return;
      g.style.setProperty('--gy', `${((r.top - innerHeight * 0.4) * -0.16 * k).toFixed(1)}px`);
    });
  }

  /* ---------- the sun rail ---------- */
  const chapters = [['#connection', '01 The connection'], ['#work', '02 Products'], ['#cabinet', '03 Also in production'], ['#recent', '04 Recent'], ['.cryo-head', 'Before the software'], ['#approach', '05 Approach'], ['#contact', '06 Correspondence']];
  const rail = document.createElement('div'); rail.className = 'rail'; rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = '<i class="sun"></i>';
  const ticks = chapters.map(([sel, label]) => {
    const el = document.querySelector(sel); if (!el) return null;
    const a = document.createElement('a'); a.href = sel.startsWith('#') ? sel : '#'; a.tabIndex = -1; a.innerHTML = `<span>${label}</span>`;
    a.addEventListener('click', e => { e.preventDefault(); el.scrollIntoView({ behavior: MOVE ? 'smooth' : 'auto', block: 'start' }); });
    rail.appendChild(a); return { el, a };
  }).filter(Boolean);
  document.body.appendChild(rail);
  function railLayout() {
    const max = html.scrollHeight - innerHeight;
    ticks.forEach(t => { t.p = max > 0 ? clamp((t.el.getBoundingClientRect().top + scrollY - innerHeight * 0.3) / max, 0, 1) : 0; t.a.style.top = `${(t.p * 100).toFixed(2)}%`; });
  }
  function railUpdate() {
    const max = html.scrollHeight - innerHeight, p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    let c = -1; ticks.forEach((t, i) => { if (p >= t.p - 0.002) c = i; });
    ticks.forEach((t, i) => t.a.classList.toggle('cur', i === c));
    rail.classList.toggle('on-sea', p > 0.88);
  }

  /* ---------- one loop for the page's own scrolling ---------- */
  let ticking = false;
  function update() { ticking = false; stageUpdate(); tlUpdate(); ghostUpdate(); railUpdate(); }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function relayout() { layoutStage(); railLayout(); carUpdate(); update(); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', relayout);
  addEventListener('load', relayout);
  relayout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  /* ---------- the mockup's panel: two choices to look at side by side ---------- */
  const panel = document.getElementById('mock');
  if (panel) {
    const sync = () => panel.querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v && b.dataset.v === variant) || (b.dataset.m && b.dataset.m === motion)));
    panel.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.v) { variant = b.dataset.v; keep('v', variant); }
      if (b.dataset.m) { motion = b.dataset.m; keep('m', motion); html.classList.toggle('calm', motion === 'calm'); }
      sync(); relayout(); dispatchEvent(new Event('scroll'));
    });
    sync();
  }
})();
