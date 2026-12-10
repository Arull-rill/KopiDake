(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  $('#yr').textContent = new Date().getFullYear();

  // pecah huruf DAKE buat animasi
  const big = $('#heroBig');
  big.innerHTML = [...big.textContent].map((c, i) => `<span style="transition-delay:${i * 90}ms">${c}</span>`).join('');

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 });
  const startReveal = () => { big.classList.add('in'); $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); }); };

  // loader hitung 0-100
  const cnt = $('#count'), loader = $('#loader'); let n = 0;
  const t = setInterval(() => {
    n += Math.ceil(Math.random() * 7); if (n >= 100) { n = 100; clearInterval(t); setTimeout(() => { loader.classList.add('done'); setTimeout(startReveal, 450); }, 250); }
    cnt.textContent = n;
  }, 40);

  // navbar
  const nav = $('#nav'); addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });
  const links = $('#links'), burger = $('#burger');
  burger.onclick = () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu'); };
  $$('#links a').forEach(a => a.onclick = () => links.classList.remove('open'));

  // tabs menu
  $$('.tab').forEach(b => b.onclick = () => {
    $$('.tab').forEach(x => x.classList.toggle('on', x === b));
    $$('.menu-list').forEach(l => l.classList.toggle('on', l.id === b.dataset.t));
  });

  // cursor + tombol magnetik
  const cur = $('.cursor');
  addEventListener('pointermove', e => { cur.style.opacity = 1; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
  $$('a,button,.tile,.card').forEach(el => { el.addEventListener('pointerenter', () => cur.classList.add('big')); el.addEventListener('pointerleave', () => cur.classList.remove('big')); });
  $$('.mag').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });

  // parallax tipis di hero
  const hero = $('.hero');
  addEventListener('scroll', () => { if (scrollY < innerHeight) hero.style.transform = `translateY(${scrollY * .15}px)`; }, { passive: true });
})();
