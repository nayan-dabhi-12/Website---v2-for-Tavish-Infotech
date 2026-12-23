// Tavish Infotech — Home-1 (V2) interactions
(function () {
  var desk = window.matchMedia('(min-width: 1201px)');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); closeAll(); }); });
  desk.addEventListener('change', function () { setMenu(false); closeAll(); });

  // Dropdowns: hover on desktop, click everywhere
  var dds = document.querySelectorAll('.has-dd');
  function closeAll(except) { dds.forEach(function (d) { if (d !== except) { d.classList.remove('is-open'); d.querySelector('.nav-item').setAttribute('aria-expanded', 'false'); } }); }
  dds.forEach(function (d) {
    var btn = d.querySelector('.nav-item'), t;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !d.classList.contains('is-open');
      closeAll(d); d.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open);
    });
    d.addEventListener('mouseenter', function () { if (!desk.matches) return; clearTimeout(t); closeAll(d); d.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); });
    d.addEventListener('mouseleave', function () { if (!desk.matches) return; t = setTimeout(function () { d.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }, 150); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); setMenu(false); } });

  // Active nav link on scroll
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-list > li > a.nav-item[href^="#"]'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var y = window.scrollY + 120, idx = 0;
    targets.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === idx); });
  }
  window.addEventListener('scroll', spy, { passive: true }); spy();

  // Testimonials carousel
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.t-track'), cards = track.children, dotsBox = c.querySelector('.t-dots');
    function perView() { return Math.max(1, Math.round(track.clientWidth / cards[0].getBoundingClientRect().width)); }
    function pages() { return Math.max(1, cards.length - perView() + 1); }
    function step() { return cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth; }
    function cur() { return Math.round(track.scrollLeft / step()); }
    function build() {
      dotsBox.innerHTML = '';
      for (var i = 0; i < pages(); i++) {
        var b = document.createElement('button'); b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        (function (i) { b.addEventListener('click', function () { go(i); }); })(i);
        dotsBox.appendChild(b);
      }
      mark();
    }
    function mark() { var n = cur(); Array.prototype.forEach.call(dotsBox.children, function (d, i) { d.classList.toggle('is-active', i === n); }); }
    function go(i) { var p = pages(); i = (i + p) % p; track.scrollTo({ left: i * step() }); }
    c.querySelector('.t-prev').addEventListener('click', function () { go(cur() - 1); });
    c.querySelector('.t-next').addEventListener('click', function () { go(cur() + 1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
    window.addEventListener('resize', build);
    build();
  });

  // Insights filter
  var pills = document.querySelectorAll('.pill'), cardsI = document.querySelectorAll('.ins-card'), grid = document.querySelector('.ins-grid');
  pills.forEach(function (p) {
    p.addEventListener('click', function () {
      pills.forEach(function (x) { x.classList.toggle('is-active', x === p); });
      var cat = p.dataset.cat, shown = 0;
      cardsI.forEach(function (card) { var ok = cat === 'All' || card.dataset.cat === cat; card.hidden = !ok; if (ok) shown++; });
      var empty = grid.querySelector('.ins-empty');
      if (!shown && !empty) { empty = document.createElement('p'); empty.className = 'ins-empty'; grid.appendChild(empty); }
      if (empty) { empty.textContent = shown ? '' : 'New articles in “' + cat + '” are coming soon.'; empty.hidden = !!shown; }
    });
  });

  // FAQ accordion (one open at a time)
  var faqs = document.querySelectorAll('.faq');
  faqs.forEach(function (f) {
    f.querySelector('.faq-q').addEventListener('click', function () {
      var open = !f.classList.contains('is-open');
      faqs.forEach(function (x) { x.classList.remove('is-open'); x.querySelector('.faq-q').setAttribute('aria-expanded', 'false'); });
      f.classList.toggle('is-open', open); this.setAttribute('aria-expanded', open);
    });
  });
})();
