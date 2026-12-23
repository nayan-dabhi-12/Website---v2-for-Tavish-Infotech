// Tavish Infotech — V4 interactions
(function () {
  var desk = window.matchMedia('(min-width: 1201px)');
  var hdr = document.querySelector('.hdr'), nav = document.querySelector('.nav'), tg = document.querySelector('.nav-tg');
  var dds = document.querySelectorAll('.dd'), scrim = document.querySelector('.mm-scrim');

  // sticky header state
  function stick() { hdr.classList.toggle('is-stuck', window.scrollY > 20 || !document.querySelector('.hero')); }
  window.addEventListener('scroll', stick, { passive: true }); stick();

  // dropdowns (Services mega menu, Hire Tech Talent)
  function closeAll() { dds.forEach(function (d) { d.classList.remove('is-open'); d.querySelector('.nav-it').setAttribute('aria-expanded', 'false'); }); document.body.classList.remove('mm-on'); hdr.classList.remove('menu-open'); }
  function open(d) {
    dds.forEach(function (x) { if (x !== d) { x.classList.remove('is-open'); x.querySelector('.nav-it').setAttribute('aria-expanded', 'false'); } });
    d.classList.add('is-open'); d.querySelector('.nav-it').setAttribute('aria-expanded', 'true');
    if (desk.matches) { hdr.classList.add('menu-open'); if (d.classList.contains('dd--mega')) document.body.classList.add('mm-on'); else document.body.classList.remove('mm-on'); }
  }
  var t;
  dds.forEach(function (d) {
    var b = d.querySelector('.nav-it');
    b.addEventListener('click', function (e) { e.stopPropagation(); if (d.classList.contains('is-open')) { if (desk.matches) closeAll(); else { d.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); } } else open(d); });
    d.addEventListener('mouseenter', function () { if (desk.matches) { clearTimeout(t); open(d); } });
    d.addEventListener('mouseleave', function () { if (desk.matches) t = setTimeout(closeAll, 150); });
  });
  document.addEventListener('click', function (e) { if (desk.matches && !e.target.closest('.dd')) closeAll(); });
  if (scrim) scrim.addEventListener('click', closeAll);
  document.querySelectorAll('[data-mm-open]').forEach(function (a) { a.addEventListener('click', function (e) { if (!desk.matches) return; e.preventDefault(); e.stopPropagation(); window.scrollTo({ top: 0, behavior: 'smooth' }); open(document.querySelector('.dd--mega')); }); });

  function setMenu(o) { nav.classList.toggle('is-open', o); tg.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; hdr.classList.toggle('menu-open', o); if (!o) dds.forEach(function (d) { d.classList.remove('is-open'); }); }
  tg.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); closeAll(); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); setMenu(false); } });
  desk.addEventListener('change', function () { setMenu(false); closeAll(); });

  // count-up
  var counts = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return; cio.unobserve(x.target);
        var el = x.target, txt = el.dataset.count, n = parseInt(txt, 10);
        if (isNaN(n) || txt.indexOf('/') > -1) return;
        var t0 = null; (function step(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1200); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
      });
    }, { threshold: .5 });
    counts.forEach(function (c) { cio.observe(c); });
  }

  // generic helper: auto-playing selector
  function selector(items, onShow, ms, root) {
    var cur = 0, timer, vis = true;
    function show(i) { cur = (i + items.length) % items.length; items.forEach(function (x, k) { x.classList.toggle('is-active', k === cur); }); if (onShow) onShow(cur); }
    function play() { clearInterval(timer); if (ms) timer = setInterval(function () { if (vis) show(cur + 1); }, ms); }
    items.forEach(function (x, k) { x.addEventListener('click', function () { show(k); play(); }); });
    if (root && 'IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(root);
    play();
    return { show: show, play: play, stop: function () { clearInterval(timer); }, get cur() { return cur; } };
  }

  // about tabs
  document.querySelectorAll('[data-abtabs]').forEach(function (r) {
    var panes = r.querySelectorAll('.ab-pane');
    selector(Array.prototype.slice.call(r.querySelectorAll('.ab-tab')), function (i) { panes.forEach(function (p, k) { p.classList.toggle('is-active', k === i); }); }, 0);
  });
  // why reasons: auto-play 4.5s, click or hover
  document.querySelectorAll('[data-rsns]').forEach(function (r) {
    var it = Array.prototype.slice.call(r.querySelectorAll('.rsn'));
    var s = selector(it, null, 4500, r);
    it.forEach(function (x, k) { x.addEventListener('mouseenter', function () { if (desk.matches) { s.show(k); s.play(); } }); });
  });
  // tech tabs
  document.querySelectorAll('[data-tt]').forEach(function (r) {
    var panes = r.querySelectorAll('.tt-pane');
    var s = selector(Array.prototype.slice.call(r.querySelectorAll('.tt-tab')), function (i) { panes.forEach(function (p, k) { p.classList.toggle('is-active', k === i); }); }, 0);
    document.querySelectorAll('[data-tabgo]').forEach(function (a) { a.addEventListener('click', function () { s.show(+a.dataset.tabgo); }); });
  });
  // approach story
  document.querySelectorAll('[data-ap]').forEach(function (r) {
    var steps = Array.prototype.slice.call(r.querySelectorAll('.ap-step')), segs = r.querySelectorAll('.ap-prog i');
    var big = r.querySelector('.ap-big'), lbl = r.querySelector('.ap-lbl'), get = r.querySelector('.ap-get');
    var s = selector(steps, function (i) {
      var n = ('0' + (i + 1)).slice(-2); big.textContent = n; lbl.textContent = 'Step ' + n + ' / 05'; get.textContent = steps[i].dataset.get;
      segs.forEach(function (g, k) { g.classList.toggle('is-on', k <= i); });
    }, 4500, r);
    steps.forEach(function (x, k) { x.addEventListener('mouseenter', function () { if (desk.matches) { s.show(k); s.play(); } }); });
  });
  // reviews slider (auto 6s)
  document.querySelectorAll('[data-rv]').forEach(function (r) {
    var track = r.querySelector('.rv-track'), slides = r.querySelectorAll('.rv-slide'), dots = r.querySelectorAll('.rv-dots button'), cnt = r.querySelector('.rv-cnt'), cur = 0, timer;
    function show(i) { cur = (i + slides.length) % slides.length; var w = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0); track.style.transform = 'translateX(' + (-cur * w) + 'px)'; slides.forEach(function (s, k) { s.classList.toggle('is-active', k === cur); }); dots.forEach(function (d, k) { d.classList.toggle('is-active', k === cur); }); cnt.textContent = '0' + (cur + 1) + ' / 0' + slides.length; }
    function play() { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 6000); }
    r.querySelector('.rv-prev').addEventListener('click', function () { show(cur - 1); play(); });
    r.querySelector('.rv-next').addEventListener('click', function () { show(cur + 1); play(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); play(); }); });
    window.addEventListener('resize', function () { show(cur); });
    var x0 = null; track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    play();
  });
  // case studies arrows: rotate order
  var cg = document.querySelector('[data-cases]');
  if (cg) {
    function rot(dir) { cg.style.opacity = 0; setTimeout(function () { var c = cg.children; if (dir > 0) cg.appendChild(c[0]); else cg.insertBefore(c[c.length - 1], c[0]); cg.style.opacity = 1; }, 220); }
    document.querySelector('.sl-next').addEventListener('click', function () { rot(1); });
    document.querySelector('.sl-prev').addEventListener('click', function () { rot(-1); });
  }
  // global presence: hover region ↔ pin
  document.querySelectorAll('.rg').forEach(function (rg) {
    var pin = document.querySelector('.pin[data-pin="' + rg.dataset.pin + '"]');
    rg.addEventListener('mouseenter', function () { pin && pin.classList.add('is-on'); rg.classList.add('is-on'); });
    rg.addEventListener('mouseleave', function () { pin && pin.classList.remove('is-on'); rg.classList.remove('is-on'); });
  });
  // insights feed filters
  document.querySelectorAll('[data-ifeed]').forEach(function (r) {
    var rows = r.querySelectorAll('.irow'), fls = r.querySelectorAll('.ifl');
    function apply(f) { var n = 0; rows.forEach(function (x) { var ok = (f === 'all' || x.dataset.t.split(' ').indexOf(f) > -1) && n < 4; x.hidden = !ok; if (ok) n++; }); }
    fls.forEach(function (b) { b.addEventListener('click', function () { fls.forEach(function (x) { x.classList.toggle('is-active', x === b); }); apply(b.dataset.f); }); });
    apply('all');
  });
  // FAQ (one open at a time)
  document.querySelectorAll('.fq').forEach(function (f, i, all) {
    f.querySelector('.fq-q').addEventListener('click', function () {
      var o = !f.classList.contains('is-open');
      all.forEach(function (x) { x.classList.remove('is-open'); x.querySelector('.fq-q').setAttribute('aria-expanded', 'false'); });
      f.classList.toggle('is-open', o); this.setAttribute('aria-expanded', o);
    });
  });
  // project / consultation forms: chips toggle · focus · submit → thank-you
  document.querySelectorAll('[data-pform]').forEach(function (f) {
    var lbl = f.querySelector('.pf-lbl'), orig = lbl ? lbl.textContent : '';
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var ok = true;
      f.querySelectorAll('[required]').forEach(function (i) { var bad = !i.checkValidity(); i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } });
      if (!ok) return;
      f.classList.add('is-sending'); if (lbl) lbl.textContent = 'Sending…';
      setTimeout(function () { f.classList.remove('is-sending'); f.classList.add('is-done'); if (lbl) lbl.textContent = orig; }, 1200);
    });
    f.querySelectorAll('input,textarea,select').forEach(function (i) { i.addEventListener('input', function () { i.classList.remove('bad'); }); });
    var again = f.querySelector('.pf-again'); if (again) again.addEventListener('click', function () { f.reset(); f.classList.remove('is-done'); });
  });
  // reveal on scroll
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.sh,.cred,.svc,.capc,.case,.ifeat,.irow,.fq,.kn-band').forEach(function (el) { el.classList.add('rv-in'); io.observe(el); });
  }
})();
// consultation modal
(function () {
  var m = document.getElementById('quote'); if (!m) return;
  var card = m.querySelector('.qm-card'), last;
  function open(e) { if (e) e.preventDefault(); last = document.activeElement; m.hidden = false; document.body.classList.add('qm-on'); setTimeout(function () { m.querySelector('input').focus(); }, 60); }
  function close() { m.hidden = true; document.body.classList.remove('qm-on'); if (card.classList.contains('is-done')) { card.reset(); card.classList.remove('is-done'); } if (last) last.focus(); }
  document.querySelectorAll('[data-quote]').forEach(function (a) { a.addEventListener('click', open); });
  m.querySelectorAll('[data-qclose]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  if (location.hash === '#quote') open();
})();
