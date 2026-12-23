// Tavish Infotech — Home page interactions
(function () {
  // Sticky header after hero
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-sticky', window.scrollY > 120);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

  // Services mega menu: hover on desktop, tap on mobile
  const mega = document.querySelector('.has-mega');
  if (mega) {
    const btn = mega.querySelector('.nav-mega-btn');
    const desktop = () => window.matchMedia('(min-width: 1201px)').matches;
    let t;
    const open = v => { mega.classList.toggle('is-open', v); btn.setAttribute('aria-expanded', v); };
    mega.addEventListener('mouseenter', () => { if (desktop()) { clearTimeout(t); open(true); } });
    mega.addEventListener('mouseleave', () => { if (desktop()) t = setTimeout(() => open(false), 150); });
    btn.addEventListener('click', () => open(!mega.classList.contains('is-open')));
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') open(false); });
    document.addEventListener('click', ev => { if (desktop() && !mega.contains(ev.target)) open(false); });
    mega.querySelectorAll('.mm-tech').forEach(b => b.addEventListener('mouseenter', () => {
      mega.querySelectorAll('.mm-tech').forEach(x => x.classList.remove('is-active')); b.classList.add('is-active');
    }));
  }

  // Data Guard list: highlight on click
  document.querySelectorAll('.dg-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.dg-item').forEach(i => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });

  // Services chips → scroll the services box to that group
  const scrollBox = document.querySelector('.svc-scroll');
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const target = document.getElementById(chip.dataset.target);
      if (target && scrollBox) scrollBox.scrollTo({ top: target.offsetTop - scrollBox.offsetTop, behavior: 'smooth' });
    });
  });

  // Industries tiles
  const indTitle = document.getElementById('ind-title');
  document.querySelectorAll('.ind-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      document.querySelectorAll('.ind-tile').forEach(t => t.classList.remove('is-active'));
      tile.classList.add('is-active');
      if (indTitle) indTitle.textContent = tile.dataset.title;
    });
  });

  // Testimonials slider
  const track = document.querySelector('.t-track');
  if (track) {
    const cards = track.children;
    const cur = document.querySelector('.slider-count .cur');
    const tot = document.querySelector('.slider-count .tot');
    tot.textContent = cards.length;
    const step = () => cards[0].getBoundingClientRect().width + 24;
    document.querySelector('.nav-next').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    document.querySelector('.nav-prev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    track.addEventListener('scroll', () => {
      cur.textContent = Math.min(cards.length, Math.round(track.scrollLeft / step()) + 1);
    }, { passive: true });
  }

  // Tech stack tabs
  document.querySelectorAll('.tech-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tech-tab').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
    });
  });

  // FAQ: only one open at a time
  const faqs = document.querySelectorAll('.faq');
  faqs.forEach(f => f.addEventListener('toggle', () => {
    if (f.open) faqs.forEach(o => { if (o !== f) o.open = false; });
  }));
})();

// Generic "one active in a group" for tabs and cards (Fusion / APEX / Cloud pages)
(function () {
  ['.mod-tab', '.glow-card', '.app-card', '.tech-tab'].forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.addEventListener('click', () => {
      el.parentElement.querySelectorAll(sel).forEach(x => x.classList.remove('is-active'));
      el.classList.add('is-active');
    }));
  });
})();

// APEX department list
(function () {
  const t = document.getElementById('dept-title');
  document.querySelectorAll('.dept').forEach(d => d.addEventListener('click', () => {
    document.querySelectorAll('.dept').forEach(x => x.classList.remove('is-active'));
    d.classList.add('is-active');
    if (t) t.textContent = d.querySelector('span').textContent;
  }));
})();
