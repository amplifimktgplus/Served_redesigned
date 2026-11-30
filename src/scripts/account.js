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
