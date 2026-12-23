// Tavish Infotech — Oracle Database · Service-3 (V5) interactions
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = () => window.matchMedia('(min-width: 1201px)').matches;

  /* ---------- scroll progress + sticky header ---------- */
  const hd = $('.hd'), bar = $('.progress span'), word = $('.ft-word');
  const onScroll = () => {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.setProperty('--p', p.toFixed(4));
    hd.classList.toggle('is-stuck', h.scrollTop > 10);
    if (word) {
      const r = word.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .7)));
      word.style.setProperty('--fw', (v * 100).toFixed(1) + '%');
    }
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- dropdowns (hover on desktop, tap on mobile) ---------- */
  const dds = $$('.dd'), scrim = $('.scrim');
  const closeAll = except => dds.forEach(d => { if (d !== except) { d.classList.remove('is-open'); d.querySelector('.nav-a').setAttribute('aria-expanded', 'false'); } });
  dds.forEach(dd => {
    const btn = dd.querySelector('.nav-a'); let t;
    const set = v => { dd.classList.toggle('is-open', v); btn.setAttribute('aria-expanded', v); };
    dd.addEventListener('mouseenter', () => { if (desktop()) { clearTimeout(t); closeAll(dd); set(true); } });
    dd.addEventListener('mouseleave', () => { if (desktop()) t = setTimeout(() => set(false), 160); });
    btn.addEventListener('click', () => { const v = !dd.classList.contains('is-open'); closeAll(dd); set(v); });
  });
  document.addEventListener('click', ev => { if (desktop() && !ev.target.closest('.dd')) closeAll(); });

  /* ---------- mobile menu ---------- */
  const burger = $('.burger'), nav = $('#nav');
  const menu = v => { document.body.classList.toggle('menu-open', v); burger.setAttribute('aria-expanded', v); if (!v) closeAll(); };
  burger.addEventListener('click', () => menu(!document.body.classList.contains('menu-open')));
  scrim.addEventListener('click', () => menu(false));
  $$('#nav a').forEach(a => a.addEventListener('click', () => { menu(false); closeAll(); }));
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { menu(false); closeAll(); } });
  addEventListener('resize', () => { if (desktop()) menu(false); });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, .pg').forEach(el => io.observe(el));

  /* ---------- count up ---------- */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, end = parseInt(el.dataset.count, 10), pad = el.dataset.count.length;
    if (reduce) return;
    const t0 = performance.now(), dur = 1400;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = String(v).padStart(pad, '0');
      if (k < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0'.padStart(pad, '0'); requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- sub-nav scrollspy ---------- */
  const spies = $$('[data-spy]'), subN = $('.sub-n');
  const targets = spies.map(a => document.getElementById(a.dataset.spy)).filter(Boolean);
  const spy = () => {
    const y = innerHeight * .35; let cur = null;
    targets.forEach(t => { if (t.getBoundingClientRect().top <= y) cur = t.id; });
    spies.forEach(a => {
      const on = a.dataset.spy === cur;
      if (on && !a.classList.contains('is-on')) subN.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
      a.classList.toggle('is-on', on);
    });
  };
  addEventListener('scroll', spy, { passive: true }); spy();

  /* ---------- generic auto-play stepper ---------- */
  function stepper({ root, items, onSet, dur, pauseEl }) {
    if (!root || !items.length) return;
    let i = 0, t, paused = false, seen = false;
    const set = n => { i = (n + items.length) % items.length; onSet(i); schedule(); };
    const schedule = () => { clearTimeout(t); if (!paused && seen && !reduce) t = setTimeout(() => set(i + 1), dur); };
    items.forEach((it, n) => it.addEventListener('click', () => set(n)));
    (pauseEl || root).addEventListener('mouseenter', () => { paused = true; clearTimeout(t); root.classList.add('is-paused'); });
    (pauseEl || root).addEventListener('mouseleave', () => { paused = false; root.classList.remove('is-paused'); schedule(); });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) set(i); else clearTimeout(t); }, { threshold: .3 }).observe(root);
    return { set, get: () => i };
  }

  /* Data Guard topology */
  const dgVis = $('.dg-vis'), dgItems = $$('.dg-i');
  stepper({ root: $('.dg-g'), items: dgItems, dur: 6000, onSet: n => {
    dgItems.forEach((b, k) => { b.classList.toggle('is-on', k === n); b.classList.remove('x'); void b.offsetWidth; });
    dgVis.dataset.step = n + 1;
  }});

  /* Engagement models */
  const ems = $$('.em'), eps = $$('.ep');
  stepper({ root: $('.eg'), items: ems, dur: 7000, onSet: n => {
    ems.forEach((b, k) => { b.classList.remove('is-on'); void b.offsetWidth; b.classList.toggle('is-on', k === n); });
    eps.forEach((p, k) => p.classList.toggle('is-on', k === n));
  }});

  /* Testimonials */
  const tsl = $$('.ts'), dots = $$('.tq-dots button'), cnt = $('.tq-c b');
  const tq = stepper({ root: $('.tq'), items: dots, dur: 6000, pauseEl: $('.tq-r'), onSet: n => {
    tsl.forEach((s, k) => s.classList.toggle('is-on', k === n));
    dots.forEach((d, k) => { d.classList.remove('is-on'); void d.offsetWidth; d.classList.toggle('is-on', k === n); d.classList.toggle('is-done', k < n); });
    cnt.textContent = n + 1;
  }});
  if (tq) {
    $('.tq-next').addEventListener('click', () => tq.set(tq.get() + 1));
    $('.tq-prev').addEventListener('click', () => tq.set(tq.get() - 1));
    let x0 = null; const r = $('.tq-r');
    r.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    r.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) tq.set(tq.get() + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- simple tab groups ---------- */
  function tabs(btnSel, paneSel) {
    const bs = $$(btnSel), ps = $$(paneSel);
    bs.forEach((b, k) => b.addEventListener('click', () => {
      bs.forEach(x => x.classList.toggle('is-on', x === b));
      ps.forEach((p, j) => p.classList.toggle('is-on', j === k));
    }));
  }
  tabs('.mt', '.mp');
  tabs('.tt', '.tp');

  /* Support plans: tier switch on tablet/mobile */
  const ptab = $('.ptab'), seg = $$('.seg button');
  seg.forEach(b => b.addEventListener('click', () => { seg.forEach(x => x.classList.toggle('is-on', x === b)); ptab.dataset.c = b.dataset.c; }));
  $$('.ptab [data-c]').forEach(c => {
    c.addEventListener('mouseenter', () => { if (desktop()) $$('.ptab [data-c="' + c.dataset.c + '"]').forEach(x => x.style.background = '#ffffff0d'); });
    c.addEventListener('mouseleave', () => $$('.ptab [data-c]').forEach(x => x.style.background = ''));
  });

  /* ---------- services index: categories as tabs + search ---------- */
  const sx = $('.sx'), q = $('.sx-s input'), cards = $$('.sv'), groups = $$('.sg'), cats = $$('.sx-c'), shown = $('[data-shown]'), empty = $('.sx-empty');
  if (sx) {
    const navBox = $('.sx-nav');
    const show = (k, scroll) => {
      groups.forEach((g, j) => g.classList.toggle('is-cur', j === k));
      cats.forEach((c, j) => c.classList.toggle('is-on', j === k));
      $$('.sv', groups[k]).forEach(c => c.classList.add('rv-in'));
      if (navBox.scrollWidth > navBox.clientWidth) navBox.scrollTo({ left: cats[k].offsetLeft - 12, behavior: 'smooth' });
      if (scroll) {
        const top = $('.sx-main').getBoundingClientRect().top;
        if (top < 120 || top > innerHeight * .6) scrollTo({ top: scrollY + top - (desktop() ? 150 : 250), behavior: 'smooth' });
      }
    };
    cats.forEach((c, k) => c.addEventListener('click', ev => {
      ev.preventDefault();
      if (q.value) { q.value = ''; q.dispatchEvent(new Event('input')); }
      show(k, true);
    }));
    $$('[data-go]').forEach(b => b.addEventListener('click', () => show(+b.dataset.go, true)));
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase(); let n = 0;
      sx.classList.toggle('is-search', !!v);
      cards.forEach(c => { const ok = !v || c.dataset.q.includes(v); c.classList.toggle('is-hide', !ok); if (ok) { n++; c.classList.add('rv-in'); } });
      groups.forEach((g, k) => { const any = $$('.sv:not(.is-hide)', g).length > 0; g.classList.toggle('is-hide', !any); cats[k].classList.toggle('is-empty', !!v && !any); });
      shown.textContent = n; empty.hidden = n > 0;
    });
  }

  /* ---------- FAQ ---------- */
  const fqs = $$('.fq');
  fqs.forEach(f => f.querySelector('.fq-q').addEventListener('click', () => {
    const open = !f.classList.contains('is-open');
    fqs.forEach(o => { o.classList.remove('is-open'); o.querySelector('.fq-q').setAttribute('aria-expanded', 'false'); });
    f.classList.toggle('is-open', open); f.querySelector('.fq-q').setAttribute('aria-expanded', open);
  }));

  /* ---------- contact form ---------- */
  const form = $('[data-form]');
  if (form) {
    const fields = $$('.fld', form);
    const check = fl => { const inp = fl.querySelector('input'); if (!inp) return true; const ok = inp.checkValidity() && inp.value.trim() !== '' || !inp.required; fl.classList.toggle('is-bad', !ok); return ok; };
    fields.forEach(fl => { const inp = fl.querySelector('input'); if (inp) inp.addEventListener('blur', () => { if (inp.value) check(fl); }); if (inp) inp.addEventListener('input', () => fl.classList.contains('is-bad') && check(fl)); });
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const ok = fields.map(check).every(Boolean);
      if (!ok) { const bad = $('.is-bad input', form); bad && bad.focus(); return; }
      const sub = $('.cf-sub', form), lbl = $('span', sub);
      sub.classList.add('is-busy'); lbl.textContent = 'Sending…';
      setTimeout(() => { sub.classList.remove('is-busy'); lbl.textContent = 'Send Your Inquiry'; form.classList.add('is-done'); }, 1100);
    });
    $('[data-reset]', form).addEventListener('click', () => { form.reset(); form.classList.remove('is-done'); });
  }

  /* ---------- hero parallax (subtle) ---------- */
  const vis = $('.hero-vis');
  if (vis && !reduce && matchMedia('(hover:hover)').matches) {
    vis.addEventListener('mousemove', e => {
      const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.chip', vis).forEach((c, k) => c.style.translate = `${x * (12 + k * 8)}px ${y * (12 + k * 8)}px`);
    });
    vis.addEventListener('mouseleave', () => $$('.chip', vis).forEach(c => c.style.translate = ''));
  }
})();
