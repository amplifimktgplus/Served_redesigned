/* Served. site script: chrome, motion, discovery, booking. No dependencies. Every URL comes from HTML attributes. */
(() => {
  'use strict';
  const d = document, W = window, root = d.documentElement;
  W.__srv = true;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const RM = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = W.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  const TZ = 'Asia/Manila';
  const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ });
  const nowHour = () => +new Date().toLocaleString('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false });
  const addDays = (iso, n) => { const t = new Date(iso + 'T12:00:00+08:00'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  const fmt = (iso, o) => new Date(iso + 'T12:00:00+08:00').toLocaleDateString('en-PH', { timeZone: TZ, ...o });
  const peso = (n) => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pesoI = (n) => '₱' + Number(n).toLocaleString('en-PH');
  const hh = (h) => { const x = h % 24; const s = x >= 12 ? 'PM' : 'AM'; const k = x % 12 || 12; return `${k}:00 ${s}`; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------------------------------------------------------------- toast
  const toastEl = $('[data-toast]'); let toastT;
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); }
  // shared with the accounts script that follows this one in the bundle (it adds W.__srv.acct)
  W.__srv = { $, $$, esc, toast, fmt, peso, pesoI, hh, ss, RM, todayISO, nowHour };

  // ---------------------------------------------------------------- installable app
  // The service worker (sw.js) plus the web app manifest make the site installable. The install prompt itself
  // comes from the browser: Chromium browsers fire beforeinstallprompt, which is held here and shown when
  // Install App is pressed. Safari and Firefox have no prompt to show, so the button explains their steps.
  if ('serviceWorker' in navigator && W.isSecureContext) {
    W.addEventListener('load', () => {
      const base = new URL(root.dataset.root || './', d.baseURI);
      navigator.serviceWorker.register(new URL('sw.js', base), { scope: base.pathname }).catch(() => { /* site still works without it */ });
    });
  }
  const installBtns = $$('[data-install]');
  if (installBtns.length) {
    const hint = $('[data-install-hint]');
    let held = null;
    const standalone = () => W.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const hideAll = () => { installBtns.forEach((b) => { b.hidden = true; }); if (hint) hint.textContent = ''; };
    if (standalone()) hideAll();
    W.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); held = e; if (hint) hint.textContent = ''; });
    W.addEventListener('appinstalled', () => { held = null; hideAll(); toast('Served. is installed. Open it from your home screen or apps.'); });
    const steps = () => {
      const ua = navigator.userAgent;
      if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'On iPhone or iPad, tap Share, then Add to Home Screen.';
      if (/Firefox\//.test(ua)) return /Android/.test(ua) ? 'Open the Firefox menu and tap Install.' : 'Firefox on a computer does not install web apps. Open this page in Chrome, Edge or Safari to install Served.';
      if (/Safari\//.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|SamsungBrowser/.test(ua)) return 'In Safari, open the File menu and choose Add to Dock.';
      if (/Android/.test(ua)) return 'Open your browser menu and tap Install app or Add to Home screen.';
      return 'Use the install icon at the right of the address bar, or open the browser menu and choose Install Served.';
    };
    installBtns.forEach((b) => b.addEventListener('click', async () => {
      if (held) {
        const e = held; held = null;
        try { await e.prompt(); const choice = await e.userChoice; if (choice && choice.outcome === 'accepted') hideAll(); } catch (err) { if (hint) hint.textContent = steps(); }
        return;
      }
      if (hint) hint.textContent = standalone() ? 'Served. is already installed on this device.' : steps();
    }));
  }

  // ---------------------------------------------------------------- splash (once per session). The logo serves in, then a
  // CTA that dodges the pointer (client, 27 Nov 2026, after React Bits' "Dodge Field"): "Are you ready to play?", then
  // "Are you sure?", then it gives in and glides home as "Get Served.", which opens the site. With a mouse it slips away
  // as the pointer comes close; on touch each tap is a try; from the keyboard each Enter or Space is. Skip intro, Escape
  // or scrolling leave at any time. While it is up, the page behind is inert, so focus stays on the splash.
  const ready = () => { root.classList.add('is-ready'); };
  const splash = $('[data-splash]');
  // The CTA is for desktop only (client, 27 Nov 2026): phones and tablets (no hover, or a narrow screen) get the classic
  // splash, where the logo serves in and it closes on its own or at the first touch, key or scroll.
  const ctaMode = W.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches;
  if (root.classList.contains('splash-on') && splash && !ctaMode) {
    let done = false;
    const end = () => {
      if (done) return; done = true; ss.set('srv.splash', '1');
      splash.classList.add('is-out');
      setTimeout(() => { root.classList.remove('splash-on'); }, 700);
      setTimeout(ready, 250);
      ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((e) => W.removeEventListener(e, end));
    };
    ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((e) => W.addEventListener(e, end, { passive: true }));
    setTimeout(end, 1500);
  } else if (root.classList.contains('splash-on') && splash) {
    let done = false;
    const behind = [...d.body.children].filter((el) => el !== splash && !/^(SCRIPT|TEMPLATE)$/.test(el.tagName));
    behind.forEach((el) => el.setAttribute('inert', ''));
    const onKey = (e) => { if (e.key === 'Escape') end(); };
    // a swipe leaves; a tap (which can wobble a few pixels) does not
    let ty0 = null;
    const onTouch0 = (e) => { ty0 = e.touches[0] ? e.touches[0].clientY : null; };
    const onSwipe = (e) => { if (ty0 !== null && e.touches[0] && Math.abs(e.touches[0].clientY - ty0) > 40) end(); };
    const end = () => {
      if (done) return; done = true; ss.set('srv.splash', '1');
      behind.forEach((el) => el.removeAttribute('inert'));
      splash.classList.add('is-out');
      setTimeout(() => { root.classList.remove('splash-on'); }, 700);
      setTimeout(ready, 250);
      W.removeEventListener('keydown', onKey); W.removeEventListener('wheel', end); W.removeEventListener('touchstart', onTouch0); W.removeEventListener('touchmove', onSwipe);
    };
    W.addEventListener('keydown', onKey); W.addEventListener('wheel', end, { passive: true });
    W.addEventListener('touchstart', onTouch0, { passive: true }); W.addEventListener('touchmove', onSwipe, { passive: true });
    $('[data-splash-skip]', splash).addEventListener('click', end);
    const btn = $('[data-dodge-btn]', splash), label = $('[data-dodge-label]', splash), live = $('[data-dodge-live]', splash);
    const WORDS = ['Are you ready to play?', 'Are you sure?', 'Get Served.'];
    let tries = 0, home = false, cool = false, ox = 0, oy = 0;
    const say = (i) => { label.textContent = WORDS[i]; live.textContent = WORDS[i]; btn.classList.remove('is-pop'); void btn.offsetWidth; btn.classList.add('is-pop'); };
    const shift = (x, y) => { ox = x; oy = y; btn.style.setProperty('--dx', `${x.toFixed(0)}px`); btn.style.setProperty('--dy', `${y.toFixed(0)}px`); };
    // slip away from (px, py): along the line from the pointer through the button, a little to the side, kept on screen
    const dodge = (px, py) => {
      const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let vx = cx - px, vy = cy - py; const len = Math.hypot(vx, vy);
      if (len < 1) { vx = 1; vy = 0; } else { vx /= len; vy /= len; }
      const dist = Math.min(260, Math.max(150, W.innerWidth * 0.2)), side = tries % 2 ? 70 : -70;
      const m = 14, hw = r.width / 2, hh = r.height / 2;
      const tx = Math.min(W.innerWidth - m - hw, Math.max(m + hw, cx + vx * dist - vy * side));
      const ty = Math.min(W.innerHeight - m - hh, Math.max(m + hh, cy + vy * dist + vx * side));
      shift(ox + tx - cx, oy + ty - cy);
    };
    // one try: the first asks "Are you sure?" and slips away; the last gives in and glides home as "Get Served."
    const attempt = (px, py, moveIt) => {
      tries += 1;
      if (tries >= 2) { home = true; btn.classList.add('is-home'); say(2); shift(0, 0); return; }
      say(1); if (moveIt) dodge(px, py);
    };
    W.addEventListener('pointermove', (e) => {
      if (done || home || cool || e.pointerType !== 'mouse' || !splash.classList.contains('is-asking')) return;
      const r = btn.getBoundingClientRect(), pad = 36;
      if (e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad) {
        cool = true; attempt(e.clientX, e.clientY, true); setTimeout(() => { cool = false; }, 650);
      }
    });
    btn.addEventListener('click', (e) => {
      if (home) { end(); return; }
      const keyboard = e.detail === 0; // Enter or Space: the words change, the button stays where focus is
      attempt(e.clientX, e.clientY, !keyboard);
    });
    // the CTA appears once the logo has landed, with focus on it for keyboard users
    setTimeout(() => { if (!done) { splash.classList.add('is-asking'); btn.focus({ preventScroll: true }); } }, 1500);
  } else { root.classList.remove('splash-on'); requestAnimationFrame(ready); }

  // the logo's full stop: pointing at or focusing the logo tosses it like a serve, and a toss always finishes
  if (!RM) $$('.logo').forEach((lg) => {
    const dot = $('.logo__d', lg); if (!dot) return;
    const toss = () => dot.classList.add('is-toss');
    lg.addEventListener('pointerenter', toss); lg.addEventListener('focus', toss);
    dot.addEventListener('animationend', () => dot.classList.remove('is-toss'));
  });

  // ---------------------------------------------------------------- header, mega menus, drawer
  const hdr = $('[data-hdr]'); const drawer = $('[data-drawer]'); const burger = $('[data-burger]');
  let lastY = W.scrollY, megaOpen = null;
  function closeMega() { if (!megaOpen) return; const b = $('.nav__btn', megaOpen); b.setAttribute('aria-expanded', 'false'); $('.mega', megaOpen).hidden = true; megaOpen = null; hdr.classList.remove('is-mega'); }
  function openMega(li) { if (megaOpen === li) return; closeMega(); megaOpen = li; $('.nav__btn', li).setAttribute('aria-expanded', 'true'); $('.mega', li).hidden = false; hdr.classList.add('is-mega', 'is-solid'); }
  $$('[data-mega]').forEach((li) => {
    const b = $('.nav__btn', li); let t;
    b.addEventListener('click', () => (megaOpen === li ? closeMega() : openMega(li)));
    if (FINE) {
      li.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(() => openMega(li), 90); });
      li.addEventListener('pointerleave', () => { clearTimeout(t); t = setTimeout(() => { if (megaOpen === li) closeMega(); }, 220); });
    }
  });
  d.addEventListener('click', (e) => { if (megaOpen && !megaOpen.contains(e.target)) closeMega(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (megaOpen) { const b = $('.nav__btn', megaOpen); closeMega(); b.focus(); } if (drawer && !drawer.hidden) setDrawer(false); } });
  function setDrawer(open) {
    if (!drawer) return;
    drawer.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    root.classList.toggle('drawer-open', open); hdr.classList.toggle('is-open', open); evalBar();
    if (open) { const f = $('input', drawer); if (f && FINE) f.focus(); }
  }
  if (burger) burger.addEventListener('click', () => setDrawer(drawer.hidden));
  if (drawer) drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setDrawer(false); });
  W.addEventListener('resize', () => { if (W.innerWidth > 1100 && drawer && !drawer.hidden) setDrawer(false); }, { passive: true });

  // ---------------------------------------------------------------- sticky bar (past the hero, gone at the footer, while typing, or for the session)
  const bar = $('[data-stick]'); const ftr = $('[data-ftr]');
  let footerIn = false, typing = false, barOff = ss.get('srv.bar') === 'off', barWant = false;
  function evalBar() {
    if (!bar || barOff) return;
    const sheetOpen = !!$('.sheet:not([hidden]), .lb, .filters.is-open');
    const on = W.scrollY > W.innerHeight * 0.72 && !footerIn && !typing && (!drawer || drawer.hidden) && !sheetOpen;
    barWant = on;
    if (on) { bar.hidden = false; requestAnimationFrame(() => { if (barWant) bar.classList.add('is-on'); }); root.style.setProperty('--bottom-stack', (bar.offsetHeight || 76) + 'px'); }
    else { bar.classList.remove('is-on'); root.style.setProperty('--bottom-stack', '0px'); }
  }
  if (bar) {
    bar.hidden = false;
    $('[data-stick-x]', bar).addEventListener('click', () => { barOff = true; ss.set('srv.bar', 'off'); bar.classList.remove('is-on'); root.style.setProperty('--bottom-stack', '0px'); });
    if (ftr && 'IntersectionObserver' in W) new IntersectionObserver((en) => { footerIn = en[0].isIntersecting; evalBar(); }, { rootMargin: '0px 0px -25% 0px' }).observe(ftr);
    d.addEventListener('focusin', (e) => { if (e.target.matches('input, textarea, select')) { typing = true; evalBar(); } });
    d.addEventListener('focusout', (e) => { if (e.target.matches('input, textarea, select')) { typing = false; setTimeout(evalBar, 140); } });
  }

  // ---------------------------------------------------------------- scroll loop: header state, bar, parallax
  const depthEls = (!RM && W.innerWidth > 760) ? $$('[data-depth]') : [];
  const inView = new Set();
  if (depthEls.length && 'IntersectionObserver' in W) {
    const io = new IntersectionObserver((en) => en.forEach((x) => (x.isIntersecting ? inView.add(x.target) : inView.delete(x.target))), { rootMargin: '20% 0px' });
    depthEls.forEach((el) => io.observe(el));
  }
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = W.scrollY;
      if (hdr) {
        // the header stays in view the whole way down (client, 27 Nov 2026); it only turns solid off the top
        hdr.classList.toggle('is-solid', y > 24 || !!megaOpen);
      }
      lastY = y;
      evalBar();
      const vh = W.innerHeight;
      inView.forEach((el) => {
        const r = el.getBoundingClientRect(); const k = parseFloat(el.dataset.depth) || 0.1;
        const off = (r.top + r.height / 2 - vh / 2) * k;
        el.style.translate = `0 ${(-off).toFixed(1)}px`;
      });
    });
  }
  W.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------------------------------------------------------------- reveals, line draws, masks, counters, bounces
  function countUp(el) {
    const end = parseFloat(el.dataset.count); if (isNaN(end) || RM) return;
    const t0 = performance.now(), dur = 1200;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in W) {
    const rio = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      const el = x.target;
      if (el.matches('[data-reveal], [data-mask], .cdiv')) el.classList.add('is-in');
      if (el.matches('[data-draw]')) el.classList.add('is-drawn');
      if (el.matches('[data-count]')) countUp(el);
      if (el.matches('[data-bounce]')) el.classList.add('is-bouncing');
      rio.unobserve(el);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal], [data-mask], [data-draw], [data-count], [data-bounce], .cdiv').forEach((el) => { if (!el.closest('.hero') || el.matches('[data-count]')) rio.observe(el); });
  } else root.classList.add('reveal-all');
  setTimeout(() => $$('.hero [data-draw]').forEach((p) => p.classList.add('is-drawn')), 400);

  // ---------------------------------------------------------------- pointer effects: hero light, tilt, spotlight, magnetic, click spark
  if (FINE && !RM) {
    $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--lx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      el.style.setProperty('--ly', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }));
    d.addEventListener('pointermove', (e) => {
      const t = e.target.closest && e.target.closest('[data-tilt]');
      if (t) {
        const r = t.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 8).toFixed(2)}deg)`;
        t.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); t.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      }
      const s = e.target.closest && e.target.closest('[data-spotlight]');
      if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    }, { passive: true });
    d.addEventListener('pointerout', (e) => {
      const t = e.target.closest && e.target.closest('[data-tilt]');
      if (t && !t.contains(e.relatedTarget)) t.style.transform = '';
    });
    $$('.btn').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; b.style.translate = `${(x * 0.12).toFixed(1)}px ${(y * 0.22).toFixed(1)}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }
  if (!RM) d.addEventListener('click', (e) => {
    const b = e.target.closest('.btn--accent, .slot, .dpill, .cpk');
    if (!b || !e.clientX) return;
    for (let i = 0; i < 8; i++) {
      const s = d.createElement('i'); s.className = 'spark';
      const ang = (i / 8) * 360;
      s.style.left = e.clientX + W.scrollX + 'px'; s.style.top = e.clientY + W.scrollY + 'px';
      d.body.appendChild(s);
      s.animate([{ transform: `rotate(${ang}deg) translateY(-6px) scaleY(1)`, opacity: 1 }, { transform: `rotate(${ang}deg) translateY(-26px) scaleY(.2)`, opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => s.remove();
    }
  });

  // ---------------------------------------------------------------- hero options: the photo answers the pointer
  if (FINE && !RM) $$('[data-hx]').forEach((hx) => {
    let raf = 0, nx = 0, ny = 0;
    hx.addEventListener('pointermove', (e) => { const r = hx.getBoundingClientRect(); nx = ((e.clientX - r.left) / r.width - 0.5) * 2; ny = ((e.clientY - r.top) / r.height - 0.5) * 2; if (!raf) raf = requestAnimationFrame(() => { raf = 0; hx.style.setProperty('--px', nx.toFixed(3)); hx.style.setProperty('--py', ny.toFixed(3)); }); });
    hx.addEventListener('pointerleave', () => { hx.style.setProperty('--px', 0); hx.style.setProperty('--py', 0); });
  });

  // ---------------------------------------------------------------- rotating sport word
  $$('[data-rotate]').forEach((el) => {
    const words = el.dataset.rotate.split('|'), tones = (el.dataset.tones || '').split('|'); let i = 0;
    const set = () => { el.style.setProperty('--tone', `var(--${tones[i] || 'accent'})`); };
    set(); if (RM) return;
    setInterval(() => { if (d.hidden) return; i = (i + 1) % words.length; el.textContent = words[i]; set(); el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); }, 2400);
  });

  // ---------------------------------------------------------------- marquee whose speed follows scroll velocity
  $$('[data-marquee]').forEach((mq) => {
    const track = $('.mq__track', mq); const run = $('.mq__run', mq);
    if (RM || !track || !run) return;
    const k = parseFloat(mq.dataset.marquee) || 1; // speed multiple: data-marquee="0.3" runs at 0.3x, scroll boost included
    let x = 0, v = 0, lastS = W.scrollY, visible = false, last = performance.now(), dir = 1, hover = false;
    mq.addEventListener('pointerenter', () => { hover = true; }); mq.addEventListener('pointerleave', () => { hover = false; });
    mq.addEventListener('focusin', () => { hover = true; }); mq.addEventListener('focusout', () => { hover = false; });
    if ('IntersectionObserver' in W) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(mq); else visible = true;
    const loop = (t) => {
      const dt = Math.min(64, t - last) / 1000; last = t;
      const s = W.scrollY; const ds = s - lastS; lastS = s;
      if (ds) dir = ds > 0 ? 1 : -1;
      v += (Math.abs(ds) * 14 - v) * 0.08;
      if (visible && !d.hidden && !hover) {
        const w = run.offsetWidth || 1;
        x -= (60 + v) * k * dt * dir;
        if (x <= -w) x += w; if (x > 0) x -= w;
        track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });

  // ---------------------------------------------------------------- section dividers (client pick, 27 Nov 2026: a mix of the
  // sheet, the wipe and the court tape). One goes on each change of background colour between neighbouring sections, read
  // from the page itself: into a light section, the light colour sweeps in (wipe); into or out of a light or orange
  // section, the next one rises over the last (sheet, square-cornered); between two different darks, a strip of court tape
  // crosses the seam (in Rally X's neon, with its words, on the way into its section). The motion is CSS, tied to the scroll.
  {
    const main = $('#main');
    const rgbOf = (el) => {
      for (let e = el; e; e = e.parentElement) { const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > 0.5)) return m.slice(0, 3).map(Number); }
      return [10, 10, 10];
    };
    const light = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
    const orange = ([r, g, b]) => r > 200 && r - g > 80 && b < 100;
    const blocks = main ? [...main.children].filter((el) => !/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName) && !el.hidden && el.getBoundingClientRect().height >= 40) : [];
    const words = ((main && main.dataset.tape) || '').split('|').filter(Boolean);
    const tape = (next, rx) => {
      const w = rx ? ['Rally X', 'Now open', 'Pickleball', 'Tennis'] : words;
      if (!w.length) return;
      const el = d.createElement('div');
      el.className = `dvs-tape${rx ? ' dvs-tape--rx' : ''}`; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<div class="dvs-tape__in"><span>${w.map((x) => `${esc(x)}<i></i>`).join('').repeat(Math.ceil(18 / w.length))}</span></div>`;
      next.before(el);
    };
    let last = '';
    for (let i = 1; i < blocks.length; i++) {
      const prev = blocks[i - 1], next = blocks[i], a = rgbOf(prev), b = rgbOf(next);
      if (a.join() === b.join()) continue;
      // never two tapes in a row: a short section between two darks would be framed by both at once
      last = light(b) ? 'wipe' : (light(a) || orange(a) || orange(b) || last === 'tape') ? 'sheet' : 'tape';
      if (last === 'tape') tape(next, next.matches('.rxs')); else next.classList.add(`dvs-${last}`);
    }
  }

  // ---------------------------------------------------------------- split-flap board: every tile clacks through random characters
  // and lands on its own letter, the tiles starting left to right. Each tile: a still upper and lower half, and two flaps
  // that turn over them (the old letter's top falls to the hinge, then the new letter's bottom falls into place).
  // Without script or with reduced motion the markup already reads the final word.
  $$('[data-flap]').forEach((board) => {
    const tiles = $$('.flap__t', board);
    if (!tiles.length || RM || !board.animate) return;
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', DUR = 120, STAG = 60, FLIPS = 8;
    const face = (ch) => (ch === '.' ? '<b class="flap__ball"></b>' : ch === ' ' ? '' : esc(ch));
    const put = (t, k, ch) => { $(`.flap__${k} > i`, t).innerHTML = face(ch); };
    const turn = (t, to) => new Promise((done) => {
      const from = t.dataset.now || ' ';
      put(t, 'u', to); put(t, 'l', from); put(t, 'fu', from); put(t, 'fl', to);
      const up = $('.flap__fu', t).animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }], { duration: DUR / 2, easing: 'cubic-bezier(.55,0,1,.45)', fill: 'forwards' });
      const lo = $('.flap__fl', t).animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }], { duration: DUR / 2, delay: DUR / 2, easing: 'cubic-bezier(0,.55,.45,1)', fill: 'forwards' });
      const end = () => { put(t, 'l', to); put(t, 'fu', to); up.cancel(); lo.cancel(); t.dataset.now = to; done(); };
      lo.finished.then(end, end);
    });
    let busy = false;
    const play = async () => {
      if (busy) return; busy = true;
      await Promise.all(tiles.map(async (t, i) => {
        await new Promise((r) => setTimeout(r, i * STAG));
        const n = FLIPS + i; // the later tiles turn a little longer, so the word lands left to right
        for (let k = 1; k <= n; k++) await turn(t, k === n ? t.dataset.ch : CH[(Math.random() * CH.length) | 0]);
      }));
      busy = false;
    };
    tiles.forEach((t) => { ['u', 'l', 'fu', 'fl'].forEach((k) => put(t, k, ' ')); t.dataset.now = ' '; }); // blank until it is seen
    if ('IntersectionObserver' in W) { const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.4 }); io.observe(board); } else play();
    if (FINE) board.addEventListener('pointerenter', play);
  });

  // ---------------------------------------------------------------- dates for the hero search and discovery
  const dayName = (iso, i) => (i === 0 ? 'Today' : i === 1 ? 'Tmrw' : fmt(iso, { weekday: 'short' }));
  $$('[data-dchips]').forEach((box) => {
    const t = todayISO();
    for (let i = 0; i < 7; i++) {
      const iso = addDays(t, i);
      box.insertAdjacentHTML('beforeend', `<label><input type="radio" name="date" value="${iso}"><span><b>${fmt(iso, { day: 'numeric' })}</b><small>${dayName(iso, i)}</small></span></label>`);
    }
  });
  $$('[data-date-select]').forEach((sel) => {
    const t = todayISO();
    for (let i = 0; i < 21; i++) { const iso = addDays(t, i); sel.insertAdjacentHTML('beforeend', `<option value="${iso}">${i === 0 ? 'Today, ' : i === 1 ? 'Tomorrow, ' : ''}${fmt(iso, { weekday: 'short', day: 'numeric', month: 'short' })}</option>`); }
  });

  // next open date on cards and bars, relative to today
  const nextOpen = (list) => { const t = todayISO(); return list.split(',').find((x) => x >= t); };
  $$('[data-next]').forEach((el) => { const n = nextOpen(el.dataset.next); const b = $('b', el); if (b) b.textContent = n ? fmt(n, { weekday: 'short', day: 'numeric', month: 'short' }) : 'see calendar'; });
  $$('[data-next-short]').forEach((el) => { const n = nextOpen(el.dataset.nextShort); el.textContent = n ? 'Next: ' + fmt(n, { weekday: 'short', day: 'numeric', month: 'short' }) : 'Open the calendar'; });

  // ---------------------------------------------------------------- tabs
  $$('[data-tabs]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab, focus) => {
      tabs.forEach((t) => { const on = t === tab; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; const p = d.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true); } });
    });
  });

  // ---------------------------------------------------------------- demo forms, password eye, role from the query
  $$('[data-demo-form]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    toast('Preview build: nothing was sent. On the live site this goes straight through.');
  }));
  $$('[data-eye]').forEach((b) => b.addEventListener('click', () => { const i = b.parentElement.querySelector('input'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); }));
  const qs = new URLSearchParams(location.search);
  if (qs.get('role') === 'owner') { const r = $('input[name="role"][value="owner"]'); if (r) r.checked = true; }
  // register: the photo follows the role (CSS :has); it fades only once someone picks, never on arrival
  const roleSeg = $('.auth [data-role-seg]'); if (roleSeg) roleSeg.addEventListener('change', () => roleSeg.closest('.auth').classList.add('auth--pick'), { once: true });
  // contact?subject=Listing my court picks that subject, as the current site does
  const subjQ = (qs.get('subject') || '').trim().toLowerCase(); const subjSel = $('select[name="subject"]');
  if (subjQ && subjSel) { const o = [...subjSel.options].find((x) => x.text.trim().toLowerCase() === subjQ); if (o) subjSel.value = o.value; }

  // ---------------------------------------------------------------- cities accordion (home): one panel open at a time. A mouse
  // opens a panel by pointing at it and keyboard focus opens it too; a touch or pen opens it with the first tap and follows the
  // link with the next. (Touch screens also send pointer and focus events, so those two only count for a mouse and a keyboard.
  // A click with no pointer behind it, from Enter or a screen reader, has detail 0 and always follows the link.)
  $$('[data-cacc]').forEach((box) => {
    const items = $$('.cacc__item', box);
    const open = (it) => items.forEach((x) => {
      x.classList.toggle('is-open', x === it);
      // an opening panel asks for its full-size photo (closed panels load a small one)
      const im = x === it && $('img[data-sizes-open]', x); if (im && im.sizes !== im.dataset.sizesOpen) im.sizes = im.dataset.sizesOpen;
    });
    items.forEach((it) => {
      it.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(it); });
      it.addEventListener('focus', () => { if (it.matches(':focus-visible')) open(it); });
      it.addEventListener('click', (e) => { if (e.detail > 0 && !it.classList.contains('is-open')) { e.preventDefault(); open(it); } });
    });
  });

  // ---------------------------------------------------------------- step tabs (How it works): every five seconds the next step,
  // waiting while the pointer is over them; focusing them or picking a tab stops the turning for good
  $$('[data-stabs]').forEach((box) => {
    const tabs = $$('.stabs__tab', box), panels = $$('.stabs__panel', box);
    let cur = 0, timer = 0, stopped = RM, inView = false;
    const bars = () => tabs.forEach((t) => { const b = $('.stabs__bar', t); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; });
    const arm = () => { clearTimeout(timer); if (!stopped && inView && !box.classList.contains('is-paused')) { bars(); timer = setTimeout(() => show((cur + 1) % tabs.length), 5000); } };
    const show = (i, focus) => {
      cur = i;
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panels.forEach((p, j) => { p.hidden = i !== j; });
      if (focus) tabs[i].focus();
      arm();
    };
    const stop = () => { stopped = true; clearTimeout(timer); box.classList.add('is-stopped'); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { stop(); show(i); });
      t.addEventListener('keydown', (e) => { const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (n) { e.preventDefault(); stop(); show((i + n + tabs.length) % tabs.length, true); } });
    });
    box.addEventListener('pointerenter', () => { box.classList.add('is-paused'); clearTimeout(timer); });
    box.addEventListener('pointerleave', () => { box.classList.remove('is-paused'); arm(); });
    box.addEventListener('focusin', stop);
    if ('IntersectionObserver' in W) new IntersectionObserver((en) => { inView = en[0].isIntersecting; if (inView) arm(); else clearTimeout(timer); }).observe(box); else { inView = true; arm(); }
    if (stopped) box.classList.add('is-stopped');
  });

  // ---------------------------------------------------------------- payout calculator
  $$('[data-calc]').forEach((c) => {
    // the rate box is optional: the home page's receipt has only the slider (each court sets its own rate)
    const inp = $('[data-calc-rate]', c), rng = $('[data-calc-range]', c), out = (k) => $(`[data-calc-o="${k}"]`, c);
    // the same sums as the booking summary: Served's service fee (5%, at least the minimum) and the payment fee range,
    // from the cheapest method to card, each covering PayMongo's cut plus VAT in full
    let cfg = {}; try { cfg = JSON.parse(c.dataset.calc || '{}') || {}; } catch (e) { cfg = {}; }
    const svc = (r) => (r > 0 ? Math.max(cfg.svc || 0, Math.round(r * (cfg.fee || 0.05) * 100) / 100) : 0);
    const pf = (base, m) => { if (!(base > 0)) return 0; const V = cfg.vat || 1; let T = (base + V * (m.k || 0)) / (1 - V * m.p); if (m.min && m.p * T < m.min) T = base + V * m.min; return Math.ceil(T - base - 1e-9); };
    const paint = (v) => {
      const r = Math.max(0, +v || 0); const fee = svc(r); const base = r + fee;
      const fs = Object.values(cfg.pay || {}).map((m) => pf(base, m)); const lo = fs.length ? Math.min(...fs) : 0, hi = fs.length ? Math.max(...fs) : 0;
      out('rate').textContent = peso(r); out('fee').textContent = '+ ' + peso(fee);
      const p = out('payfee'); if (p) p.textContent = `+ ${peso(lo)} to ${peso(hi)}`;
      out('pays').textContent = `${peso(base + lo)} to ${peso(base + hi)}`; out('you').textContent = peso(r);
    };
    if (inp) inp.addEventListener('input', () => { if (rng) rng.value = inp.value; paint(inp.value); });
    if (rng) rng.addEventListener('input', () => { if (inp) inp.value = rng.value; paint(rng.value); });
    paint(rng ? rng.value : inp ? inp.value : 0);
  });

  // ---------------------------------------------------------------- help search + topics
  const hq = $('[data-help-q]');
  if (hq) {
    const items = $$('.faq--help .faq__item'); const empty = $('[data-help-empty]'); let cat = '';
    const run = () => {
      const q = hq.value.trim().toLowerCase(); let n = 0;
      items.forEach((it) => { const ok = (!cat || it.dataset.cat === cat) && (!q || it.textContent.toLowerCase().includes(q)); it.hidden = !ok; if (ok) n++; if (q && ok) it.open = true; });
      empty.hidden = n > 0;
    };
    hq.addEventListener('input', run);
    $$('[data-help-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.helpCat; $$('[data-help-cat]').forEach((x) => x.classList.toggle('is-on', x === b)); run(); }));
  }

  // ---------------------------------------------------------------- concave carousel: a gallery wall that curves around you
  // Photos hang on the inside of a drum: the further one sits from the middle, the more it turns toward you and comes
  // forward (x = R sin a, z = R (1 - cos a)). A native scroller still does the moving, so touch, trackpad, keys and the
  // buttons all work. The set is repeated either side so a slow drift can turn the wall for ever; the drift stops
  // whenever someone hovers, touches, drags, focuses or opens a photo, and the wall settles with a photo centred.
  function initCC(cc) {
    if (!cc) return;
    const tr = $('[data-cc-track]', cc); if (!tr || tr.dataset.ccOn) return; tr.dataset.ccOn = '1';
    const orig = $$('[data-cc-slide]', tr); const n = orig.length; if (!n) return;
    const count = $('[data-cc-count]', cc); const loop = n > 2;
    if (loop) {
      const copies = () => orig.map((s) => { const c = s.cloneNode(true); c.removeAttribute('data-cc-slide'); c.setAttribute('aria-hidden', 'true'); $$('button, a', c).forEach((b) => b.setAttribute('tabindex', '-1')); return c; });
      copies().forEach((c) => tr.insertBefore(c, orig[0])); copies().forEach((c) => tr.appendChild(c));
    }
    const all = $$('.cc__s', tr); const home = loop ? n : 0;
    // where each photo's centre sits on the track, read once (and again after a resize), so turning the wall only
    // writes styles: reading positions between the writes forced a style pass per photo, every frame
    let geo = null, W2 = 0;
    const measure = () => { W2 = tr.clientWidth; geo = all.map((s) => s.offsetLeft + s.offsetWidth / 2); };
    const centreOf = (s) => s.offsetLeft - (tr.clientWidth - s.offsetWidth) / 2;
    const period = () => (loop ? (geo ? geo[n] - geo[0] : all[n].offsetLeft - all[0].offsetLeft) : 0);
    const step = () => (all[1] ? (geo ? geo[1] - geo[0] : all[1].offsetLeft - all[0].offsetLeft) : tr.clientWidth);
    const pad = (k) => String(k).padStart(2, '0');
    let raf = 0, cur = home, shown = -1;
    const paint = () => {
      raf = 0; if (!geo) measure();
      const mid = tr.scrollLeft + W2 / 2; const R = W2 * 0.95; let best = home, bestD = Infinity;
      all.forEach((s, i) => {
        const dx = geo[i] - mid; const ad = Math.abs(dx);
        if (ad < bestD) { bestD = ad; best = i; }
        // photos turned past the edge of the wall are not drawn at all (most of the copies, most of the time)
        const far = ad > W2 * 1.05;
        if (far !== (s.style.visibility === 'hidden')) s.style.visibility = far ? 'hidden' : '';
        if (far) return;
        s.style.setProperty('--cc-a', Math.min(1, ad / (W2 * 0.5)).toFixed(3));
        if (RM) return;
        const a = Math.max(-1.2, Math.min(1.2, dx / R));
        s.style.transform = `translate3d(${(R * Math.sin(a) - dx).toFixed(1)}px,0,${(R * (1 - Math.cos(a)) * 0.62).toFixed(1)}px) rotateY(${(-a * 51.6).toFixed(2)}deg)`;
      });
      cur = best;
      if (best !== shown) { if (shown >= 0) all[shown].classList.remove('is-mid'); all[best].classList.add('is-mid'); shown = best; if (count) count.textContent = `${pad((best % n) + 1)} / ${pad(n)}`; }
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(paint); };
    // keep the middle copy centred: jumping by one whole set looks identical, so the wall never runs out
    const wrap = () => { if (!loop) return; const P = period(), base = geo ? geo[home] - W2 / 2 : centreOf(all[home]), half = step() / 2; if (tr.scrollLeft < base - half) { tr.scrollLeft += P; acc += P; } else if (tr.scrollLeft > base + P - half) { tr.scrollLeft -= P; acc -= P; } };
    let settleT = 0;
    tr.addEventListener('scroll', () => { req(); clearTimeout(settleT); settleT = setTimeout(() => { if (!tr.classList.contains('is-drift')) wrap(); }, 140); }, { passive: true });
    W.addEventListener('resize', () => { geo = null; req(); });
    const go = (i, smooth = !RM) => tr.scrollTo({ left: centreOf(all[Math.max(0, Math.min(all.length - 1, i))]), behavior: smooth ? 'smooth' : 'auto' });
    // drift: about a sixth of a photo a second, and only while nobody is interacting
    let acc = 0, last = 0, hold = 0, hovering = false, dragging = false, visible = true;
    const holdFor = (ms) => { hold = performance.now() + ms; };
    // the loop rests while the wall is off screen or the tab is hidden (it used to run every frame regardless)
    let ticking = false;
    const tick = (t) => {
      if (!visible || d.hidden) { ticking = false; last = 0; if (tr.classList.contains('is-drift')) { tr.classList.remove('is-drift'); go(cur, false); } return; }
      const dt = last ? Math.min(64, t - last) / 1000 : 0; last = t;
      const busy = hovering || dragging || t < hold || cc.contains(d.activeElement) || $('.lb');
      if (loop && !RM && !busy) { if (!tr.classList.contains('is-drift')) { tr.classList.add('is-drift'); acc = tr.scrollLeft; } acc += step() * 0.16 * dt; tr.scrollLeft = acc; wrap(); }
      else if (tr.classList.contains('is-drift')) { tr.classList.remove('is-drift'); go(cur); }
      requestAnimationFrame(tick);
    };
    const run = () => { if (!ticking && visible && !d.hidden) { ticking = true; requestAnimationFrame(tick); } };
    if ('IntersectionObserver' in W) new IntersectionObserver((en) => { visible = en[0].isIntersecting; run(); }).observe(cc);
    d.addEventListener('visibilitychange', run);
    cc.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
    cc.addEventListener('pointerleave', () => { hovering = false; holdFor(800); });
    ['touchstart', 'wheel', 'keydown'].forEach((ev) => tr.addEventListener(ev, () => holdFor(3500), { passive: true }));
    const prev = $('[data-cc-prev]', cc), next = $('[data-cc-next]', cc);
    if (prev) prev.addEventListener('click', () => { holdFor(4000); go(cur - 1); });
    if (next) next.addEventListener('click', () => { holdFor(4000); go(cur + 1); });
    tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
    // mouse drag (touch and trackpads scroll natively); a drag never opens a photo, and a side photo turns the wall to it
    let drag = null, suppress = false;
    tr.addEventListener('click', (ev) => {
      if (suppress) { suppress = false; ev.stopPropagation(); ev.preventDefault(); return; }
      const s = ev.target.closest('.cc__s'); if (s && !s.classList.contains('is-mid')) { ev.stopPropagation(); ev.preventDefault(); holdFor(4000); go(all.indexOf(s)); }
    }, true);
    tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, s: tr.scrollLeft, moved: false }; dragging = true; });
    W.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; tr.classList.add('is-drag'); } if (drag.moved) tr.scrollLeft = drag.s - dx; });
    W.addEventListener('pointerup', () => {
      if (!drag) return; const moved = drag.moved; drag = null; dragging = false; holdFor(3000);
      if (moved) { tr.classList.remove('is-drag'); paint(); go(cur); suppress = true; setTimeout(() => { suppress = false; }, 0); }
    });
    requestAnimationFrame(() => { tr.scrollLeft = centreOf(all[home]); acc = tr.scrollLeft; paint(); run(); });
  }
  $$('[data-cc]').forEach(initCC);
  W.__srv.cc = initCC;

  // ---------------------------------------------------------------- gallery filter + lightbox
  const gf = $('[data-gal-filter]');
  if (gf) $$('button', gf).forEach((b) => b.addEventListener('click', () => {
    const g = b.dataset.g; $$('button', gf).forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    $$('.mz[data-g]').forEach((m) => m.classList.toggle('is-hide', g !== 'All' && m.dataset.g !== g));
  }));
  d.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lightbox]'); if (!t) return;
    const lb = d.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo');
    const alt = ($('img', t) || {}).alt || '';
    lb.innerHTML = `<img src="${esc(t.dataset.lightbox)}" alt="${esc(alt)}"><button class="iconbtn" type="button" aria-label="Close photo"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button>`;
    const close = () => { lb.remove(); d.removeEventListener('keydown', key); t.focus(); evalBar(); };
    const key = (ev) => { if (ev.key === 'Escape') close(); };
    lb.addEventListener('click', (ev) => { if (ev.target === lb || ev.target.closest('button')) close(); });
    d.addEventListener('keydown', key); d.body.appendChild(lb); $('button', lb).focus(); evalBar();
  });

  // ---------------------------------------------------------------- click-to-load map embed
  $$('[data-load-map]').forEach((b) => b.addEventListener('click', () => {
    const box = b.closest('[data-mapembed]'); const f = d.createElement('iframe');
    f.src = box.dataset.src; f.loading = 'lazy'; f.title = 'Map'; f.referrerPolicy = 'no-referrer-when-downgrade';
    box.appendChild(f); b.remove();
  }));

  // ---------------------------------------------------------------- footer link columns fold on phones
  const cols = $$('.ftr__col');
  if (cols.length) { const mq = W.matchMedia('(max-width: 640px)'); const fold = () => cols.forEach((c) => { c.open = !mq.matches; }); fold(); mq.addEventListener ? mq.addEventListener('change', fold) : mq.addListener(fold); }

  // ================================================================ DISCOVERY
  const disc = $('[data-disc]');
  if (disc) {
    const list = $('[data-list]', disc), items = $$('[data-item]', disc), form = $('[data-filters]', disc), mapBox = $('[data-map]', disc), empty = $('[data-empty]', disc);
    const loader = $('[data-loader]', disc), countOut = $('[data-count-out]', disc), chipsOut = $('[data-active-chips]', disc), fbtn = $('[data-open-filters]', disc), fcount = $('[data-fcount]', disc);
    const pins = JSON.parse(disc.dataset.pins);
    let st = { sport: '', city: '', surface: '', max_price: '', date: '', q: '', sort: 'rating', view: 'list' };
    let user = null;
    const p = new URLSearchParams(location.search);
    for (const k of Object.keys(st)) if (p.get(k)) st[k] = p.get(k);
    if (st.sport) st.sport = st.sport[0].toUpperCase() + st.sport.slice(1).toLowerCase();
    const sportR = $$('input[name="fsport"]', disc), viewR = $$('input[name="view"]', disc);
    function syncForm() {
      sportR.forEach((r) => { r.checked = r.value === st.sport; });
      viewR.forEach((r) => { r.checked = r.value === st.view; });
      ['city', 'surface', 'max_price', 'date', 'q', 'sort'].forEach((k) => { const el = form.elements[k]; if (el) el.value = st[k]; });
    }
    function readForm() { ['city', 'surface', 'max_price', 'date', 'q', 'sort'].forEach((k) => { const el = form.elements[k]; if (el) st[k] = el.value; }); }
    const km = (a, b) => { const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180; const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
    function apply(flash = true) {
      const q = st.q.trim().toLowerCase(); let shown = [];
      items.forEach((it) => {
        const soon = it.hasAttribute('data-soon');
        let ok = true;
        if (st.sport && !it.dataset.sport.split(' ').includes(st.sport)) ok = false;
        if (st.city && it.dataset.city !== st.city) ok = false;
        if (st.surface && it.dataset.surface !== st.surface) ok = false;
        if (st.max_price && +it.dataset.rate > +st.max_price) ok = false;
        if (q && !it.dataset.name.includes(q)) ok = false;
        if (st.date && (soon || !(it.dataset.open || '').split(',').includes(st.date))) ok = false;
        if (soon && (st.surface || st.max_price)) ok = false; // a venue opening soon still shows under its own city
        it.hidden = !ok; if (ok) shown.push(it);
        const vc = $('.vcard', it);
        let sl = $('.vcard__slots', it);
        if (st.date && ok && !soon) { if (!sl) { sl = d.createElement('p'); sl.className = 'vcard__slots'; $('.vcard__meta', it).after(sl); } sl.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>Open on ${fmt(st.date, { weekday: 'short', day: 'numeric', month: 'short' })}`; } else if (sl) sl.remove();
        let dist = $('.vcard__dist', it);
        if (user && !soon && it.dataset.lat) { const k = km(user, { lat: +it.dataset.lat, lng: +it.dataset.lng }); it.dataset.km = k; if (!dist) { dist = d.createElement('span'); dist.className = 'vcard__dist'; $('.vcard__media', vc).appendChild(dist); } dist.textContent = `about ${k < 10 ? k.toFixed(1) : Math.round(k)} km`; }
      });
      const by = { rating: (a, b) => (+b.dataset.rating) - (+a.dataset.rating), price: (a, b) => (+a.dataset.rate) - (+b.dataset.rate), near: (a, b) => (+(a.dataset.km || 1e9)) - (+(b.dataset.km || 1e9)) }[st.sort] || (() => 0);
      items.slice().sort(by).forEach((it) => list.appendChild(it));
      const n = shown.filter((x) => !x.hasAttribute('data-soon')).length;
      countOut.innerHTML = `<b>${n}</b> court${n === 1 ? '' : 's'} available`;
      empty.hidden = shown.length > 0;
      list.hidden = st.view === 'map' || shown.length === 0; mapBox.hidden = st.view !== 'map' || shown.length === 0;
      const act = [];
      if (st.sport) act.push(['sport', st.sport]); if (st.city) act.push(['city', st.city]); if (st.surface) act.push(['surface', st.surface]);
      if (st.max_price) act.push(['max_price', 'Up to ₱' + (+st.max_price).toLocaleString('en-PH')]); if (st.date) act.push(['date', fmt(st.date, { weekday: 'short', day: 'numeric', month: 'short' })]); if (st.q) act.push(['q', '“' + st.q + '”']);
      chipsOut.innerHTML = act.map(([k, t]) => `<button class="chip" type="button" data-clear="${k}" aria-label="Remove filter ${esc(t)}">${esc(t)}<svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button>`).join('');
      const nf = act.filter(([k]) => k !== 'sport').length; fcount.hidden = !nf; fcount.textContent = nf;
      const url = new URLSearchParams(); for (const [k, v] of Object.entries(st)) if (v && !(k === 'sort' && v === 'rating') && !(k === 'view' && v === 'list')) url.set(k, v);
      history.replaceState(null, '', location.pathname + (url.toString() ? '?' + url : ''));
      if (st.view === 'map') drawMap(shown);
      if (flash && !RM) { list.classList.add('is-loading'); loader.hidden = false; setTimeout(() => { list.classList.remove('is-loading'); loader.hidden = true; shown.forEach((it, i) => { it.classList.remove('is-flash'); void it.offsetWidth; if (i < 6) it.classList.add('is-flash'); }); }, 320); }
    }
    chipsOut.addEventListener('click', (e) => { const b = e.target.closest('[data-clear]'); if (!b) return; st[b.dataset.clear] = ''; syncForm(); apply(); });
    sportR.forEach((r) => r.addEventListener('change', () => { st.sport = r.value; apply(); }));
    viewR.forEach((r) => r.addEventListener('change', () => { st.view = r.value; apply(false); }));
    const openF = (o) => { form.classList.toggle('is-open', o); fbtn.setAttribute('aria-expanded', String(o)); root.classList.toggle('drawer-open', o && W.innerWidth <= 1100); evalBar(); if (o) { const f = form.querySelector('select, input'); if (f && FINE) f.focus(); } };
    fbtn.addEventListener('click', () => openF(true));
    $('[data-close-filters]', form).addEventListener('click', () => openF(false));
    form.addEventListener('submit', (e) => { e.preventDefault(); readForm(); apply(); openF(false); });
    form.addEventListener('change', () => { if (W.innerWidth > 1100) { readForm(); apply(); } });
    form.addEventListener('input', (e) => { if (e.target.name === 'q' && W.innerWidth > 1100) { readForm(); apply(false); } });
    $$('[data-reset]', disc).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); st = { sport: '', city: '', surface: '', max_price: '', date: '', q: '', sort: 'rating', view: st.view }; syncForm(); apply(); openF(false); }));
    $('[data-near]', disc).addEventListener('click', (e) => {
      const b = e.currentTarget;
      if (!navigator.geolocation) { toast('Location is not available in this browser.'); return; }
      b.disabled = true;
      navigator.geolocation.getCurrentPosition((pos) => { user = { lat: pos.coords.latitude, lng: pos.coords.longitude }; st.sort = 'near'; syncForm(); apply(); b.disabled = false; toast('Sorted by distance. Distances are approximate, city to city.'); },
        () => { b.disabled = false; toast('No location shared. Pick a city instead.'); }, { timeout: 8000, maximumAge: 600000 });
    });
    // stylised map: abstract grid, city names, branded pins. Pins are approximate: a venue with known coordinates sits at
    // them, the others at their city's centre. Pins on one spot fan out around it in a sunflower, so a busy city stays a
    // tight cluster instead of a long column running into the next city. Positions are worked out once, from every venue,
    // so a filter never moves a pin. A city's name takes the first side of its cluster that no pin covers; a price tag
    // takes the first free side of its pin, and a tag with no free side shows on hover, focus or tap (the pin's label
    // always carries the price).
    const svg = $('.map__svg', disc); let mapBuilt = false;
    const proj = (lat, lng) => { if (lng < 120.95) return [52, 676]; return [((lng - 120.97) / 0.17) * 1000, ((14.71 - lat) / 0.33) * 720]; };
    const hit = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
    const inMap = (b) => b[0] >= 6 && b[1] >= 6 && b[0] + b[2] <= 994 && b[1] + b[3] <= 714;
    const at = {}; let names = [];
    function buildMap() {
      if (mapBuilt) return; mapBuilt = true;
      const g = $('.map__grid', svg); let s = '';
      for (let x = 0; x <= 1000; x += 50) s += `<line x1="${x}" y1="0" x2="${x}" y2="720"/>`;
      for (let y = 0; y <= 720; y += 50) s += `<line x1="0" y1="${y}" x2="1000" y2="${y}"/>`;
      g.innerHTML = s;
      // Nasugbu sits off the map: a dashed road and a pointer, only while it has a venue
      const far = pins.some((p) => p.city === 'Nasugbu');
      $('.map__roads', svg).innerHTML = '<path class="river" d="M80 300C220 290 300 330 380 300S520 250 600 280 760 330 1000 300"/>' + (far ? '<path d="M60 660 120 600" stroke-dasharray="6 10"/>' : '');
      const bases = [];
      pins.forEach((pn) => {
        const [bx, by] = proj(pn.lat, pn.lng);
        const k = bases.filter(([x, y]) => Math.abs(x - bx) < 30 && Math.abs(y - by) < 30).length; bases.push([bx, by]);
        const r = 26 * Math.sqrt(k), a = k * 2.39996; // the golden angle
        at[pn.slug] = [Math.min(975, Math.max(25, bx + r * Math.cos(a))), Math.min(696, Math.max(24, by + r * Math.sin(a)))];
      });
      const dots = pins.map((pn) => [at[pn.slug][0] - 14, at[pn.slug][1] - 14, 28, 28]);
      names = [];
      // a city is named only once a venue there has a pin; the name goes above its cluster, else below, right, left
      $('.map__labels', svg).innerHTML = [...new Set(pins.map((p) => p.city))].map((c) => {
        const own = pins.filter((p) => p.city === c).map((p) => at[p.slug]);
        const l = Math.min(...own.map((p) => p[0])) - 14, r = Math.max(...own.map((p) => p[0])) + 14;
        const t = Math.min(...own.map((p) => p[1])) - 14, b = Math.max(...own.map((p) => p[1])) + 14;
        const w = c.length * 11 + 6, cx = (l + r) / 2, cy = (t + b) / 2;
        const tries = [[cx - w / 2, t - 24, 'middle'], [cx - w / 2, b + 8, 'middle'], [r + 10, cy - 8, 'start'], [l - 10 - w, cy - 8, 'end'], [cx - w / 2, t - 56, 'middle'], [cx - w / 2, b + 40, 'middle']];
        const [x, y, anchor] = tries.find(([x, y]) => { const box = [x, y, w, 16]; return inMap(box) && !dots.some((d) => hit(box, d)) && !names.some((n) => hit(box, n)); }) || tries[0];
        names.push([x, y, w, 16]);
        return `<text x="${(anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x + w : x).toFixed(0)}" y="${(y + 13).toFixed(0)}" text-anchor="${anchor}">${esc(c)}</text>`;
      }).join('') + (far ? '<text x="40" y="580" style="fill:var(--aqua);font-size:11px">Batangas, south west</text>' : '');
    }
    const card = $('[data-map-card]', disc);
    function drawMap(shown) {
      buildMap();
      const slugs = new Set(shown.map((x) => x.dataset.slug));
      const vis = pins.filter((pn) => slugs.has(pn.slug));
      const tone = (t) => `var(--${t})`;
      const dots = vis.map((pn) => [at[pn.slug][0] - 12, at[pn.slug][1] - 12, 24, 24]); const tags = [];
      $('.map__pins', svg).innerHTML = vis.map((pn) => {
        const [x, y] = at[pn.slug]; const lbl = pesoI(pn.rate); const w = lbl.length * 9 + 18;
        const sides = [[16, -34], [16, -14], [-16 - w, -34], [-16 - w, -14], [16, 6], [-16 - w, 6]];
        const free = sides.find(([dx, dy]) => { const box = [x + dx, y + dy, w, 28]; return inMap(box) && !names.some((n) => hit(box, n)) && !dots.some((d) => hit(box, d)) && !tags.some((t) => hit(box, t)); });
        const [dx, dy] = free || sides[0]; if (free) tags.push([x + dx, y + dy, w, 28]);
        return `<g class="pin${free ? '' : ' pin--bare'}" style="--tone:${tone(pn.tone)}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" tabindex="0" role="button" aria-label="${esc(pn.name)}, ${lbl} an hour" data-pin="${pn.slug}"><circle class="pin__ring" r="18"/><circle class="pin__dot" r="10"/><g class="pin__tag" transform="translate(${dx} ${dy})"><rect width="${w}" height="28" rx="14"/><text x="10" y="19">${lbl}</text></g></g>`;
      }).join('');
      card.hidden = true;
    }
    // the pin under the pointer, or the one picked, comes to the front so its tag is never under a neighbour
    svg.addEventListener('pointerover', (e) => { const g = e.target.closest('.pin'); if (g && g.nextElementSibling) g.parentNode.appendChild(g); });
    function showPin(slug) {
      const pn = pins.find((x) => x.slug === slug); if (!pn) return;
      $$('.pin', svg).forEach((g) => g.classList.toggle('is-on', g.dataset.pin === slug));
      const on = $(`.pin[data-pin="${slug}"]`, svg);
      if (on && on.nextElementSibling) { const f = document.activeElement === on; on.parentNode.appendChild(on); if (f) on.focus({ preventScroll: true }); }
      card.innerHTML = `<b>${esc(pn.name)}</b><p>${esc(pn.city)} <span class="sep">/</span> ${pesoI(pn.rate)} / hr</p><div class="ctas"><a class="btn btn--accent btn--sm" href="${esc(pn.href)}"><span>Book Now</span></a><a class="btn btn--ghost btn--sm" href="${esc(pn.page)}"><span>View Court</span></a></div>`;
      card.hidden = false;
    }
    svg.addEventListener('click', (e) => { const g = e.target.closest('.pin'); if (g) showPin(g.dataset.pin); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('.pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showPin(g.dataset.pin); } });
    syncForm(); apply(false);
  }

  // ================================================================ BOOKING
  $$('[data-book]').forEach((el) => {
    const B = JSON.parse(el.dataset.book); const mode = el.dataset.mode;
    const today = todayISO();
    const openSet = new Set(B.open), fullSet = new Set(B.full || []);
    const st = { date: null, court: B.courts[0] && B.courts[0].id, picks: {}, total: 0 };
    const rail = $('[data-rail]', el), cal = $('[data-cal]', el), calGrid = $('[data-cal-grid]', el), calTitle = $('[data-cal-title]', el), courtsBox = $('[data-courts]', el), slotsBox = $('[data-slots]', el);
    const steps = $$('[data-steps] li', el), sum = $('[data-sum]', el), go = $('[data-continue]', el);
    const pay = $('[data-pay]', el), done = $('[data-done]', el);
    let calMonth = null;
    const setStep = (n) => steps.forEach((s, i) => { s.classList.toggle('is-on', i === n - 1); s.classList.toggle('is-done', i < n - 1); });
    const status = (iso) => (iso < today ? 'past' : openSet.has(iso) ? 'open' : fullSet.has(iso) ? 'full' : 'none');
    const firstOpen = () => B.open.find((x) => x >= today);
    // date rail: the next 21 days
    const days = Array.from({ length: 21 }, (_, i) => addDays(today, i));
    rail.innerHTML = days.map((iso, i) => { const s = status(iso); const ok = s === 'open'; return `<button class="dpill${i === 0 ? ' is-today' : ''}${ok ? '' : ' is-full'}" type="button" role="radio" aria-checked="false" data-date="${iso}"${ok ? '' : ' aria-disabled="true"'} aria-label="${fmt(iso, { weekday: 'long', day: 'numeric', month: 'long' })}, ${ok ? 'slots available' : 'no slots'}"><small>${fmt(iso, { weekday: 'short' })}</small><b>${fmt(iso, { day: 'numeric' })}</b><small>${fmt(iso, { month: 'short' })}</small><i></i></button>`; }).join('');
    rail.addEventListener('click', (e) => { const b = e.target.closest('.dpill'); if (!b) return; if (b.getAttribute('aria-disabled') === 'true') { toast('No slots that day. Orange days are open.'); return; } pickDate(b.dataset.date, true); });
    rail.addEventListener('keydown', (e) => { if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return; e.preventDefault(); const bs = $$('.dpill:not([aria-disabled])', rail); const i = bs.indexOf(d.activeElement); const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; if (n) { n.focus(); pickDate(n.dataset.date, true); } });
    // month calendar
    const calBtn = $('[data-cal-toggle]', el);
    function drawCal() {
      const [y, m] = calMonth.split('-').map(Number);
      const first = new Date(Date.UTC(y, m - 1, 1, 4)); const dow = first.getUTCDay(); const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
      calTitle.textContent = first.toLocaleDateString('en-PH', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      let h = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((x) => `<span class="cal__dow">${x}</span>`).join('');
      for (let i = 0; i < dow; i++) h += '<span></span>';
      for (let dd = 1; dd <= n; dd++) {
        const iso = `${calMonth}-${String(dd).padStart(2, '0')}`; const s = status(iso);
        h += s === 'open' ? `<button class="cal__d" type="button" data-date="${iso}" aria-pressed="${iso === st.date}" aria-label="${fmt(iso, { day: 'numeric', month: 'long' })}, slots available">${dd}</button>` : `<span class="cal__d${s === 'full' ? ' is-full' : ''}" aria-label="${fmt(iso, { day: 'numeric', month: 'long' })}, ${s === 'full' ? 'fully booked' : 'no slots'}">${dd}</span>`;
      }
      calGrid.innerHTML = h;
    }
    calGrid.addEventListener('click', (e) => { const b = e.target.closest('button.cal__d'); if (b) pickDate(b.dataset.date, true); });
    $('[data-cal-prev]', el).addEventListener('click', () => { const [y, m] = calMonth.split('-').map(Number); const t = new Date(Date.UTC(y, m - 2, 1)); calMonth = t.toISOString().slice(0, 7); drawCal(); });
    $('[data-cal-next]', el).addEventListener('click', () => { const [y, m] = calMonth.split('-').map(Number); const t = new Date(Date.UTC(y, m, 1)); calMonth = t.toISOString().slice(0, 7); drawCal(); });
    const setCal = (open) => { cal.hidden = !open; calBtn.setAttribute('aria-expanded', String(open)); if (open) drawCal(); };
    calBtn.addEventListener('click', () => setCal(cal.hidden));
    // courts + slots
    // an hour's price on the picked date: a day band first (a weekend, a public holiday, a happy hour), then the
    // hour's own rate. Band windows may run past midnight (from 16 until 4).
    const inWin = (h, f = 0, u = 24) => (f <= u ? h >= f && h < u : h >= f || h < u);
    const rateOf = (h) => {
      const d = st.date; const wd = d ? new Date(`${d}T12:00:00+08:00`).getUTCDay() : -1; const hol = !!d && (B.holidays || []).includes(d);
      const b = d ? (B.bands || []).find((x) => ((x.days || []).includes(wd) || (x.hol && hol)) && inWin(h, x.from, x.until)) : null;
      if (b) return { rate: b.rate, label: hol && b.hol ? 'Holiday' : b.label, band: true };
      return (B.rates && B.rates[h]) ? B.rates[h] : { rate: B.rate, label: 'Standard' };
    };
    // fees: Served's service fee (5%, at least B.svc) and a payment fee grossed up so that PayMongo's cut and the VAT on
    // it are covered in full (the same sums as src/pages.mjs), rounded up to the peso so it never falls short
    const svcOf = (sub) => (sub > 0 ? Math.max(B.svc || 0, Math.round(sub * B.fee * 100) / 100) : 0);
    const payOf = (base, k) => {
      const m = (B.pay || {})[k]; if (!m || !(base > 0)) return 0;
      const V = B.vat || 1; let T = (base + V * (m.k || 0)) / (1 - V * m.p);
      if (m.min && m.p * T < m.min) T = base + V * m.min;
      return Math.ceil(T - base - 1e-9);
    };
    const method = () => { const r = $('input[name="paym"]:checked', el); return r ? r.value : Object.keys(B.pay || {})[0]; };
    // booked hours come off the board, so the same court hour cannot be sold twice. This preview has no server, so it
    // reads the bookings kept in this browser; on Served the server holds an hour from the moment a player starts to pay.
    const booked = (date, courtId) => {
      const c = B.courts.find((x) => x.id === courtId); if (!c || !date) return [];
      let all = []; try { all = JSON.parse(localStorage.getItem('srv.bookings') || '[]') || []; } catch (e) { all = []; }
      return all.filter((b) => b && b.slug === B.slug && b.date === date && b.status !== 'cancelled')
        .flatMap((b) => (b.lines || []).filter((l) => l.court === c.name).flatMap((l) => l.hours || []));
    };
    const takenOn = (date, courtId) => [...((B.taken[date] && B.taken[date][courtId]) || []), ...booked(date, courtId)];
    // the venue's court lines, drawn server side; a venue with more than one sport has a drawing per sport (court.sport)
    const tpls = {}; $$('[data-court-tpl]').forEach((t, i) => { tpls[t.dataset.sport || ''] = t.innerHTML; if (!i) tpls[''] = t.innerHTML; });
    function drawCourts() {
      courtsBox.innerHTML = B.courts.map((c) => { const n = (st.picks[c.id] || new Set()).size; return `<button class="cpk" type="button" role="radio" aria-checked="${c.id === st.court}" data-court="${c.id}" aria-label="${esc(c.name)}${n ? `, ${n} hour${n > 1 ? 's' : ''} picked` : ''}">${tpls[c.sport] || tpls['']}<b>${esc(c.name.replace(/^Court\s*/i, ''))}</b>${n ? `<span class="cpk__n">${n}</span>` : ''}</button>`; }).join('');
    }
    courtsBox.addEventListener('click', (e) => { const b = e.target.closest('.cpk'); if (!b) return; st.court = b.dataset.court; drawCourts(); drawSlots(); });
    // whole day: every open hour left on the picked court that day (taken and past hours are skipped)
    const wd = $('[data-wholeday]', el);
    const freeHours = () => { if (!st.date) return []; const taken = takenOn(st.date, st.court); const nowH = st.date === today ? nowHour() : -1; return B.hours.filter((h) => !taken.includes(h) && h > nowH); };
    const syncWD = () => {
      if (!wd) return; const free = freeHours(); const mine = st.picks[st.court] || new Set(); const full = free.length > 0 && free.every((h) => mine.has(h));
      wd.setAttribute('aria-pressed', String(full)); $('span', wd).textContent = full ? 'Clear this court' : 'Whole day on this court'; wd.disabled = !st.date || free.length === 0;
    };
    if (wd) wd.addEventListener('click', () => {
      if (!st.date) { toast('Choose a date first.'); return; }
      const free = freeHours(); if (!free.length) { toast('No open hours left on this court that day.'); return; }
      const set = st.picks[st.court] || (st.picks[st.court] = new Set());
      if (free.every((h) => set.has(h))) { set.clear(); toast('Cleared this court.'); }
      else { free.forEach((h) => set.add(h)); const gone = B.hours.length - free.length; toast(`Whole day: ${free.length} hours on this court${gone ? `, ${gone} already taken or past` : ''}.`); }
      drawCourts(); drawSlots(); paintSum();
    });
    function drawSlots() {
      if (!st.date) { slotsBox.innerHTML = '<p class="slots__empty">Choose a date to see times.</p>'; syncWD(); return; }
      const taken = takenOn(st.date, st.court);
      const mine = st.picks[st.court] || new Set();
      const nowH = st.date === today ? nowHour() : -1;
      slotsBox.innerHTML = B.hours.map((h) => {
        const r = rateOf(h); const off = taken.includes(h) || h <= nowH; const eve = r.label !== 'Standard' && !r.band; // the moon is for evening rates; a day band names itself
        return `<button class="slot${eve ? ' is-eve' : ''}" type="button" data-h="${h}" aria-pressed="${mine.has(h)}"${off ? ' disabled' : ''} aria-label="${hh(h)} to ${hh(h + 1)}, ${pesoI(r.rate)}, ${r.label}${off ? ', taken' : ''}"><b>${hh(h)}</b><span class="slot__to">to ${hh(h + 1)}</span><small>${eve ? '<svg class="ico" aria-hidden="true"><use href="#i-moon"/></svg>' : ''}${pesoI(r.rate)} <span class="sep">/</span> ${r.label}</small></button>`;
      }).join('');
      syncWD();
    }
    slotsBox.addEventListener('click', (e) => {
      const b = e.target.closest('.slot'); if (!b || b.disabled) return;
      const h = +b.dataset.h; const set = st.picks[st.court] || (st.picks[st.court] = new Set());
      if (set.has(h)) set.delete(h); else { if (B.max && set.size >= B.max) { b.classList.remove('is-max'); void b.offsetWidth; b.classList.add('is-max'); toast(`Up to ${B.max} hours on a court. Pick another court to add more.`); return; } set.add(h); }
      b.setAttribute('aria-pressed', String(set.has(h)));
      drawCourts(); paintSum(); syncWD();
    });
    // summary
    const out = (k) => $(`[data-sum-${k}]`, el);
    function lines() { const L = []; B.courts.forEach((c) => { const s = st.picks[c.id]; if (s && s.size) L.push({ court: c.name, hours: [...s].sort((a, b) => a - b) }); }); return L; }
    function animNum(node, from, to) {
      if (RM) { node.textContent = peso(to); return; }
      const t0 = performance.now(); const step = (t) => { const p = Math.min(1, (t - t0) / 420); const e = 1 - Math.pow(1 - p, 3); node.textContent = peso(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
    }
    function paintSum() {
      const L = lines(); const hours = L.reduce((n, l) => n + l.hours.length, 0);
      const sub = L.reduce((n, l) => n + l.hours.reduce((m, h) => m + rateOf(h).rate, 0), 0);
      const fee = svcOf(sub); const base = sub + fee;
      const fees = Object.keys(B.pay || {}).map((k) => payOf(base, k)); const lo = fees.length ? Math.min(...fees) : 0;
      const total = base + lo; // the lowest payment fee until the player picks how to pay
      const pfo = out('payfee'); if (pfo) pfo.textContent = hours ? 'from ' + peso(lo) : peso(0);
      const tl = out('total-l'); if (tl) tl.textContent = hours ? 'Total from' : 'Total';
      out('date').textContent = st.date ? fmt(st.date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : 'Select a date';
      out('picks').innerHTML = L.length ? L.map((l) => `<span>${esc(l.court)}: ${l.hours.map((h) => hh(h)).join(', ')}</span>`).join('') : 'Select a time';
      out('hrs').textContent = `${hours} hour${hours === 1 ? '' : 's'}`; out('hours').textContent = `${hours} hour${hours === 1 ? '' : 's'}`;
      out('sub').textContent = peso(sub); out('fee').textContent = peso(fee);
      animNum(out('total'), st.total, total); animNum(out('total-mini'), st.total, total);
      st.total = total; st.sub = sub; st.fee = fee; st.base = base; st.hours = hours;
      go.disabled = hours === 0;
      setStep(hours ? 2 : st.date ? 2 : 1);
    }
    const sumT = $('[data-sum-toggle]', el);
    sumT.addEventListener('click', () => { const o = !sum.classList.contains('is-open'); sum.classList.toggle('is-open', o); sumT.setAttribute('aria-expanded', String(o)); });
    function pickDate(iso, user) {
      st.date = iso;
      $$('.dpill', rail).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.date === iso)));
      const sel = $(`.dpill[data-date="${iso}"]`, rail); if (sel && user) sel.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      calMonth = iso.slice(0, 7); if (!cal.hidden) drawCal();
      drawCourts(); drawSlots(); paintSum();
      const selD = $('[data-sel-date]'); if (selD) selD.textContent = fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' });
      if (mode === 'slots') history.replaceState(null, '', location.pathname + '?date=' + iso);
    }
    // payment + confirmation (preview only: nothing is charged or booked)
    const trap = (box) => { const f = $$('button, [href], input', box).filter((x) => !x.disabled); return f; };
    function openSheet(sh) { sh.hidden = false; evalBar(); const f = trap(sh); if (f[0]) f[0].focus(); }
    function closeSheet(sh) { sh.hidden = true; evalBar(); }
    // booking needs an account: a guest is asked to register or sign in, and their picks wait for them
    const acct = () => (W.__srv.acct ? W.__srv.acct.me() : null);
    const siteBase = new URL(root.dataset.root || './', d.baseURI).pathname;
    const here = location.pathname.startsWith(siteBase) ? location.pathname.slice(siteBase.length) : '';
    function holdPicks() { ss.set('srv.pending', JSON.stringify({ path: location.pathname, date: st.date, court: st.court, picks: Object.fromEntries(Object.entries(st.picks).map(([k, s]) => [k, [...s]])) })); }
    let gateEl = null;
    function gate() {
      if (gateEl) return gateEl;
      const R = root.dataset.root || './'; const next = encodeURIComponent(here);
      gateEl = d.createElement('div'); gateEl.className = 'sheet'; gateEl.hidden = true;
      gateEl.setAttribute('role', 'dialog'); gateEl.setAttribute('aria-modal', 'true'); gateEl.setAttribute('aria-labelledby', 'gate-h');
      gateEl.innerHTML = `<div class="sheet__in board gate"><button class="iconbtn sheet__x" type="button" data-gate-close aria-label="Close"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button><p class="kicker"><span class="kicker__ball" aria-hidden="true"></span>One quick step</p><h2 class="d3" id="gate-h">How would you like to book?</h2><p class="gate__p">Sign in or create a free account to keep your bookings in one place. Or book as a guest with your name, mobile number and email. Your date and times are kept either way.</p><div class="ctas"><a class="btn btn--accent" href="${R}sign-up/?next=${next}"><span>Sign up</span><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="btn btn--ghost" href="${R}sign-in/?next=${next}"><span>Sign in</span></a></div><p class="gate__or"><span>or book as a guest</span></p><form class="gate__guest" data-guest novalidate><div class="cform__row"><label class="field"><span class="field__l">Full name</span><input name="gname" required maxlength="60" autocomplete="name"></label><label class="field"><span class="field__l">Mobile number</span><input name="gphone" type="tel" required pattern="[0-9+ \\(\\)]{7,16}" maxlength="16" autocomplete="tel" placeholder="09XX XXX XXXX"></label></div><label class="field"><span class="field__l">Email for your booking</span><input name="gemail" type="email" required maxlength="80" autocomplete="email"></label><button class="btn btn--line btn--block" type="submit"><span>Continue as guest</span><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button></form><p class="demo-note"><svg class="ico" aria-hidden="true"><use href="#i-info"/></svg>Preview: accounts and bookings live in this browser only.</p></div>`;
      el.appendChild(gateEl);
      $('[data-gate-close]', gateEl).addEventListener('click', () => { closeSheet(gateEl); go.focus(); });
      gateEl.addEventListener('click', (e) => { if (e.target === gateEl) closeSheet(gateEl); });
      $$('a', gateEl).forEach((a) => a.addEventListener('click', holdPicks));
      const gf = $('[data-guest]', gateEl);
      gf.addEventListener('submit', (e) => {
        e.preventDefault(); if (!gf.checkValidity()) { gf.reportValidity(); return; }
        ss.set('srv.guest', JSON.stringify({ name: gf.elements.gname.value.trim(), email: gf.elements.gemail.value.trim().toLowerCase(), phone: gf.elements.gphone.value.trim() }));
        closeSheet(gateEl); go.click();
      });
      return gateEl;
    }
    // a guest's details last for this visit, so a second booking does not ask again
    const guest = () => { try { return JSON.parse(ss.get('srv.guest') || 'null'); } catch (e) { return null; } };
    // after a booking: another time at the same venue (a fresh board), never out to other courts
    const again = $('[data-again]', el);
    if (again) again.addEventListener('click', (e) => { e.preventDefault(); const to = new URL(B.links.availability, location.href); if (to.pathname === location.pathname && to.search === location.search) location.reload(); else location.href = to.href; });
    // back from signing in: restore the held picks and go straight to payment (after the accounts script loads)
    setTimeout(() => {
      let pend = null; try { pend = JSON.parse(ss.get('srv.pending') || 'null'); } catch (e) { pend = null; }
      if (!pend || pend.path !== location.pathname || !acct()) return;
      ss.set('srv.pending', '');
      pickDate(pend.date, false);
      st.picks = {}; Object.entries(pend.picks || {}).forEach(([k, hs]) => { st.picks[k] = new Set(hs); });
      if (pend.court) st.court = pend.court;
      drawCourts(); drawSlots(); paintSum();
      if (!go.disabled) { toast('You are in. Your picks are ready to pay.'); go.click(); }
    }, 0);
    // a court owner books as a player: from the owner view they are offered a one-tap switch
    let swEl = null;
    function switchGate() {
      if (swEl) return swEl;
      swEl = d.createElement('div'); swEl.className = 'sheet'; swEl.hidden = true;
      swEl.setAttribute('role', 'dialog'); swEl.setAttribute('aria-modal', 'true'); swEl.setAttribute('aria-labelledby', 'sw-h');
      swEl.innerHTML = `<div class="sheet__in board gate"><button class="iconbtn sheet__x" type="button" data-sw-close aria-label="Close"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button><p class="kicker"><span class="kicker__ball" aria-hidden="true"></span>You are in your owner view</p><h2 class="d3" id="sw-h">Switch to player to book</h2><p class="gate__p">Court owners book as players. Switch to your player view to finish this booking. Your court page stays as it is, and you can switch back any time from your account.</p><div class="ctas"><button class="btn btn--accent" type="button" data-sw-go><span>Switch to player and continue</span><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button><button class="btn btn--ghost" type="button" data-sw-close><span>Not now</span></button></div></div>`;
      el.appendChild(swEl);
      $$('[data-sw-close]', swEl).forEach((b) => b.addEventListener('click', () => { closeSheet(swEl); go.focus(); }));
      swEl.addEventListener('click', (e) => { if (e.target === swEl) closeSheet(swEl); });
      $('[data-sw-go]', swEl).addEventListener('click', () => { W.__srv.acct.setMode('player'); closeSheet(swEl); toast('Switched to player. Switch back any time from your account.'); go.click(); });
      return swEl;
    }
    go.addEventListener('click', () => {
      const who = acct(); const g = who ? null : guest();
      if (!who && !g) { holdPicks(); openSheet(gate()); return; }
      if (who && who.role === 'owner' && (who.mode || 'owner') === 'owner') { openSheet(switchGate()); return; }
      const L = lines(); const by = who ? `${esc(who.first)} ${esc(who.last)}` : `${esc(g.name)} (guest)`;
      st.payHead = `<div class="row"><span>${esc(B.name)}</span><b>${fmt(st.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b></div>${L.map((l) => `<div class="row"><span>${esc(l.court)}</span><span>${l.hours.map((h) => hh(h)).join(', ')}</span></div>`).join('')}<div class="row"><span>Booked by</span><span>${by}</span></div>`;
      payPaint();
      setStep(3); openSheet(pay);
    });
    // the payment step: every method shows its own payment fee and total, and the summary follows the one picked
    function payPaint() {
      const k = method(); const pf = payOf(st.base, k); st.method = k; st.payFee = pf; st.paid = st.base + pf;
      $('[data-pay-sum]', el).innerHTML = `${st.payHead || ''}<div class="row"><span>Subtotal</span><span>${peso(st.sub)}</span></div><div class="row"><span>Service fee (5%, at least ${peso(B.svc || 0)})</span><span>${peso(st.fee)}</span></div><div class="row"><span>Payment fee (${esc((B.pay[k] || {}).name || k)})</span><span>${peso(pf)}</span></div><div class="row t"><span>Total</span><b>${peso(st.paid)}</b></div>`;
      $('[data-pay-label]', el).textContent = 'Pay ' + peso(st.paid);
      $$('[data-paym-fee]', el).forEach((s) => { const f = payOf(st.base, s.dataset.paymFee); s.textContent = `+${peso(f)} · ${peso(st.base + f)}`; });
    }
    $$('input[name="paym"]', el).forEach((r) => r.addEventListener('change', payPaint));
    $('[data-pay-close]', el).addEventListener('click', () => { closeSheet(pay); setStep(2); go.focus(); });
    $('[data-pay-go]', el).addEventListener('click', (e) => {
      // a last check before the booking is made: an hour booked meanwhile (another tab, another player) is never sold twice
      const clash = lines().flatMap((l) => { const c = B.courts.find((x) => x.name === l.court); const gone = c ? booked(st.date, c.id) : []; return c ? l.hours.filter((h) => gone.includes(h)).map((h) => [c.id, h]) : []; });
      if (clash.length) {
        clash.forEach(([id, h]) => { if (st.picks[id]) st.picks[id].delete(h); });
        closeSheet(pay); setStep(2); drawCourts(); drawSlots(); paintSum();
        toast('One of those hours was just booked, so it came off your booking. Check your times and continue.');
        return;
      }
      const b = e.currentTarget; b.classList.add('is-busy');
      setTimeout(() => {
        b.classList.remove('is-busy'); closeSheet(pay);
        const L = lines(); const mName = (B.pay[st.method] || {}).name || '';
        $('[data-ticket]', el).innerHTML = `<div class="row"><span>Venue</span><b>${esc(B.name)}</b></div><div class="row"><span>Date</span><b>${fmt(st.date, { weekday: 'long', day: 'numeric', month: 'long' })}</b></div>${L.map((l) => `<div class="row"><span>${esc(l.court)}</span><b>${l.hours.map((h) => hh(h)).join(', ')}</b></div>`).join('')}<div class="row"><span>Court price</span><b>${peso(st.sub)}</b></div><div class="row"><span>Service fee</span><b>${peso(st.fee)}</b></div><div class="row"><span>Payment fee (${esc(mName)})</span><b>${peso(st.payFee)}</b></div><div class="row"><span>Paid with</span><b>${esc(mName)}</b></div><div class="row t"><span>Total</span><b>${peso(st.paid)}</b></div>`;
        steps.forEach((s) => { s.classList.add('is-done'); s.classList.remove('is-on'); }); steps[3].classList.add('is-on'); steps[3].classList.remove('is-done');
        const ref = W.__srv.acct ? W.__srv.acct.addBooking({ venue: B.name, slug: B.slug, address: B.address, date: st.date, lines: L, sub: st.sub, fee: st.fee, payFee: st.payFee, method: st.method, total: st.paid, paidWith: mName }) : null;
        const g = acct() ? null : guest(); const tk = $('[data-ticket]', el);
        if (ref) tk.insertAdjacentHTML('afterbegin', `<div class="row"><span>Reference</span><b>${esc(ref)}</b></div>`);
        // a guest keeps the reference; registering with the same email later brings the booking into the account
        const mine = $('a[href$="account/"]', done);
        if (g) {
          tk.insertAdjacentHTML('beforeend', `<div class="row"><span>Guest</span><b>${esc(g.name)}, ${esc(g.phone)}</b></div>`);
          if (mine) { mine.href = `${root.dataset.root || './'}sign-up/?email=${encodeURIComponent(g.email)}&next=account/`; $('span', mine).textContent = 'Save it to an account'; }
        } else if (mine) { mine.href = `${root.dataset.root || './'}account/`; $('span', mine).textContent = 'My bookings'; }
        openSheet(done);
      }, RM ? 50 : 1300);
    });
    done.addEventListener('click', (e) => { if (e.target === done) closeSheet(done); });
    pay.addEventListener('click', (e) => { if (e.target === pay) { closeSheet(pay); setStep(2); } });
    d.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!pay.hidden) { closeSheet(pay); setStep(2); go.focus(); } else if (!done.hidden) closeSheet(done); });
    $('[data-ics]', el).addEventListener('click', () => {
      const L = lines(); const ds = st.date.replace(/-/g, ''); const ev = [];
      L.forEach((l) => { let s = l.hours[0], p = s; const flush = (a, b) => ev.push(`BEGIN:VEVENT\r\nUID:${ds}-${a}-${l.court.replace(/\s/g, '')}@served-preview\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z\r\nDTSTART;TZID=Asia/Manila:${ds}T${String(a).padStart(2, '0')}0000\r\nDTEND;TZID=Asia/Manila:${ds}T${String(b + 1).padStart(2, '0')}0000\r\nSUMMARY:${B.name}, ${l.court}\r\nLOCATION:${B.address}\r\nDESCRIPTION:Preview booking made on the Served. design concept. Not a real reservation.\r\nEND:VEVENT`);
        l.hours.slice(1).forEach((h) => { if (h === p + 1) p = h; else { flush(s, p); s = p = h; } }); flush(s, p); });
      const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Served preview//EN\r\n${ev.join('\r\n')}\r\nEND:VCALENDAR`;
      const a = d.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `served-${B.slug}-${st.date}.ics`; d.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    if ('IntersectionObserver' in W) new IntersectionObserver((en) => { const on = en[0].isIntersecting; el.classList.toggle('is-active', on); root.classList.toggle('book-active', on); }, { rootMargin: '0px 0px -35% 0px' }).observe(el);
    else el.classList.add('is-active');
    // start
    const want = new URLSearchParams(location.search).get('date');
    const start = want && status(want) === 'open' ? want : firstOpen();
    calMonth = (start || today).slice(0, 7);
    if (mode === 'availability') setCal(true);
    if (start) pickDate(start, false); else { calMonth = today.slice(0, 7); paintSum(); }
    if (mode === 'slots' && want) setTimeout(() => { const t = $('[data-blk="time"]', el); if (t) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }, 600);
  });
})();

/* Served. accounts, bookings and the court owner studio. This preview has no server, so everything lives in
   the visitor's own browser: accounts and bookings in localStorage (passwords salted and hashed with SHA-256,
   never stored as typed), an owner's page settings in localStorage and their photos in IndexedDB. */
(() => {
  'use strict';
  const S = window.__srv; if (!S || typeof S !== 'object') return;
  const { $, $$, esc, toast, fmt, peso, hh } = S;
  const d = document, W = window, root = d.documentElement;
  const R = root.dataset.root || './';
  const LS = {
    get(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('This browser is not keeping data right now (private mode or storage full).'); return false; } },
  };
  const qs = new URLSearchParams(location.search);

  // ---------------------------------------------------------------- accounts
  const users = () => LS.get('srv.users', []);
  const me = () => { const e = LS.get('srv.session', null); return e ? users().find((u) => u.email === e) || null : null; };
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const hashPw = async (pw, salt) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${pw}`)));
  // a court owner has two views: the owner view (their court page studio) and the player view (book and see bookings)
  const ownerView = (u) => u.role === 'owner' && (u.mode || 'owner') === 'owner';
  const landing = (u) => (ownerView(u) ? 'owner/' : 'account/');
  const listings = () => LS.get('srv.listings', []);
  const courtHref = (slug) => (String(slug).startsWith('listing-') ? `${R}courts/listing/?id=${encodeURIComponent(slug.slice(8))}` : `${R}courts/${slug}/`);
  // a listing's own address, served.ph/<handle>. This preview has no server, so /<handle>/ is answered by 404.html,
  // which forwards to the listing kept in this browser; a listing made before addresses existed keeps its ?id= link.
  const pageHref = (l) => (l && l.handle ? `${R}${l.handle}/` : `${R}courts/listing/?id=${encodeURIComponent(l ? l.id : '')}`);
  const addrOf = (l) => (l && l.handle ? `served.ph/${l.handle}` : '');
  // only a path inside this site, never another origin
  const safeNext = () => { const n = qs.get('next') || ''; return /^[a-z0-9][a-z0-9/_\-.?=&]*$/i.test(n) && !n.includes('..') && !n.includes('//') ? n : ''; };
  const goOn = (u) => { location.href = R + (safeNext() || landing(u)); };
  const signOut = () => { LS.set('srv.session', null); toast('Signed out.'); };
  const setMode = (mode) => { const u = me(); if (!u || u.role !== 'owner') return; LS.set('srv.users', users().map((x) => (x.email === u.email ? { ...x, mode } : x))); };
  // a booking belongs to the signed-in account, or to a guest's email (registering with that email later claims it)
  function addBooking(b) {
    const u = me(); let g = null;
    if (!u) { try { g = JSON.parse(sessionStorage.getItem('srv.guest') || 'null'); } catch (e) { g = null; } }
    if (!u && !g) return null;
    const all = LS.get('srv.bookings', []);
    const id = 'SV-' + Date.now().toString(36).toUpperCase().slice(-6);
    all.unshift({ ...b, id, email: u ? u.email : g.email, guest: !u, ...(g ? { guestName: g.name, guestPhone: g.phone } : {}), status: 'confirmed', created: new Date().toISOString() });
    LS.set('srv.bookings', all);
    return id;
  }
  S.acct = { me, addBooking, signOut, setMode };

  // form messages: one alert line per form, read out when it changes
  function say(form, html) {
    let p = $('.form-err', form);
    if (!p) {
      p = d.createElement('p'); p.className = 'form-err'; p.setAttribute('role', 'alert');
      const btn = $('button[type="submit"]', form); let at = btn; while (at && at.parentElement !== form) at = at.parentElement; // the button, or the row it sits in
      form.insertBefore(p, at || null);
    }
    p.innerHTML = html; p.hidden = !html;
  }
  const field = (f, n) => (f.elements[n] ? f.elements[n].value.trim() : '');

  const fIn = $('form[data-auth="signin"]');
  if (fIn) {
    fIn.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!fIn.checkValidity()) { fIn.reportValidity(); return; }
      if (!W.isSecureContext || !crypto.subtle) { say(fIn, 'Signing in needs a secure (https) page.'); return; }
      const id = field(fIn, 'email').toLowerCase();
      const u = users().find((x) => x.email === id || (x.username || '').toLowerCase() === id);
      const next = safeNext() ? `?next=${encodeURIComponent(safeNext())}` : '';
      if (!u) { say(fIn, `No account with that email or username in this browser yet. <a href="${R}sign-up/${next}">Create one</a>, it takes a minute.`); return; }
      if (u.hash !== await hashPw(fIn.elements.password.value, u.salt)) { say(fIn, 'That password does not match. Try again.'); return; }
      LS.set('srv.session', u.email);
      toast(`Welcome back, ${u.first}.`);
      goOn(u);
    });
  }

  const fUp = $('form[data-auth="register"]');
  if (fUp) {
    if (qs.get('email') && fUp.elements.email) fUp.elements.email.value = qs.get('email'); // a guest saving their booking to an account
    fUp.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!fUp.checkValidity()) { fUp.reportValidity(); return; }
      if (!W.isSecureContext || !crypto.subtle) { say(fUp, 'Registering needs a secure (https) page.'); return; }
      const email = field(fUp, 'email').toLowerCase(), username = field(fUp, 'username');
      const pw = fUp.elements.password.value, pw2 = fUp.elements.password_confirm.value;
      if (pw.length < 6) { say(fUp, 'Use at least 6 characters for your password.'); return; }
      if (pw !== pw2) { say(fUp, 'The two passwords do not match.'); return; }
      const all = users();
      if (all.some((x) => x.email === email)) { say(fUp, `An account with this email already exists in this browser. <a href="${R}sign-in/">Sign in</a> instead.`); return; }
      if (all.some((x) => (x.username || '').toLowerCase() === username.toLowerCase())) { say(fUp, 'That username is taken in this browser. Try another.'); return; }
      const role = ($('input[name="role"]:checked', fUp) || {}).value === 'owner' ? 'owner' : 'player';
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const u = { email, username, first: field(fUp, 'first_name'), last: field(fUp, 'last_name'), phone: field(fUp, 'phone'), role, salt, hash: await hashPw(pw, salt), created: new Date().toISOString() };
      if (!LS.set('srv.users', [...all, u])) return;
      LS.set('srv.session', u.email);
      toast(role === 'owner' ? `Welcome, ${u.first}. Set up your court page.` : `Welcome to Served, ${u.first}. Book any listed court.`);
      goOn(u);
    });
  }

  // header and drawer: once signed in, the account link greets and leads to the right home
  const who = me();
  if (who) $$('[data-acct]').forEach((a) => { a.href = R + landing(who); const s = $('span', a); if (s) s.textContent = who.first ? `Hi, ${who.first}` : 'My account'; });

  // ---------------------------------------------------------------- my account
  const view = $('[data-acct-view]');
  if (view) {
    const startOf = (b) => new Date(`${b.date}T${String(Math.min(...b.lines.flatMap((l) => l.hours))).padStart(2, '0')}:00:00+08:00`);
    const draw = () => {
      const u = me();
      if (!u) {
        view.innerHTML = `<div class="acct__empty board"><h2 class="d3">Sign in to see your bookings</h2><p>Bookings made in this browser show here once you are signed in.</p><div class="ctas"><a class="btn btn--accent" href="${R}sign-in/?next=account/"><span>Sign in</span></a><a class="btn btn--ghost" href="${R}sign-up/?next=account/"><span>Create an account</span></a></div></div>`;
        return;
      }
      const mine = LS.get('srv.bookings', []).filter((b) => b.email === u.email);
      const card = (b) => {
        const when = startOf(b); const past = when < new Date(); const late = when - new Date() < 864e5;
        const st = b.status === 'cancelled' ? '<span class="bk__st is-off">Cancelled</span>' : past ? '<span class="bk__st is-past">Played</span>' : '<span class="bk__st">Confirmed</span>';
        return `<article class="bk board"><div class="bk__main"><p class="bk__ref">Ref ${esc(b.id)}</p><h3 class="bk__v">${esc(b.venue)}</h3><p class="bk__d">${fmt(b.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p><ul class="bk__l">${b.lines.map((l) => `<li><b>${esc(l.court)}</b>${l.hours.map((h) => hh(h)).join(', ')}</li>`).join('')}</ul></div><div class="bk__side"><b class="bk__t">${peso(b.total)}</b>${st}${b.status !== 'cancelled' && !past ? `<button class="btn btn--line btn--sm" type="button" data-cancel="${esc(b.id)}" data-late="${late ? 1 : 0}"><span>Cancel booking</span></button>` : ''}<a class="link" href="${courtHref(b.slug)}">View court</a></div></article>`;
      };
      const myListings = () => {
        const mineL = listings().filter((l) => l.owner === u.email);
        return `<h2 class="d3">Your listings</h2>${mineL.length ? mineL.map((l) => `<article class="bk board"><div class="bk__main"><p class="bk__ref">${esc(l.sport)} <span class="sep">/</span> ${esc(l.city)}</p><h3 class="bk__v">${esc(l.name)}</h3><p class="bk__d">${esc(l.address)}</p>${l.handle ? `<p class="bk__d bk__addr">${esc(addrOf(l))}</p>` : ''}<ul class="bk__l"><li><b>${l.courts} court${l.courts > 1 ? 's' : ''}</b>${S.pesoI(l.rate)} an hour</li></ul></div><div class="bk__side"><a class="btn btn--accent btn--sm" href="${pageHref(l)}"><span>View page</span></a><a class="btn btn--line btn--sm" href="${R}owner/list/?id=${encodeURIComponent(l.id)}"><span>Edit listing</span></a><button class="btn btn--line btn--sm" type="button" data-list-del="${esc(l.id)}"><span>Remove</span></button></div></article>`).join('') : `<div class="acct__empty board"><p>No listings yet. List your venue and it gets its own page that players can book.</p><a class="btn btn--accent" href="${R}owner/list/"><span>List a venue</span></a></div>`}`;
      };
      view.innerHTML = `<div class="acct__grid"><aside class="acct__me board"><span class="acct__av" aria-hidden="true">${esc((u.first || u.email)[0].toUpperCase())}</span><h2 class="d3">${esc(u.first)} ${esc(u.last)}</h2><p>${esc(u.email)}</p><p class="acct__role">${u.role === 'owner' ? (ownerView(u) ? 'Court owner, owner view' : 'Court owner, player view') : 'Player'}</p>${u.role === 'owner' ? `<button class="btn btn--accent btn--block" type="button" data-mode-to="${ownerView(u) ? 'player' : 'owner'}"><span>${ownerView(u) ? 'Switch to player view' : 'Switch to owner view'}</span></button><a class="btn btn--ghost btn--block" href="${R}owner/"><span>Owner dashboard</span></a><a class="btn btn--ghost btn--block" href="${R}owner/list/"><span>List a venue</span></a>` : ''}<a class="btn btn--accent btn--block" href="${R}courts/"><span>Book a court</span></a><button class="btn btn--ghost btn--block" type="button" data-signout><span>Sign out</span></button></aside><div class="acct__list">${u.role === 'owner' ? myListings() : ''}<h2 class="d3">Your bookings</h2>${mine.length ? mine.map(card).join('') : `<div class="acct__empty board"><p>No bookings yet. Pick a court, choose your times and they will show here.</p><a class="btn btn--accent" href="${R}courts/"><span>Find a court</span></a></div>`}</div></div>`;
    };
    draw();
    view.addEventListener('click', (e) => {
      if (e.target.closest('[data-signout]')) { signOut(); draw(); return; }
      const mt = e.target.closest('[data-mode-to]');
      if (mt) { setMode(mt.dataset.modeTo); if (mt.dataset.modeTo === 'owner') location.href = R + 'owner/studio/'; else { toast('Switched to player view. Book any court.'); draw(); } return; }
      const del = e.target.closest('[data-list-del]');
      if (del) {
        if (!del.classList.contains('is-sure')) { del.classList.add('is-sure'); $('span', del).textContent = 'Tap again to remove'; setTimeout(() => { if (del.isConnected) { del.classList.remove('is-sure'); $('span', del).textContent = 'Remove'; } }, 3000); return; }
        const id = del.dataset.listDel; LS.set('srv.listings', listings().filter((l) => l.id !== id));
        const p = LS.get('srv.studio', {}); const cfg = p['listing-' + id];
        if (cfg) { idb.del('hero:listing-' + id).catch(() => {}); (cfg.gallery || []).forEach((g) => idb.del(g).catch(() => {})); delete p['listing-' + id]; LS.set('srv.studio', p); }
        toast('Listing removed.'); draw(); return;
      }
      const c = e.target.closest('[data-cancel]'); if (!c) return;
      if (!c.classList.contains('is-sure')) { c.classList.add('is-sure'); $('span', c).textContent = 'Tap again to cancel'; setTimeout(() => { if (c.isConnected) { c.classList.remove('is-sure'); $('span', c).textContent = 'Cancel booking'; } }, 3000); return; }
      const all = LS.get('srv.bookings', []); const b = all.find((x) => x.id === c.dataset.cancel); if (!b) return;
      b.status = 'cancelled'; b.refund = c.dataset.late !== '1'; LS.set('srv.bookings', all); // a late cancel keeps the court price for the venue
      toast(c.dataset.late === '1' ? 'Booking cancelled. It was inside 24 hours, so the court price is not refunded.' : 'Booking cancelled. The court price is refunded; the service fee and payment fee are kept.');
      draw();
    });
  }

  // ---------------------------------------------------------------- owner page settings: storage, colour maths, photos
  const idb = (() => {
    let p = null;
    const open = () => p || (p = new Promise((res, rej) => { const r = indexedDB.open('srv-studio', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
    const run = (mode, fn) => open().then((db) => new Promise((res, rej) => { const t = db.transaction('img', mode); const q = fn(t.objectStore('img')); t.oncomplete = () => res(q && 'result' in q ? q.result : undefined); t.onerror = () => rej(t.error); }));
    return { get: (k) => run('readonly', (s) => s.get(k)), set: (k, v) => run('readwrite', (s) => s.put(v, k)), del: (k) => run('readwrite', (s) => s.delete(k)) };
  })();
  const pages = () => LS.get('srv.studio', {});
  const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const hexOf = (c) => '#' + c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hexOf(x.map((v, i) => v + (y[i] - v) * t)); };
  const lum = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  async function shrink(file, max) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = d.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return new Promise((res) => c.toBlob(res, 'image/jpeg', 0.84));
  }

  // a venue's own pages wear the owner's settings: accent, background, hero photo (under the same gradient) and photos
  const vslug = d.body.dataset.venue;
  // only a venue's own owner styles its page: a listing wears its settings only when its owner saved them, and a venue
  // with no owner account in this preview (the venues Served lists, Rally X among them) keeps its own look
  const ownedCfg = (slug) => {
    const cfg = pages()[slug]; if (!cfg || !String(slug).startsWith('listing-')) return null;
    const l = listings().find((x) => 'listing-' + x.id === slug); return l && l.owner === cfg.owner ? cfg : null;
  };
  if (vslug) {
    const cfg = ownedCfg(vslug);
    if (cfg) {
      if (cfg.base) {
        root.style.setProperty('--ink', cfg.base); root.style.setProperty('--ink-2', mix(cfg.base, '#000000', 0.35));
        root.style.setProperty('--iron', mix(cfg.base, '#ffffff', 0.07)); root.style.setProperty('--iron-2', mix(cfg.base, '#ffffff', 0.13)); root.style.setProperty('--iron-3', mix(cfg.base, '#ffffff', 0.2));
        const m = d.querySelector('meta[name="theme-color"]'); if (m) m.content = cfg.base;
      }
      if (cfg.accent) {
        root.style.setProperty('--accent', cfg.accent); root.style.setProperty('--accent-hot', mix(cfg.accent, '#ffffff', 0.22)); root.style.setProperty('--accent-deep', mix(cfg.accent, '#000000', 0.28)); root.style.setProperty('--heat', cfg.accent);
        const s = d.createElement('style'); s.textContent = `[data-tone]{--tone:${cfg.accent}}`; d.head.appendChild(s);
      }
      if (cfg.hero) idb.get('hero:' + vslug).then((blob) => {
        const im = $('.vhero__bg img'); if (!blob || !im) return;
        im.removeAttribute('srcset'); im.src = URL.createObjectURL(blob); im.style.objectPosition = '50% 50%';
        const note = $('[data-photo-note]'); if (note) note.hidden = true;
      }).catch(() => {});
      const box = $('[data-vgal-grid]');
      if (box && cfg.gallery && cfg.gallery.length) Promise.all(cfg.gallery.map((id) => idb.get(id).catch(() => null))).then((blobs) => {
        const ok = blobs.filter(Boolean); if (!ok.length) return;
        // the owner's photos on the same concave carousel as the venue photos elsewhere
        const name = esc($('.vbar__brand b') ? $('.vbar__brand b').textContent : 'the venue'); const n = ok.length;
        box.innerHTML = `<div class="cc" data-cc><div class="cc__track" data-cc-track tabindex="0" role="region" aria-roledescription="carousel" aria-label="Photos of ${name}">${ok.map((b, i) => { const url = URL.createObjectURL(b); return `<figure class="cc__s" data-cc-slide aria-label="${i + 1} of ${n}"><button class="cc__btn" type="button" data-lightbox="${url}" aria-label="Enlarge photo ${i + 1} of ${name}"><img src="${url}" alt="Photo ${i + 1} of ${name}"></button></figure>`; }).join('')}</div><div class="cc__ui"><button class="iconbtn" type="button" data-cc-prev aria-label="Previous photo"><svg class="ico" aria-hidden="true"><use href="#i-back"/></svg></button><span class="cc__count" data-cc-count aria-live="polite">1 / ${n}</span><button class="iconbtn" type="button" data-cc-next aria-label="Next photo"><svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button></div></div>`;
        const sec = $('[data-vgal]'); if (sec) sec.hidden = false; const ln = $('[data-vgal-link]'); if (ln) ln.hidden = false;
        if (S.cc) S.cc($('[data-cc]', box));
      });
    }
  }

  // ---------------------------------------------------------------- list a venue (owners), and new listings in the directory
  const lf = $('[data-list-form]');
  if (lf) {
    const u = me();
    if (!u || u.role !== 'owner') { const g = $('[data-list-gate]'); if (g) g.hidden = false; }
    else {
      lf.hidden = false; setMode('owner');
      const editId = qs.get('id'); const existing = editId ? listings().find((l) => l.id === editId && l.owner === u.email) : null;
      if (existing) {
        ['name', 'handle', 'sport', 'city', 'address', 'courts', 'surface', 'rate', 'eveningRate', 'open', 'close', 'desc', 'phone'].forEach((k) => { if (lf.elements[k] && existing[k] != null) lf.elements[k].value = existing[k]; });
        $$('input[name="amenities"]', lf).forEach((c) => { c.checked = (existing.amenities || []).includes(c.value); });
        if (existing.payout) {
          lf.elements.payMethod.value = existing.payout.method; lf.elements.payName.value = existing.payout.name;
          lf.elements.payNumber.required = false; lf.elements.payNumber.placeholder = `Ends in ${existing.payout.last4}: leave empty to keep it`;
        }
        const lab = $('[data-list-label]'); if (lab) lab.textContent = 'Save changes';
      }
      // the page address, served.ph/<handle>: suggested from the venue name, and it must be free. The same rules hold for
      // every venue: not one of Served's own sections, not a venue already on Served, not another listing.
      const listOf = (k) => { try { return JSON.parse(lf.dataset[k] || '[]') || []; } catch (e) { return []; } };
      const taken = listOf('taken'), reserved = listOf('reserved');
      const hIn = lf.elements.handle, hMsg = $('[data-handle-msg]', lf), hTip = hMsg ? hMsg.textContent : '';
      const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '').slice(0, 30);
      const handleProblem = (h) => {
        if (!/^[a-z0-9][a-z0-9-]{1,28}[a-z0-9]$/.test(h)) return 'Use 3 to 30 lowercase letters, numbers or hyphens, starting and ending with a letter or number.';
        if (reserved.includes(h)) return `served.ph/${h} is one of Served’s own pages. Pick another address.`;
        if (taken.includes(h) || listings().some((l) => l.handle === h && (!existing || l.id !== existing.id))) return `served.ph/${h} is taken. Pick another address.`;
        return '';
      };
      const showHandle = () => { const h = hIn.value; const p = h ? handleProblem(h) : ''; if (hMsg) { hMsg.textContent = p || (h ? `Your page: served.ph/${h}` : hTip); hMsg.classList.toggle('is-bad', !!p); } };
      let handleTouched = !!(existing && existing.handle);
      hIn.addEventListener('input', () => { handleTouched = true; hIn.value = hIn.value.toLowerCase().replace(/[^a-z0-9-]/g, ''); showHandle(); });
      lf.elements.name.addEventListener('input', () => { if (handleTouched) return; hIn.value = slugify(lf.elements.name.value); showHandle(); });
      if (existing) showHandle();
      lf.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!lf.checkValidity()) { lf.reportValidity(); return; }
        const v = (k) => lf.elements[k].value.trim();
        const open = +v('open'), close = +v('close');
        if (close - open < 2) { say(lf, 'Leave at least two hours between opening and closing.'); return; }
        const ev = v('eveningRate');
        const handle = v('handle'); const hp = handleProblem(handle);
        if (hp) { say(lf, esc(hp)); hIn.focus(); return; }
        // payouts: where the venue's court price goes. Only the last four digits are kept in this preview.
        const num = v('payNumber').replace(/\D/g, '');
        if (num && num.length < 7) { say(lf, 'Enter the full account or mobile number for your payouts.'); lf.elements.payNumber.focus(); return; }
        const payout = num ? { method: v('payMethod'), name: v('payName'), last4: num.slice(-4) } : existing && existing.payout ? { ...existing.payout, method: v('payMethod'), name: v('payName') } : null;
        if (!payout) { say(lf, 'Add where your payouts go.'); lf.elements.payNumber.focus(); return; }
        const L = { id: existing ? existing.id : Date.now().toString(36), owner: u.email, handle, payout, name: v('name'), sport: v('sport'), city: v('city'), address: v('address'), courts: Math.max(1, Math.min(20, Math.round(+v('courts')))), surface: v('surface'), rate: +v('rate'), eveningRate: ev ? +ev : null, open, close, amenities: $$('input[name="amenities"]:checked', lf).map((c) => c.value), desc: v('desc'), phone: v('phone'), created: existing ? existing.created : new Date().toISOString(), updated: new Date().toISOString() };
        if (!LS.set('srv.listings', [L, ...listings().filter((l) => l.id !== L.id)])) return;
        toast(existing ? 'Listing updated.' : `Your venue is listed at served.ph/${handle}.`);
        location.href = pageHref(L);
      });
    }
  }
  const ml = $('[data-my-listings]');
  if (ml) {
    const L = listings();
    if (L.length) {
      $('[data-my-listings-grid]', ml).innerHTML = L.map((l) => `<a class="mlc board" href="${pageHref(l)}"><span class="chip">${esc(l.sport)}</span><b>${esc(l.name)}</b><span>${esc(l.city === 'Other' ? l.address : `${l.address}, ${l.city}`)}</span><em>${S.pesoI(l.rate)} / hr <span class="sep">/</span> ${l.courts} court${l.courts > 1 ? 's' : ''}</em><span class="mlc__go">View and book <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`).join('');
      ml.hidden = false;
    }
  }

  // ---------------------------------------------------------------- owner dashboard: bookings at my venues, what I receive, fees, payouts
  // The venue receives the full court price; Served's service fee and the payment fee are paid by the player on top.
  // A cancellation 24 hours ahead refunds the court price; a later one leaves it with the venue. Fees are never refunded.
  const dash = $('[data-dash]');
  if (dash) {
    const u = me();
    if (!u || u.role !== 'owner') { const g = $('[data-dash-gate]'); if (g) g.hidden = false; }
    else {
      setMode('owner'); dash.hidden = false;
      const mineL = listings().filter((l) => l.owner === u.email);
      const all = LS.get('srv.bookings', []);
      const PAYTO = { bank: 'Bank account', gcash: 'GCash', maya: 'Maya' };
      const money = (n) => peso(Math.round((n || 0) * 100) / 100);
      const venue = (l) => {
        const bs = all.filter((b) => b.slug === 'listing-' + l.id);
        const kept = (b) => b.status !== 'cancelled' || b.refund === false; // the venue keeps the court price
        const receive = bs.filter(kept).reduce((n, b) => n + (b.sub || 0), 0);
        const svc = bs.reduce((n, b) => n + (b.fee || 0), 0), pay = bs.reduce((n, b) => n + (b.payFee || 0), 0);
        const live = bs.filter((b) => b.status !== 'cancelled').length;
        const st = (b) => (b.status !== 'cancelled' ? 'Confirmed' : b.refund === false ? 'Cancelled late, court price kept' : 'Cancelled, court price refunded');
        const who = (b) => (b.guest ? `${b.guestName || 'Guest'} (guest)` : b.email);
        const rows = bs.map((b) => `<tr><td>${esc(b.id)}</td><td>${fmt(b.date, { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>${(b.lines || []).map((x) => `${esc(x.court)}: ${x.hours.map((h) => hh(h)).join(', ')}`).join('<br>')}</td><td>${esc(who(b))}</td><td>${kept(b) ? money(b.sub) : `<s>${money(b.sub)}</s>`}</td><td>${money(b.fee)}</td><td>${money(b.payFee)}${b.paidWith ? ` <small>${esc(b.paidWith)}</small>` : ''}</td><td>${st(b)}</td></tr>`).join('');
        const po = l.payout ? `${esc(PAYTO[l.payout.method] || l.payout.method)}, ${esc(l.payout.name)}, ending ${esc(l.payout.last4)}` : 'Not set yet. <a href="' + R + 'owner/list/?id=' + encodeURIComponent(l.id) + '">Add your payout account</a>.';
        return `<article class="odash__v board">
          <header class="odash__h"><div><h2 class="d3">${esc(l.name)}</h2><p class="fine">${l.handle ? `<a href="${pageHref(l)}">${esc(addrOf(l))}</a>` : 'No page address yet: <a href="' + R + 'owner/list/?id=' + encodeURIComponent(l.id) + '">choose one</a>'}</p></div>
            <div class="ctas"><a class="btn btn--line btn--sm" href="${R}owner/studio/"><span>Style your page</span></a><a class="btn btn--line btn--sm" href="${R}owner/list/?id=${encodeURIComponent(l.id)}"><span>Edit listing</span></a></div></header>
          <dl class="odash__kpi"><div><dt>Bookings</dt><dd>${live}</dd></div><div><dt>You receive</dt><dd>${money(receive)}</dd></div><div><dt>Service fees, paid by players</dt><dd>${money(svc)}</dd></div><div><dt>Payment fees, paid by players</dt><dd>${money(pay)}</dd></div></dl>
          <p class="odash__po"><svg class="ico" aria-hidden="true"><use href="#i-wallet"/></svg><span>Payouts go to: ${po}</span></p>
          ${bs.length ? `<div class="odash__scroll"><table class="odash__t"><caption class="sr">Bookings at ${esc(l.name)}</caption><thead><tr><th scope="col">Ref</th><th scope="col">Date</th><th scope="col">Courts and times</th><th scope="col">Player</th><th scope="col">You receive</th><th scope="col">Service fee</th><th scope="col">Payment fee</th><th scope="col">Status</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="fine">No bookings yet. Share <b>${esc(addrOf(l) || 'your page')}</b> with your players; bookings show here as they come in.</p>`}
        </article>`;
      };
      dash.innerHTML = mineL.length ? mineL.map(venue).join('') : `<div class="acct__empty board"><h2 class="d3">No venues yet</h2><p>List your venue and its bookings, what you receive and your payouts show here.</p><a class="btn btn--accent" href="${R}owner/list/"><span>List your venue</span></a></div>`;
    }
  }

  // ---------------------------------------------------------------- the studio
  const studio = $('[data-studio]');
  if (studio) {
    const u = me();
    if (!u || u.role !== 'owner') { $('[data-studio-gate]').hidden = false; return; }
    studio.hidden = false;
    setMode('owner'); // the studio is the owner view
    const swb = $('[data-mode-switch]'); if (swb) swb.addEventListener('click', () => { setMode('player'); location.href = R + 'account/'; });
    const f = $('[data-studio-form]'), frame = $('[data-studio-frame]'), urlEl = $('[data-studio-url]'), view = $('[data-studio-view]'), warn = $('[data-contrast]');
    // only the venues this owner listed: nobody can change a page that is not theirs
    const mineL = listings().filter((l) => l.owner === u.email);
    const owned = mineL.map((l) => 'listing-' + l.id);
    if (!owned.length) { studio.hidden = true; const none = $('[data-studio-none]'); if (none) none.hidden = false; return; }
    mineL.forEach((l) => { const o = d.createElement('option'); o.value = 'listing-' + l.id; o.textContent = l.name; f.elements.venue.appendChild(o); });
    const listingOf = (s) => mineL.find((l) => 'listing-' + l.id === s) || null;
    const all = pages();
    let slug = owned.find((k) => all[k] && all[k].owner === u.email) || owned[0];
    const cur = () => pages()[slug] || { owner: u.email, accent: '', base: '', hero: false, gallery: [] };
    const save = (patch) => { if (!owned.includes(slug)) return; const p = pages(); p[slug] = { ...cur(), ...patch, owner: u.email }; LS.set('srv.studio', p); refresh(); };
    let tReload = null;
    const reload = () => { clearTimeout(tReload); tReload = setTimeout(() => { const h = courtHref(slug); frame.src = `${h}${h.includes('?') ? '&' : '?'}studio=${Date.now()}`; }, 250); };
    const check = () => {
      const c = cur(); const a = c.accent || '#ff6b18', b = c.base || '#0a0a0a';
      const r = contrast(a, b);
      warn.textContent = r < 4.5 ? `This accent is hard to read on this background (contrast ${r.toFixed(1)} to 1). Buttons use the background colour for their text, so pick a lighter accent or a darker background.` : '';
    };
    function paintHero() { const box = $('[data-hero-prev]'); idb.get('hero:' + slug).then((b) => { box.style.backgroundImage = b ? `url(${URL.createObjectURL(b)})` : ''; box.classList.toggle('is-set', !!b); $('span', box).textContent = b ? 'Your photo' : 'Default photo'; }).catch(() => {}); }
    function paintGal() {
      const box = $('[data-gal]'); const ids = cur().gallery || [];
      Promise.all(ids.map((id) => idb.get(id).catch(() => null))).then((blobs) => {
        box.innerHTML = ids.map((id, i) => blobs[i] ? `<figure><img src="${URL.createObjectURL(blobs[i])}" alt=""><button class="iconbtn" type="button" data-gal-del="${id}" aria-label="Remove photo ${i + 1}"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button></figure>` : '').join('') || '<p class="fine">No photos yet.</p>';
      });
    }
    function refresh() {
      const c = cur();
      f.elements.venue.value = slug;
      $$('input[name="accent"]', f).forEach((i) => { i.checked = i.value === (c.accent || ''); });
      if (c.accent) f.elements.accentPick.value = c.accent;
      $$('input[name="base"]', f).forEach((i) => { i.checked = i.value === (c.base || ''); });
      const lst = listingOf(slug); urlEl.textContent = addrOf(lst) || 'served.ph'; view.href = pageHref(lst);
      check(); reload();
    }
    f.elements.venue.addEventListener('change', () => { if (!owned.includes(f.elements.venue.value)) { f.elements.venue.value = slug; return; } slug = f.elements.venue.value; const p = pages(); if (!p[slug]) { p[slug] = { owner: u.email, accent: '', base: '', hero: false, gallery: [] }; LS.set('srv.studio', p); } refresh(); paintHero(); paintGal(); });
    f.addEventListener('change', (e) => {
      const t = e.target;
      if (t.name === 'accent') save({ accent: t.value });
      if (t.name === 'base') save({ base: t.value });
      if (t.name === 'accentPick') save({ accent: t.value });
    });
    // a custom colour clears the preset ticks, so picking a preset afterwards always registers as a change
    f.elements.accentPick.addEventListener('input', (e) => { if (!owned.includes(slug)) return; $$('input[name="accent"]', f).forEach((i) => { i.checked = false; }); const p = pages(); p[slug] = { ...cur(), accent: e.target.value, owner: u.email }; LS.set('srv.studio', p); check(); });
    f.elements.hero.addEventListener('change', async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try { await idb.set('hero:' + slug, await shrink(file, 2000)); save({ hero: true }); paintHero(); toast('Hero photo saved.'); } catch (err) { toast('That photo could not be read. Try a JPEG or PNG.'); }
      e.target.value = '';
    });
    $('[data-hero-reset]').addEventListener('click', async () => { await idb.del('hero:' + slug).catch(() => {}); save({ hero: false }); paintHero(); });
    f.elements.gallery.addEventListener('change', async (e) => {
      const files = [...e.target.files]; const ids = [...(cur().gallery || [])];
      for (const file of files) {
        if (ids.length >= 12) { toast('The gallery holds 12 photos. Remove one to add another.'); break; }
        try { const id = `gal:${slug}:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`; await idb.set(id, await shrink(file, 1600)); ids.push(id); } catch (err) { toast('One photo could not be read and was skipped.'); }
      }
      save({ gallery: ids }); paintGal(); e.target.value = '';
    });
    $('[data-gal]').addEventListener('click', async (e) => { const b = e.target.closest('[data-gal-del]'); if (!b) return; await idb.del(b.dataset.galDel).catch(() => {}); save({ gallery: (cur().gallery || []).filter((x) => x !== b.dataset.galDel) }); paintGal(); });
    $('[data-studio-reset]').addEventListener('click', async () => { const c = cur(); await Promise.all([idb.del('hero:' + slug), ...(c.gallery || []).map((id) => idb.del(id))].map((p) => p.catch(() => {}))); const p = pages(); delete p[slug]; LS.set('srv.studio', p); refresh(); paintHero(); paintGal(); toast('Your page is back to the default.'); });
    if (!pages()[slug]) { const p = pages(); p[slug] = { owner: u.email, accent: '', base: '', hero: false, gallery: [] }; LS.set('srv.studio', p); }
    refresh(); paintHero(); paintGal();
  }
})();
