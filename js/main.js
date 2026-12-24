// Tavish Infotech: interactions and animations. No libraries.
document.addEventListener('DOMContentLoaded', function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var desk = window.matchMedia('(min-width: 1201px)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body, hdr = $('.hdr'), nav = $('.nav'), tg = $('.nav-tg'), dds = $$('.dd'), scrim = $('.mm-scrim');

  /* ---------- header, dropdowns ---------- */
  function closeAll() { dds.forEach(function (d) { d.classList.remove('is-open'); $('.nav-it', d).setAttribute('aria-expanded', 'false'); }); body.classList.remove('mm-on'); hdr.classList.remove('menu-open'); }
  function open(d) {
    if (d.classList.contains('is-open')) return;
    dds.forEach(function (x) { if (x !== d) { x.classList.remove('is-open'); $('.nav-it', x).setAttribute('aria-expanded', 'false'); } });
    d.classList.add('is-open'); $('.nav-it', d).setAttribute('aria-expanded', 'true');
    if (desk.matches) { hdr.classList.add('menu-open'); body.classList.add('mm-on'); d.reset(); }
  }
  var t;
  dds.forEach(function (d) {
    var b = $('.nav-it', d);
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      // on desktop hover has already opened it, so a mouse click must not close it again
      if (!d.classList.contains('is-open')) open(d);
      else if (!desk.matches) { d.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); }
      else if (e.detail === 0 || !fine) closeAll();
    });
    b.addEventListener('mouseenter', function () { if (desk.matches && fine) { clearTimeout(t); open(d); } });
    d.addEventListener('mouseenter', function () { if (d.classList.contains('is-open')) clearTimeout(t); });
    d.addEventListener('mouseleave', function () { if (desk.matches && fine) t = setTimeout(closeAll, 200); });
  });
  document.addEventListener('click', function (e) { if (desk.matches && !e.target.closest('.dd')) closeAll(); });
  document.addEventListener('focusin', function (e) { if (desk.matches && !e.target.closest('.dd')) closeAll(); });
  if (scrim) scrim.addEventListener('click', closeAll);

  /* ---------- mega menus: first list > second list > details (Services, Hire Tech Talent) ---------- */
  // Hover intent: when the mouse is travelling right, towards the next column, wait longer before
  // switching. A diagonal move therefore does not open the wrong item.
  dds.forEach(function (d) {
    var ones = $$('.mt', d), twos = $$('.mm-svc .mm-p', d), threes = $$('.mm-line .mm-p', d), items = $$('.ms', d), box = $('.mega', d);
    var lx = 0, ly = 0, right = false, ht;
    function second(id) {
      items.forEach(function (a) { if (a.dataset.s.split('-')[0] === id.split('-')[0]) a.classList.toggle('is-on', a.dataset.s === id); });
      threes.forEach(function (p) { p.classList.toggle('is-on', p.dataset.s === id); });
    }
    function first(i) {
      ones.forEach(function (x, k) { x.classList.toggle('is-on', k === i); });
      twos.forEach(function (x, k) { x.classList.toggle('is-on', k === i); });
      second(i + '-0');
    }
    d.reset = function () { first(0); };
    box.addEventListener('mousemove', function (e) { var dx = e.clientX - lx, dy = Math.abs(e.clientY - ly); if (Math.abs(dx) + dy > 2) { right = dx > 0 && dx > dy * .35; lx = e.clientX; ly = e.clientY; } });
    function intent(el, fn) {
      el.addEventListener('mouseenter', function () { clearTimeout(ht); if (!desk.matches || !fine || el.classList.contains('is-on')) return; ht = setTimeout(fn, right ? 220 : 60); });
      el.addEventListener('mouseleave', function () { clearTimeout(ht); });
      el.addEventListener('focus', function () { if (desk.matches && el.matches(':focus-visible')) fn(); });
    }
    ones.forEach(function (x, i) { intent(x, function () { first(i); }); x.addEventListener('click', function () { first(i); }); });
    items.forEach(function (x) { intent(x, function () { second(x.dataset.s); }); });
  });

  /* ---------- mobile menu ---------- */
  function setMenu(o) { nav.classList.toggle('is-open', o); tg.setAttribute('aria-expanded', o); tg.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); body.style.overflow = o ? 'hidden' : ''; hdr.classList.toggle('menu-open', o); if (!o) dds.forEach(function (d) { d.classList.remove('is-open'); }); }
  tg.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); closeAll(); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); setMenu(false); } });
  desk.addEventListener('change', function () { setMenu(false); closeAll(); });

  /* ---------- helpers ---------- */
  function seen(el, fn, o) { if (!('IntersectionObserver' in window)) return fn(el); var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { io.disconnect(); fn(el); } }); }, o || { threshold: .4 }); io.observe(el); }
  // one active item at a time, with optional autoplay that stops off-screen
  function selector(items, onShow, ms, root) {
    var cur = 0, timer, vis = true;
    function show(i) { cur = (i + items.length) % items.length; items.forEach(function (x, k) { x.classList.toggle('is-active', k === cur); }); if (onShow) onShow(cur); }
    function play() { clearInterval(timer); if (ms && !still) timer = setInterval(function () { if (vis) show(cur + 1); }, ms); }
    items.forEach(function (x, k) { x.addEventListener('click', function () { show(k); play(); }); });
    if (root && 'IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(root);
    play();
    return { show: show, play: play, stop: function () { clearInterval(timer); }, get cur() { return cur; } };
  }
  function on(items, i) { items.forEach(function (p, k) { p.classList.toggle('is-active', k === i); }); }
  function keepInView(b) { var p = b.parentNode; if (p.scrollWidth > p.clientWidth) p.scrollTo({ left: b.offsetLeft - p.offsetLeft - 16, behavior: 'smooth' }); }

  /* ---------- counters ---------- */
  $$('[data-count]').forEach(function (el) {
    var txt = el.dataset.count, n = parseInt(txt, 10); if (isNaN(n) || txt.indexOf('/') > -1 || still) return;
    seen(el, function () { var t0 = null; (function step(ts) { if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / 1300); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now()); }, { threshold: .5 });
  });

  /* ---------- home sections ---------- */
  $$('[data-abtabs]').forEach(function (r) { var p = $$('.ab-pane', r); selector($$('.ab-tab', r), function (i) { on(p, i); }, 0); });
  $$('[data-rsns]').forEach(function (r) {
    var it = $$('.rsn', r), dg = r.closest('[data-dg]'), vis = dg && $('.dg-vis', dg);
    var s = selector(it, function (i) { if (vis) vis.dataset.step = i + 1; }, 4500, r);
    if (fine) it.forEach(function (x, k) { x.addEventListener('mouseenter', function () { if (desk.matches) { s.show(k); s.stop(); r.classList.add('paused'); } }); });
    r.addEventListener('mouseleave', function () { r.classList.remove('paused'); s.play(); });
  });
  $$('[data-tt]').forEach(function (r) {
    var p = $$('.tt-pane', r), tabs = $$('.tt-tab', r), s = selector(tabs, function (i) { on(p, i); keepInView(tabs[i]); }, 0);
    $$('[data-tabgo]').forEach(function (a) { a.addEventListener('click', function () { s.show(+a.dataset.tabgo); }); });
  });
  $$('[data-ap]').forEach(function (r) {
    var steps = $$('.ap-step', r), segs = $$('.ap-prog i', r), big = $('.ap-big', r), lbl = $('.ap-lbl', r), get = $('.ap-get', r);
    var s = selector(steps, function (i) { var n = ('0' + (i + 1)).slice(-2); big.textContent = n; lbl.textContent = 'Step ' + n + ' / 05'; get.textContent = steps[i].dataset.get; segs.forEach(function (g, k) { g.classList.toggle('is-on', k <= i); }); }, 4500, r);
    if (fine) steps.forEach(function (x, k) { x.addEventListener('mouseenter', function () { if (desk.matches) { s.show(k); s.play(); } }); });
  });
  $$('[data-rv]').forEach(function (r) {
    var track = $('.rv-track', r), slides = $$('.rv-slide', r), dots = $$('.rv-dots button', r), cnt = $('.rv-cnt', r), cur = 0, timer;
    function show(i) { cur = (i + slides.length) % slides.length; var w = slides[0].offsetWidth + parseFloat(getComputedStyle(track).gap || 0); track.style.transform = 'translateX(' + (-cur * w) + 'px)'; on(slides, cur); on(dots, cur); cnt.textContent = '0' + (cur + 1) + ' / 0' + slides.length; }
    function play() { clearInterval(timer); if (!still) timer = setInterval(function () { show(cur + 1); }, 6000); }
    $('.rv-prev', r).addEventListener('click', function () { show(cur - 1); play(); });
    $('.rv-next', r).addEventListener('click', function () { show(cur + 1); play(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); play(); }); });
    window.addEventListener('resize', function () { show(cur); });
    var x0 = null; track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    play();
  });
  var cg = $('[data-cases]');
  if (cg) {
    var rot = function (dir) { cg.style.opacity = 0; setTimeout(function () { var c = cg.children; if (dir > 0) cg.appendChild(c[0]); else cg.insertBefore(c[c.length - 1], c[0]); cg.style.opacity = 1; }, 220); };
    $('.sl-next').addEventListener('click', function () { rot(1); }); $('.sl-prev').addEventListener('click', function () { rot(-1); });
  }
  $$('.rg').forEach(function (rg) { var pin = $('.pin[data-pin="' + rg.dataset.pin + '"]'); ['mouseenter', 'mouseleave'].forEach(function (ev, k) { rg.addEventListener(ev, function () { if (pin) pin.classList.toggle('is-on', !k); rg.classList.toggle('is-on', !k); }); }); });
  $$('[data-ifeed]').forEach(function (r) {
    var rows = $$('.irow', r), fls = $$('.ifl', r);
    function apply(f) { var n = 0; rows.forEach(function (x) { var ok = (f === 'all' || x.dataset.t.split(' ').indexOf(f) > -1) && n < 4; x.hidden = !ok; if (ok) n++; }); }
    fls.forEach(function (b) { b.addEventListener('click', function () { fls.forEach(function (x) { x.classList.toggle('is-active', x === b); }); apply(b.dataset.f); }); });
    apply('all');
  });
  $$('.fq').forEach(function (f, i, all) { $('.fq-q', f).addEventListener('click', function () { var o = !f.classList.contains('is-open'); all.forEach(function (x) { x.classList.remove('is-open'); $('.fq-q', x).setAttribute('aria-expanded', 'false'); }); f.classList.toggle('is-open', o); this.setAttribute('aria-expanded', o); }); });

  /* ---------- service pages ---------- */
  function stagger(box, sel) { $$(sel, box).forEach(function (x, i) { x.style.setProperty('--i', i % 12); }); }
  $$('[data-sl]').forEach(function (r) {
    var tabs = $$('.sl-tab', r), panes = $$('.sl-pane', r), q = $('input', r), none = $('.sl-none', r), hit;
    panes.forEach(function (p) { stagger(p, '.slc'); });
    function clear() { r.classList.remove('is-search'); none.hidden = true; $$('.slc', r).forEach(function (c) { c.hidden = false; }); }
    function show(i) { if (q && q.value) { q.value = ''; } clear(); on(tabs, i); on(panes, i); keepInView(tabs[i]); }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    if (q) q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(), n = 0; if (!v) return clear();
      r.classList.add('is-search');
      panes.forEach(function (p) { var k = 0; $$('.slc', p).forEach(function (c) { var ok = (c.textContent + ' ' + $('.sl-h h3', p).textContent).toLowerCase().indexOf(v) > -1; c.hidden = !ok; if (ok) k++; }); p.classList.toggle('is-empty', !k); n += k; });
      none.hidden = n > 0;
    });
    // links from the menu, such as oracle-database.html#installation-configuration
    function go() {
      var id = decodeURIComponent(location.hash.slice(1)), c = id && document.getElementById(id); if (!c || !c.classList.contains('slc')) return;
      show(panes.indexOf(c.closest('.sl-pane'))); if (hit) hit.classList.remove('is-hit'); hit = c; c.classList.add('is-hit');
      requestAnimationFrame(function () { c.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' }); });
      setTimeout(function () { c.classList.remove('is-hit'); }, 3200);
    }
    window.addEventListener('hashchange', go); if (location.hash) window.addEventListener('load', function () { setTimeout(go, 80); });
  });
  $$('[data-vt]').forEach(function (r) { var b = $$('.vt-tab', r), p = $$('.vt-pane', r); b.forEach(function (x, i) { x.addEventListener('click', function () { on(b, i); on(p, i); keepInView(x); }); }); });
  $$('[data-tb]').forEach(function (r) {
    var b = $$('.tb-t', r), p = $$('.tb-p', r); p.forEach(function (x) { stagger(x, '.tb-i'); });
    var first = $('.tb-t.is-active', r); if (first) first.parentNode.scrollLeft = first.offsetLeft - first.parentNode.offsetLeft - 16;
    b.forEach(function (x, i) {
      x.addEventListener('click', function () { on(b, i); on(p, i); b.forEach(function (y, k) { y.setAttribute('aria-selected', k === i); }); keepInView(x); });
      x.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = b[(i + d + b.length) % b.length]; n.focus(); n.click(); } });
    });
  });
  $$('[data-ind]').forEach(function (r) {
    var b = $$('.in-b', r), im = $$('.ind-v img', r), h = $('.ind-c h3', r), d = $('.ind-c p', r);
    b.forEach(function (x, i) { ['click', fine ? 'mouseenter' : 'focus'].forEach(function (ev) { x.addEventListener(ev, function () { on(b, i); on(im, i); h.textContent = x.textContent.trim(); d.textContent = x.dataset.d; }); }); });
  });
  $$('[data-plans]').forEach(function (r) { var b = $$('.pl-sw button', r); b.forEach(function (x, i) { x.addEventListener('click', function () { on(b, i); $('.pl', r).dataset.show = x.dataset.p; }); }); });

  /* ---------- forms (front end only: connect your form service where marked) ---------- */
  $$('[data-pform]').forEach(function (f) {
    var lbl = $('.pf-lbl', f), orig = lbl ? lbl.textContent : '';
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var ok = true;
      $$('[required]', f).forEach(function (i) { var bad = !i.checkValidity(); i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } });
      if (!ok) return;
      f.classList.add('is-sending'); if (lbl) lbl.textContent = 'Sending…';
      // TODO: send new FormData(f) to your backend or form service here, then show the thank-you message
      setTimeout(function () { f.classList.remove('is-sending'); f.classList.add('is-done'); if (lbl) lbl.textContent = orig; }, 1200);
    });
    $$('input,textarea,select', f).forEach(function (i) { i.addEventListener('input', function () { i.classList.remove('bad'); }); });
    var again = $('.pf-again', f); if (again) again.addEventListener('click', function () { f.reset(); f.classList.remove('is-done'); });
  });
  var m = $('#quote');
  if (m) {
    var card = $('.qm-card', m), last;
    var openQ = function (e) {
      if (e) e.preventDefault(); last = document.activeElement; m.hidden = false; body.classList.add('qm-on');
      var a = e && e.currentTarget, want = a && a.dataset ? a.dataset.service : '', h1 = $('.crumb [aria-current]'), sel = $('select', m), det = $('textarea', m);
      if (h1 && !sel.value) $$('option', sel).forEach(function (o) { if (o.textContent === h1.textContent) sel.value = o.value; });
      if (want && (!det.value || det.dataset.auto)) { det.value = "I'd like to know more about: " + want; det.dataset.auto = 1; }
      setTimeout(function () { $('input', m).focus(); }, 60);
    };
    var closeQ = function () { m.hidden = true; body.classList.remove('qm-on'); if (card.classList.contains('is-done')) { card.reset(); card.classList.remove('is-done'); } if (last) last.focus({ preventScroll: true }); };
    $$('[data-quote]').forEach(function (a) { a.addEventListener('click', openQ); });
    $$('[data-qclose]', m).forEach(function (b) { b.addEventListener('click', closeQ); });
    document.addEventListener('keydown', function (e) {
      if (m.hidden) return; if (e.key === 'Escape') closeQ();
      if (e.key === 'Tab') { var fo = $$('button,input,select,textarea', card).filter(function (x) { return x.offsetParent; }), a = fo[0], z = fo[fo.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    if (location.hash === '#quote') openQ();
  }

  /* ---------- scroll-linked: header, progress bar, process line, back to top ---------- */
  var prog = $('.sprog'), top = $('.to-top'), prs = $$('[data-pr]').map(function (el) { return { el: el, li: $$('li', el), ln: $('.pr-line i', el) }; }), queued = false;
  function frame() {
    queued = false; var y = window.scrollY, H = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('is-stuck', y > 20 || !$('.hero'));
    if (prog) prog.style.transform = 'scaleX(' + (H > 0 ? Math.min(1, y / H) : 0) + ')';
    if (top) top.classList.toggle('is-on', y > 900);
    prs.forEach(function (p) {
      var r = p.el.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
      var v = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .5))); if (still) v = 1;
      if (p.ln) p.ln.parentNode.style.setProperty('--p', v);
      p.li.forEach(function (l, i) { l.classList.toggle('is-on', v >= i / p.li.length + .04); });
    });
  }
  window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener('resize', frame); frame();

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !still) {
    // headlines: split into words, each rises from its own mask
    var n; var split = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) { var fr = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) return fr.appendChild(document.createTextNode(' ')); var o = document.createElement('span'), s = document.createElement('span'); o.className = 'wd'; s.textContent = w; s.style.setProperty('--w', n++); o.appendChild(s); fr.appendChild(o); }); node.replaceChild(fr, c); }
        else if (c.nodeType === 1 && c.tagName !== 'BR') split(c);
      });
    };
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.display,.h2').forEach(function (h) { n = 0; h.setAttribute('aria-label', h.textContent.trim()); split(h); io.observe(h); });
    var groups = '.cred,.svc,.capc,.case,.ifeat,.irow,.fq,.kn,.card,.rl,.pr li,.in-b,.app,.mv-i,.tr,.fw-n,.fw-m,.ab-img,.ab-tabs,.sl-side,.sl-main,.vt,.dp,.pl,.dg-vis,.sp-copy,.pform,.ind-v,.wide-img-w,.strip,.sh-r,.ey';
    $$(groups).forEach(function (el) {
      if (el.closest('.hero') || el.closest('.hdr')) return;
      var sib = Array.prototype.filter.call(el.parentNode.children, function (x) { return x.classList[0] === el.classList[0]; });
      el.style.setProperty('--i', Math.min(sib.indexOf(el), 6)); el.classList.add('rv-in'); io.observe(el);
      // hand hover transitions back to the card once it has appeared
      el.addEventListener('transitionend', function done(e) { if (e.target !== el || !el.classList.contains('in')) return; el.classList.remove('rv-in', 'in'); el.removeEventListener('transitionend', done); });
    });
  }

  /* ---------- pointer effects (mouse only) ---------- */
  if (fine && !still) {
    $$('.card,.rl,.cred,.capc,.app,.wst,.in-b,.tt-tile').forEach(function (c) { c.classList.add('spot'); if (getComputedStyle(c).position === 'static') c.style.position = 'relative'; c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }); });
    $$('.btn--red').forEach(function (b) { b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .12 + 'px,' + (e.clientY - r.top - r.height / 2) * .22 + 'px)'; }); b.addEventListener('pointerleave', function () { b.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1),background .25s'; b.style.transform = ''; }); });
    var tilt = $('[data-tilt]'), hero = $('.hero');
    if (tilt && hero) {
      var tx = 0, ty = 0, cx = 0, cy = 0, run = false;
      var loop = function () { cx += (tx - cx) * .08; cy += (ty - cy) * .08; tilt.style.transform = 'perspective(1100px) rotateY(' + cx * 9 + 'deg) rotateX(' + -cy * 7 + 'deg) translate3d(' + cx * 14 + 'px,' + cy * 10 + 'px,0)'; if (Math.abs(tx - cx) + Math.abs(ty - cy) > .002) requestAnimationFrame(loop); else run = false; };
      hero.addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; if (!run) { run = true; requestAnimationFrame(loop); } });
      hero.addEventListener('pointerleave', function () { tx = ty = 0; if (!run) { run = true; requestAnimationFrame(loop); } });
    }
  }
});
