// Tavish Infotech — V3 interactions (mega menu, mobile nav, tabs, filters, carousels, forms)
(function () {
  var desk = window.matchMedia('(min-width: 1201px)');
  var hdr = document.querySelector('.hdr'), nav = document.querySelector('.nav'), toggle = document.querySelector('.nav-toggle');
  var ind = document.querySelector('.nav-ind'), items = document.querySelectorAll('.has-mm');

  function closeAll() {
    items.forEach(function (li) { li.classList.remove('is-open'); li.querySelector('.nav-btn').setAttribute('aria-expanded', 'false'); });
    hdr.classList.remove('mm-open'); document.body.classList.remove('mm-on');
  }
  function open(li) {
    items.forEach(function (x) { if (x !== li) { x.classList.remove('is-open'); x.querySelector('.nav-btn').setAttribute('aria-expanded', 'false'); } });
    li.classList.add('is-open'); li.querySelector('.nav-btn').setAttribute('aria-expanded', 'true');
    if (desk.matches) {
      hdr.classList.add('mm-open'); document.body.classList.add('mm-on');
      var b = li.querySelector('.nav-btn').getBoundingClientRect(), bar = hdr.querySelector('.hdr-bar').getBoundingClientRect();
      ind.style.left = (b.left - bar.left + b.width / 2 - 12) + 'px'; ind.style.width = '24px';
    }
  }
  var t;
  items.forEach(function (li) {
    var btn = li.querySelector('.nav-btn');
    btn.addEventListener('click', function (e) { e.stopPropagation(); li.classList.contains('is-open') ? (desk.matches ? closeAll() : (li.classList.remove('is-open'), btn.setAttribute('aria-expanded', 'false'))) : open(li); });
    li.addEventListener('mouseenter', function () { if (desk.matches) { clearTimeout(t); open(li); } });
    li.addEventListener('mouseleave', function () { if (desk.matches) { t = setTimeout(closeAll, 150); } });
  });
  document.addEventListener('click', function (e) { if (desk.matches && !e.target.closest('.has-mm')) closeAll(); });
  document.querySelector('.mm-scrim').addEventListener('click', closeAll);

  function setMenu(o) { nav.classList.toggle('is-open', o); toggle.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (!o) closeAll(); }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); setMenu(false); } });
  desk.addEventListener('change', function () { setMenu(false); });

  // Tech stack tabs (auto-advance every 4s while idle)
  document.querySelectorAll('[data-ts]').forEach(function (ts) {
    var tabs = ts.querySelectorAll('.ts-tab'), panes = ts.querySelectorAll('.ts-grid'), cur = 0, timer, inView = false;
    function show(i) { cur = i; tabs.forEach(function (x, k) { x.classList.toggle('is-active', k === i); x.setAttribute('aria-selected', k === i); }); panes.forEach(function (p, k) { p.classList.toggle('is-active', k === i); }); }
    function auto() { clearInterval(timer); timer = setInterval(function () { if (inView) show((cur + 1) % tabs.length); }, 4000); }
    tabs.forEach(function (x, k) { x.addEventListener('click', function () { show(k); auto(); }); });
    ts.addEventListener('mouseenter', function () { clearInterval(timer); });
    ts.addEventListener('mouseleave', auto);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { inView = en[0].isIntersecting; }).observe(ts);
    auto();
  });

  // Insight filters
  var fp = document.querySelectorAll('.fpill'), ins = document.querySelectorAll('.ins'), empty = document.querySelector('.ins-empty');
  fp.forEach(function (p) {
    p.addEventListener('click', function () {
      fp.forEach(function (x) { x.classList.toggle('is-active', x === p); });
      var f = p.dataset.f, n = 0;
      ins.forEach(function (c) { var ok = f === 'All' || c.dataset.tags.split(' ').indexOf(f) > -1; c.hidden = !ok; if (ok) n++; });
      if (empty) empty.hidden = n > 0;
    });
  });

  // Featured work prev/next (swap rows)
  var grid = document.querySelector('.pj-grid');
  if (grid) document.querySelectorAll('.cc-prev,.cc-next').forEach(function (b) {
    b.addEventListener('click', function () {
      var rows = grid.querySelectorAll('.pj-row');
      grid.style.opacity = 0;
      setTimeout(function () { grid.appendChild(rows[0]); rows = grid.querySelectorAll('.pj-row'); rows[0].classList.remove('pj-row--rev'); rows[1].classList.add('pj-row--rev'); grid.style.opacity = 1; }, 200);
    });
  });
  if (grid) grid.style.transition = 'opacity .2s';

  // Generic tabs / accordions / segmented controls used on inner pages
  document.querySelectorAll('[data-acc]').forEach(function (acc) {
    acc.querySelectorAll('.acc-q').forEach(function (q) {
      q.addEventListener('click', function () {
        var it = q.parentElement, o = !it.classList.contains('is-open');
        acc.querySelectorAll('.acc-it').forEach(function (x) { x.classList.remove('is-open'); x.querySelector('.acc-q').setAttribute('aria-expanded', 'false'); });
        it.classList.toggle('is-open', o); q.setAttribute('aria-expanded', o);
      });
    });
  });
  document.querySelectorAll('[data-seg]').forEach(function (g) {
    g.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { g.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-active', x === b); }); }); });
  });
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; } f.classList.add('is-sent'); });
  });

  // Scroll reveal
  var rv = document.querySelectorAll('.sec-head,.svc,.pj,.diff,.testi,.ind,.ins,.stat');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }
})();
// Contact form (Empty → Filled → Sending… → Success)
(function () {
  var f = document.getElementById('cform'); if (!f) return;
  var send = f.querySelector('.cf-send'), lbl = f.querySelector('.cf-lbl'), consent = f.querySelector('[name=consent]');
  consent.addEventListener('change', function () { send.disabled = !consent.checked; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    f.querySelectorAll('input[required]').forEach(function (i) { var bad = !i.checkValidity(); i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } });
    if (!ok) return;
    f.classList.add('is-sending'); lbl.textContent = 'Sending…';
    setTimeout(function () { f.classList.remove('is-sending'); f.classList.add('is-done'); lbl.textContent = 'Send message'; }, 1200);
  });
  f.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', function () { i.classList.remove('bad'); }); });
  f.querySelector('.cf-again').addEventListener('click', function () { f.reset(); send.disabled = true; f.classList.remove('is-done'); });
})();
