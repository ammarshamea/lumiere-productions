/* Lumière Productions: page behaviour. Plain script, no build step.
   Content lives in data.js; static text lives in index.html (Arabic) with
   its English twin in a data-en attribute. */

(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');

  let lang = root.lang === 'en' ? 'en' : 'ar';
  const t = pair => pair[lang === 'en' ? 1 : 0];
  const ARROW = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

  /* ------------------------------------------------------------------
     Language
     ------------------------------------------------------------------ */
  const twins = $$('[data-en]').map(el => ({ el, ar: el.innerHTML, en: el.dataset.en }));

  function applyLang() {
    root.lang = lang;
    root.dir = lang === 'en' ? 'ltr' : 'rtl';
    twins.forEach(x => { x.el.innerHTML = lang === 'en' ? x.en : x.ar; });
    const btn = $('#langBtn');
    btn.textContent = lang === 'en' ? 'ع' : 'EN';
    btn.setAttribute('aria-label', lang === 'en' ? 'التبديل إلى العربية' : 'Switch language to English');
    renderServices();
    renderSelect();
    renderWork();
    renderVoices();
    if (!$('#quoteOut').hidden) buildRequest();
    requestAnimationFrame(() => dock(true));
  }

  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    try { localStorage.setItem('lumiere-lang', lang); } catch (e) { /* storage may be unavailable */ }
    applyLang();
  });

  /* ------------------------------------------------------------------
     Services
     ------------------------------------------------------------------ */
  const svcView = $('#svcView');
  let svcIndex = 0;          // the service whose sheet is open, or was open last
  let sheetOpen = false;
  const wrapIndex = i => ((i % SERVICES.length) + SERVICES.length) % SERVICES.length;

  const CLOSE = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const pic = s => `<img src="assets/${s.img}" alt=""${s.pos ? ` style="object-position:${s.pos}"` : ''}>`;

  function listHtml(kind, items) {
    const tag = kind === 'steps' ? 'ol' : 'ul';
    return `<div class="sv-list is-${kind}"><h4>${t(LABELS[kind])}</h4><${tag}>${items.map(x => `<li>${t(x)}</li>`).join('')}</${tag}></div>`;
  }

  // The full detail of one service: what the sheet shows.
  function sheetHtml(s, i) {
    const en = lang === 'en';
    return `<figure class="bento__fig">${pic(s)}</figure>
      <div class="bento__info">
        <div class="sheet__head">
          <p class="sheet__num"><b>${pad(i + 1)}</b><span> / ${pad(SERVICES.length)}</span></p>
          <div class="sheet__nav">
            <button class="sheet-btn" type="button" data-step="-1" aria-label="${en ? 'Previous service' : 'الخدمة السابقة'}">${ARROW.replace('class="arr"', 'class="arr arr--back"')}</button>
            <button class="sheet-btn" type="button" data-step="1" aria-label="${en ? 'Next service' : 'الخدمة التالية'}">${ARROW}</button>
            <button class="sheet-btn" type="button" data-close aria-label="${en ? 'Back to all services' : 'العودة إلى كل الخدمات'}">${CLOSE}</button>
          </div>
        </div>
        <div><h3>${t(s.name)}</h3><p class="sheet__tag">${t(s.tag)}</p></div>
        <div class="sv-lists">${s.steps ? listHtml('steps', s.steps) : listHtml('offer', s.offer) + (s.gain ? listHtml('gain', s.gain) : '')}</div>
        <a class="btn btn--light" href="#contact" data-pick="${s.id}"><span>${t(LABELS.quote)}</span>${ARROW}</a>
      </div>`;
  }

  // A mosaic of cards; a card grows into a sheet with everything about that service.
  function renderServices() {
    svcView.innerHTML = `<div class="bento${sheetOpen ? ' is-open' : ''}">
      <div class="bento__cards">${SERVICES.map((s, i) => `
        <button class="bento__card" type="button" data-go="${i}">
          ${pic(s)}
          <span class="bento__n">${pad(i + 1)}</span><span class="bento__name">${t(s.name)}</span><span class="bento__tag">${t(s.tag)}</span>
          <span class="bento__more" aria-hidden="true">${ARROW}</span>
        </button>`).join('')}</div>
      <div class="bento__sheet" id="bentoSheet">${sheetOpen ? sheetHtml(SERVICES[svcIndex], svcIndex) : ''}</div>
    </div>`;
    $('.bento__cards', svcView).inert = sheetOpen;
  }

  // The sheet opens out of the card that was pressed, and folds back into it.
  function clipTo(card) {
    const bento = $('.bento', svcView), sheet = $('#bentoSheet');
    const b = bento.getBoundingClientRect(), c = card.getBoundingClientRect();
    sheet.style.setProperty('--ct', (c.top - b.top).toFixed(1) + 'px');
    sheet.style.setProperty('--cr', (b.right - c.right).toFixed(1) + 'px');
    sheet.style.setProperty('--cb', (b.bottom - c.bottom).toFixed(1) + 'px');
    sheet.style.setProperty('--cl', (c.left - b.left).toFixed(1) + 'px');
    return b;
  }
  function openSheet(i, card) {
    const bento = $('.bento', svcView), sheet = $('#bentoSheet');
    svcIndex = wrapIndex(i);
    const b = clipTo(card);
    sheet.innerHTML = sheetHtml(SERVICES[svcIndex], svcIndex);
    void sheet.offsetWidth;                      // start the opening from the card's own rectangle
    sheetOpen = true;
    bento.classList.add('is-open');
    $('.bento__cards', bento).inert = true;
    const x = $('[data-close]', sheet);
    if (x) x.focus({ preventScroll: true });
    if (b.top < 80 || b.top > window.innerHeight * .45) {
      window.scrollTo({ top: window.scrollY + b.top - 96, behavior: reduced ? 'auto' : 'smooth' });
    }
  }
  function closeSheet() {
    const bento = $('.bento', svcView);
    if (!bento || !sheetOpen) return;
    const card = $$('.bento__card', bento)[svcIndex];
    clipTo(card);
    sheetOpen = false;
    bento.classList.remove('is-open');
    $('.bento__cards', bento).inert = false;
    card.focus({ preventScroll: true });
  }

  svcView.addEventListener('click', e => {
    const card = e.target.closest('[data-go]');
    const step = e.target.closest('[data-step]');
    if (card) {
      openSheet(+card.dataset.go, card);
    } else if (step && sheetOpen) {
      const sheet = $('#bentoSheet');
      svcIndex = wrapIndex(svcIndex + (+step.dataset.step));
      sheet.innerHTML = sheetHtml(SERVICES[svcIndex], svcIndex);
      const twin = $(`[data-step="${step.dataset.step}"]`, sheet);   // the pressed arrow was redrawn: keep focus on it
      if (twin) twin.focus({ preventScroll: true });
    } else if (e.target.closest('[data-close]')) {
      closeSheet();
    }
  });
  svcView.addEventListener('keydown', e => { if (e.key === 'Escape' && sheetOpen) closeSheet(); });

  function renderSelect() {
    const sel = $('#qService');
    const keep = sel.value;
    sel.innerHTML = `<option value="">${t(LABELS.choose)}</option>` +
      SERVICES.map(s => `<option value="${s.id}">${t(s.name)}</option>`).join('') +
      `<option value="several">${t(LABELS.several)}</option>`;
    sel.value = keep;
  }

  document.addEventListener('click', e => {
    const pick = e.target.closest('[data-pick]');
    if (pick) $('#qService').value = pick.dataset.pick;
  });

  /* ------------------------------------------------------------------
     Work gallery: a native sideways scroller; arrow keys step it, a mouse drags it
     ------------------------------------------------------------------ */
  const gal = $('#gal');

  function renderWork() {
    gal.innerHTML = WORK.map(w => `
      <article class="gal__item">
        <div class="gal__fig"><img src="assets/${w.img}" alt="${t(w.name)}" loading="lazy" width="1000" height="1276"></div>
        <div class="gal__meta"><span class="gal__cat">${t(w.cat)}</span>${t(w.place) ? `<span>${t(w.place)}</span>` : ''}</div>
        <h3>${t(w.name)}</h3>
        <p>${t(w.desc)}</p>
      </article>`).join('');
  }

  function galStep(dir) {
    const items = $$('.gal__item', gal);
    if (!items.length) return;
    const rtl = root.dir === 'rtl';
    const box = gal.getBoundingClientRect();
    const edge = rtl ? box.right : box.left;
    let cur = 0, best = Infinity;
    items.forEach((it, i) => {
      const r = it.getBoundingClientRect();
      const d = Math.abs((rtl ? r.right : r.left) - edge);
      if (d < best) { best = d; cur = i; }
    });
    const next = Math.max(0, Math.min(items.length - 1, cur + dir));
    // move the row only, never the page: bring that project's leading edge to the gutter
    const r = items[next].getBoundingClientRect(), pad = parseFloat(getComputedStyle(gal).paddingInlineStart) || 0;
    const by = rtl ? r.right - box.right + pad : r.left - box.left - pad;
    gal.scrollBy({ left: by, behavior: reduced ? 'auto' : 'smooth' });
  }
  gal.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const forward = (e.key === 'ArrowRight') !== (root.dir === 'rtl');
    galStep(forward ? 1 : -1);
  });
  // Touch and trackpads scroll the row natively; a mouse gets to drag it.
  (function dragGallery() {
    let down = false, moved = false, x0 = 0, s0 = 0, freeTimer = 0;
    gal.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = gal.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; clearTimeout(freeTimer); gal.classList.add('is-drag', 'is-free'); }
      gal.scrollLeft = s0 - dx;
    });
    const drop = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      gal.classList.remove('is-drag');
      galStep(0);                                 // glide to the nearest project, then let snapping back in
      freeTimer = setTimeout(() => gal.classList.remove('is-free'), 650);
    };
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);
    gal.addEventListener('dragstart', e => e.preventDefault());
  })();

  /* ------------------------------------------------------------------
     Testimonials and client logos
     ------------------------------------------------------------------ */
  function renderVoices() {
    $('#voicesGrid').innerHTML = VOICES.map(v => `
      <figure class="voice">
        <blockquote>${t(v.text)}</blockquote>
        <figcaption>
          <img src="assets/${v.img}" alt="" loading="lazy" width="360" height="360">
          <div><div class="voice__name">${t(v.name)}</div><div class="voice__role">${t(v.role)}</div></div>
        </figcaption>
      </figure>`).join('');
  }

  (function renderLogos() {
    let html = '';
    for (let i = 1; i <= CLIENT_LOGOS; i++) html += `<img src="assets/client-${i}.png" alt="" width="150" height="150">`;
    $('#marqueeTrack').innerHTML = reduced ? html : html + html;
  })();

  /* ------------------------------------------------------------------
     Hero signature: a beam searches the dark and finds the unlit tubes,
     the mark stamps down on them and the neon catches. CSS runs the loop
     while #heroSig carries is-live; this starts it once the intro lifts.
     On wide screens the signature also flies to the nav logo's place when
     the page leaves its top, and back.
     ------------------------------------------------------------------ */
  const heroSig = $('#heroSig');
  let fxLive = false, fxTimer = 0;

  function stopFx() {
    clearTimeout(fxTimer);
    fxLive = false;
    heroSig.classList.remove('is-live');
  }
  // (Re)start the motion: from its first frame, or (lit) part-way in, with the mark already standing and lit.
  function startFx(lit) {
    stopFx();
    if (reduced) return;                         // the still, lit mark (see site.css)
    heroSig.style.setProperty('--cmb-t', lit === true ? '-5.6s' : '0s');
    void heroSig.offsetWidth;
    heroSig.classList.add('is-live');
    fxLive = true;
  }
  if (!root.classList.contains('intro-on')) fxTimer = setTimeout(startFx, 300);

  // Leaving the top of the page sends the signature to the nav logo's place; coming back returns it.
  // A copy above the nav makes the flight; it fades in over the hero signature and out over the nav logo.
  const wide = matchMedia('(min-width: 821px)');
  const sigFloat = $('.hero__sig-float'), sigDock = $('#sigDock'), navLogo = $('.nav__logo');
  const DOCK_AT = 30, DOCK_MS = 760;              // px of scroll that triggers it, and how long it takes
  const dockOn = () => wide.matches && !reduced;
  let dockQ = -1, dockTarget = 0, dockRaf = 0, dockLast = 0, dockW = 0;

  // q: 0 = on the hero, 1 = in the nav
  function dockRender(q) {
    const a = Math.min(1, q / .1), b = q >= 1 ? 1 : Math.max(0, (q - .9) / .1);   // the two hand-overs
    heroSig.style.opacity = (1 - a).toFixed(3);
    navLogo.style.opacity = b.toFixed(3);
    navLogo.style.pointerEvents = b < 1 ? 'none' : '';
    const flying = q > 0 && q < 1;
    sigDock.classList.toggle('is-on', flying);
    if (!flying) return;
    const from = sigFloat.getBoundingClientRect(), to = navLogo.getBoundingClientRect();
    const e = q * q * (3 - 2 * q), mix = (x, y) => x + (y - x) * e;
    if (Math.abs(from.width - dockW) > .5) { dockW = from.width; sigDock.style.width = dockW.toFixed(1) + 'px'; }
    sigDock.style.transform = 'translate(' + mix(from.left, to.left).toFixed(1) + 'px,' + mix(from.top, to.top).toFixed(1) + 'px) scale(' + mix(1, to.width / from.width).toFixed(4) + ')';
    sigDock.style.opacity = Math.min(a, 1 - b).toFixed(3);
  }
  function dockTick(now) {
    const step = Math.max(0, Math.min(50, now - dockLast)) / DOCK_MS;
    dockLast = now;
    dockQ = dockTarget > dockQ ? Math.min(dockTarget, dockQ + step) : Math.max(dockTarget, dockQ - step);
    dockRender(dockQ);
    dockRaf = dockQ === dockTarget ? 0 : requestAnimationFrame(dockTick);
  }
  function dock(force) {
    if (!dockOn()) {
      if (dockQ !== -1) {
        cancelAnimationFrame(dockRaf); dockRaf = 0; dockQ = -1;
        sigDock.classList.remove('is-on');
        heroSig.style.opacity = ''; navLogo.style.opacity = ''; navLogo.style.pointerEvents = '';
      }
      return;
    }
    const target = window.scrollY > DOCK_AT ? 1 : 0;
    if (dockQ === -1) { dockQ = dockTarget = target; dockRender(dockQ); return; }   // first placing: no flight
    if (target !== dockTarget) {
      dockTarget = target;
      // on the way back, the signature is found standing and lit, not in the dark part of its loop
      if (target === 0 && !root.classList.contains('intro-on')) startFx(true);
      if (!dockRaf) { dockLast = performance.now(); dockRaf = requestAnimationFrame(dockTick); }
    } else if (force === true && !dockRaf) dockRender(dockQ);
  }
  window.addEventListener('scroll', dock, { passive: true });
  window.addEventListener('resize', () => dock(true));
  wide.addEventListener('change', () => dock(true));
  dock(true);

  /* ------------------------------------------------------------------
     Intro: CSS runs the sequence, this only places the flood, ends it,
     and lets the viewer skip (Esc) or replay it.
     ------------------------------------------------------------------ */
  const intro = $('#intro');
  let failsafe;

  function placeFlood() {
    const r = $('#introLogo').getBoundingClientRect();
    if (!r.width) return;
    const flood = $('#introFlood');
    // centre of the dot on the "i", in the logo's own 1275 x 641.5 box
    flood.style.setProperty('--fx', (r.left + r.width * 747 / 1275).toFixed(1) + 'px');
    flood.style.setProperty('--fy', (r.top + r.height * 256 / 641.5).toFixed(1) + 'px');
  }

  function endIntro() {
    clearTimeout(failsafe);
    root.classList.remove('intro-on', 'intro-out', 'intro-skip');
    if (!fxLive) startFx();
    dock(true);
  }

  function playIntro() {
    stopFx();
    root.classList.remove('intro-on', 'intro-out', 'intro-skip');
    window.scrollTo({ top: 0, behavior: 'instant' });
    void intro.offsetWidth; // restart the CSS animations
    root.classList.add('intro-on');
    armIntro();
  }

  function armIntro() {
    placeFlood();
    clearTimeout(failsafe);
    failsafe = setTimeout(endIntro, 11000);
    introNib.start();
  }

  // A point of light that sits on the tip of whichever pen stroke is being drawn.
  // CSS draws the strokes; this reads how far each has got and follows it.
  function nibRider(nib, scope, alive) {
    const strokes = ['l', 'body', 'dot', 'acc'].map(k => {
      const path = document.getElementById('pen-' + k);
      return { use: $(scope + ' .pen--' + k), path, length: path.getTotalLength() };
    });
    let running = false;
    function tick() {
      if (!alive()) { running = false; nib.classList.remove('is-on'); return; }
      let tip = null;
      for (const st of strokes) {
        const off = parseFloat(getComputedStyle(st.use).strokeDashoffset);
        if (off > 0.0005 && off < 1) tip = st.path.getPointAtLength((1 - off) * st.length);
      }
      nib.classList.toggle('is-on', !!tip);
      if (tip) nib.setAttribute('transform', 'translate(' + tip.x.toFixed(1) + ' ' + tip.y.toFixed(1) + ')');
      requestAnimationFrame(tick);
    }
    return { start() { if (!running) { running = true; requestAnimationFrame(tick); } } };
  }
  const introNib = nibRider($('#introNib'), '.intro', () => root.classList.contains('intro-on'));

  const isLift = e => e.target === intro && (e.animationName === 'lm-lift' || e.animationName === 'lm-lift-skip');
  // the hero's own motion waits for the curtain to be gone (endIntro), so the two never run together
  intro.addEventListener('animationstart', e => { if (isLift(e)) root.classList.add('intro-out'); });
  intro.addEventListener('animationend', e => { if (isLift(e)) endIntro(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('intro-on')) root.classList.add('intro-skip');
  });
  window.addEventListener('resize', () => { if (root.classList.contains('intro-on')) placeFlood(); });
  $('#replayBtn').addEventListener('click', playIntro);
  if (root.classList.contains('intro-on')) armIntro();

  /* ------------------------------------------------------------------
     Hero spotlight: follows the pointer, drifts on its own when idle
     ------------------------------------------------------------------ */
  (function spotlight() {
    const hero = $('.hero'), wall = $('#wall');
    let tx = .5, ty = .42, x = tx, y = ty, lastMove = -1e9, visible = true, raf = 0;

    const paint = () => {
      wall.style.setProperty('--mx', (x * 100).toFixed(2) + '%');
      wall.style.setProperty('--my', (y * 100).toFixed(2) + '%');
    };

    hero.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = wall.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      lastMove = performance.now();
      if (reduced) { x = tx; y = ty; paint(); }
    });

    if (reduced) { paint(); return; }

    function tick(now) {
      if (now - lastMove > 2400) {
        const s = now / 1000;
        tx = .5 + .30 * Math.sin(s * .42);
        ty = .5 + .24 * Math.sin(s * .29 + 1.3);
      }
      x += (tx - x) * .07;
      y += (ty - y) * .07;
      paint();
      raf = visible ? requestAnimationFrame(tick) : 0;
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(en => {
        visible = en[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      }).observe(hero);
    }
    raf = requestAnimationFrame(tick);
  })();

  /* ------------------------------------------------------------------
     Nav
     ------------------------------------------------------------------ */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    const links = $$('.nav__links a');
    const secSpy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'services', 'results', 'work', 'why', 'voices', 'contact'].forEach(id => {
      const el = document.getElementById(id);
      if (el) secSpy.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Quote request: nothing is sent from this page. It prepares a message
     the visitor copies or opens in their own email app.
     ------------------------------------------------------------------ */
  const form = $('#quoteForm');
  const MAIL = 'info@lumiereproductions.co';

  function buildRequest() {
    const val = id => $(id).value.trim();
    const sel = $('#qService');
    const service = sel.value ? sel.options[sel.selectedIndex].text : '';
    const en = lang === 'en';
    const rows = [
      [en ? 'Business' : 'اسم النشاط', val('#qBiz')],
      [en ? 'Service' : 'الخدمة', service],
      [en ? 'Website' : 'الموقع', val('#qSite')],
      [en ? 'Email' : 'البريد', val('#qEmail')],
      [en ? 'Phone' : 'الهاتف', val('#qPhone')]
    ].filter(r => r[1]);
    const text = (en
      ? 'Hello Lumière team,\nI would like a quote.\n\n'
      : 'مرحباً فريق Lumière،\nأرغب بالحصول على عرض سعر.\n\n') +
      rows.map(r => r[0] + ': ' + r[1]).join('\n');
    const subject = (en ? 'Quote request: ' : 'طلب عرض سعر: ') + val('#qBiz');

    $('#quoteText').textContent = text;
    $('#quoteMail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    $('#quoteStatus').textContent = '';
    $('#quoteOut').hidden = false;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    buildRequest();
    $('#quoteOut').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  });

  $('#quoteCopy').addEventListener('click', () => {
    const pre = $('#quoteText'), status = $('#quoteStatus');
    const ok = () => { status.textContent = lang === 'en' ? 'Copied. Paste it into an email to ' + MAIL : 'تم النسخ. الصقه في رسالة إلى ' + MAIL; };
    const manual = () => {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(range);
      status.textContent = lang === 'en' ? 'Copying was blocked. The text is selected: copy it with Ctrl+C.' : 'تعذّر النسخ تلقائياً. النص محدَّد الآن: انسخه بـ Ctrl+C.';
    };
    try { navigator.clipboard.writeText(pre.textContent).then(ok, manual); } catch (err) { manual(); }
  });

  /* ------------------------------------------------------------------ */
  applyLang();
})();
