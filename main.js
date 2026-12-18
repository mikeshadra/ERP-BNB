(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const WA = document.body.dataset.wa;
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

  /* mobile nav */
  const burger = $('.burger'), menu = $('#menu');
  burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  /* WhatsApp inquiry box */
  const im = $('#im'), ib = $('#inqBtn');
  if (im && ib) { const s = () => ib.href = wa(im.value.trim()); im.addEventListener('input', s); s(); }

  /* ---------- Lightbox (any [data-lb] element; grouped by data-lb-group) ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let group = [], li = 0, lastFocus = null, onClose = null;
  const show = i => {
    li = (i + group.length) % group.length;
    const it = group[li];
    lbImg.src = it.dataset.src; lbImg.alt = it.dataset.alt || '';
    lbCap.textContent = `${it.dataset.cap || ''} \u00b7 ${li + 1} / ${group.length}`;
  };
  function openLb(el) {
    group = $$(`[data-lb][data-lb-group="${el.dataset.lbGroup}"]`).filter(x => !x.closest('[hidden]'));
    lastFocus = document.activeElement; show(group.indexOf(el));
    lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-x', lb).focus();
    document.dispatchEvent(new Event('lb:open'));
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); document.dispatchEvent(new Event('lb:close')); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (b) openLb(b); });
  $('.lb-x', lb).addEventListener('click', closeLb);
  $('.lb-p', lb).addEventListener('click', () => show(li - 1));
  $('.lb-n', lb).addEventListener('click', () => show(li + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(li - 1);
    if (e.key === 'ArrowRight') show(li + 1);
  });
  let tx = 0;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) show(li + (d < 0 ? 1 : -1)); });

  /* ---------- Gallery carousel (home page) ---------- */
  const slider = $('#slider');
  if (slider) {
    const track = $('#track'), dotsEl = $('#dots'), viewport = $('.viewport', slider);
    const all = $$('.slide', track);
    let vis = all, page = 0, timer = null;
    const perView = () => innerWidth < 640 ? 1 : innerWidth < 980 ? 2 : 3;
    const pages = () => Math.max(1, Math.ceil(vis.length / perView()));

    function layout(keepPage) {
      const pv = perView();
      track.style.setProperty('--pv', pv);
      dotsEl.innerHTML = Array.from({ length: pages() }, (_, i) => `<button type="button" aria-label="Go to page ${i + 1}" data-p="${i}"></button>`).join('');
      const multi = pages() > 1;
      dotsEl.hidden = !multi; $$('.arrow', slider).forEach(a => a.hidden = !multi);
      go(keepPage ? Math.min(page, pages() - 1) : 0, false);
    }
    function go(p, animate = true) {
      const n = pages(); page = ((p % n) + n) % n;
      const pv = perView(), w = viewport.clientWidth / pv;
      const maxShift = Math.max(0, vis.length * w - viewport.clientWidth);
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translateX(${-Math.min(page * pv * w, maxShift)}px)`;
      $$('button', dotsEl).forEach((d, i) => d.classList.toggle('on', i === page));
    }
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (matchMedia('(prefers-reduced-motion: reduce)').matches || pages() < 2 || !lb.hidden) return; timer = setInterval(() => go(page + 1), 5000); };

    $('.prev', slider).addEventListener('click', () => { go(page - 1); play(); });
    $('.next', slider).addEventListener('click', () => { go(page + 1); play(); });
    dotsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go(+b.dataset.p); play(); } });
    slider.addEventListener('mouseenter', stop); slider.addEventListener('mouseleave', play);
    slider.addEventListener('focusin', stop); slider.addEventListener('focusout', play);
    document.addEventListener('lb:open', stop); document.addEventListener('lb:close', play);

    let sx = 0, dx = 0, drag = false, moved = false;
    viewport.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; sx = e.clientX; dx = 0; drag = true; moved = false; stop(); });
    viewport.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - sx; if (Math.abs(dx) > 8) moved = true; });
    const end = () => { if (!drag) return; drag = false; if (Math.abs(dx) > 50) go(page + (dx < 0 ? 1 : -1)); play(); };
    viewport.addEventListener('pointerup', end); viewport.addEventListener('pointercancel', end);
    viewport.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

    $$('.tab').forEach(t => t.addEventListener('click', () => {
      $$('.tab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
      const f = t.dataset.filter;
      all.forEach(s => s.hidden = !(f === 'all' || s.dataset.cat === f));
      vis = all.filter(s => !s.hidden); layout(false); play();
    }));
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(true); play(); }, 150); });
    layout(false); play();
  }

  /* ---------- Reviews: render approved ones from assets/js/reviews.js ---------- */
  const list = $('#reviewList');
  if (list) {
    const rs = (window.REVIEWS || []).filter(r => r && r.text && r.name);
    if (rs.length) {
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      list.innerHTML = rs.map(r => {
        const n = Math.max(1, Math.min(5, +r.rating || 5));
        return `<figure class="review"><div class="stars" role="img" aria-label="${n} out of 5 stars">${'\u2605'.repeat(n)}${'\u2606'.repeat(5 - n)}</div>
          <blockquote><p>${esc(r.text)}</p></blockquote>
          <footer>${esc(r.name)}<span>${esc([r.stay, r.date].filter(Boolean).join(' \u00b7 '))}</span></footer></figure>`;
      }).join('');
      list.hidden = false;
      const empty = $('#noReviews'); if (empty) empty.hidden = true;
    }
  }

  /* ---------- Review form -> WhatsApp (owner approves, then adds to reviews.js) ---------- */
  const rf = $('#rform');
  if (rf) rf.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(rf), msg = $('.rmsg', rf);
    const rating = f.get('rating'), text = (f.get('text') || '').trim(), name = (f.get('name') || '').trim();
    if (!rating) { msg.textContent = 'Please choose a star rating.'; return; }
    if (text.length < 15) { msg.textContent = 'Please write a few words about your stay.'; return; }
    msg.textContent = '';
    const body = `Hello Exquisite Rest Place, I would like to leave a review.\n\nName: ${name}\nStay: ${f.get('stay')}\nRating: ${rating}/5\nReview: ${text}\n\nI agree to my first name, stay type and review being shown on your website.`;
    window.open(wa(body), '_blank', 'noopener');
  });
})();
