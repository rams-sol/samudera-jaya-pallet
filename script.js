const WA = '6281234567890'; // ganti dengan nomor WhatsApp asli
document.querySelectorAll('.wa').forEach(a => {
  a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.msg || 'Halo, saya mau tanya pallet plastik bekas')}`;
  a.target = '_blank'; a.rel = 'noopener';
});
const nav = document.querySelector('header nav'), burger = document.getElementById('burger');
burger.onclick = () => burger.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); };
const links = [...nav.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });

const header = document.querySelector('header');
addEventListener('scroll', () => header.classList.toggle('stuck', scrollY > 10), { passive: true });
addEventListener('keydown', e => { if (e.key === 'Escape') nav.onclick(); });

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    io.unobserve(el);
    // lepas kelas animasi supaya efek hover tetap normal
    el.addEventListener('transitionend', ev => { if (ev.target === el && ev.propertyName === 'opacity') el.classList.remove('rv', 'in'); });
  }), { threshold: 0.12 });
  document.querySelectorAll('h2, #quote, .usp li, .grid .card, .about div, .about > img, .steps li, .gal figure, .testi .card, details, .cols > div')
    .forEach(el => {
      el.style.setProperty('--d', ([...el.parentElement.children].indexOf(el) % 5) * 0.09 + 's');
      el.classList.add('rv');
      io.observe(el);
    });
}

document.getElementById('quote').addEventListener('submit', e => {
  e.preventDefault();
  const isi = [...new FormData(e.target)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Halo, saya minta penawaran palet.\n' + isi)}`, '_blank', 'noopener');
});
