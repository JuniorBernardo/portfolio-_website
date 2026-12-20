// ---------- header / menu ----------
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 40));

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
}));

// ---------- link ativo conforme a seção ----------
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

// ---------- efeito de digitação ----------
const roles = [
  ['Sou', 'Desenvolvedor RPA'],
  ['Sou', 'Desenvolvedor Python'],
  ['Faço', 'automação com Airflow'],
  ['Faço', 'integrações com ERP'],
  ['Crio', 'assistentes com IA (LLMs e RAG)']
];
const pre = document.getElementById('pre');
const typed = document.getElementById('typed');
let r = 0, c = 0, deleting = false;
(function type() {
  const [prefix, word] = roles[r];
  pre.textContent = prefix;
  typed.textContent = word.slice(0, c);
  let delay = deleting ? 45 : 90;
  if (!deleting && c === word.length) { deleting = true; delay = 1500; }
  else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
  else c += deleting ? -1 : 1;
  setTimeout(type, delay);
})();

// ---------- filtro de projetos ----------
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === btn));
  const f = btn.dataset.f;
  document.querySelectorAll('#projects .project').forEach(p => {
    p.classList.toggle('hide', f !== 'all' && !p.dataset.cat.split(' ').includes(f));
  });
});

// ---------- animação ao rolar ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + 'ms';
  io.observe(el);
});

// ---------- foto opcional: coloque assets/foto.jpg para substituir a ilustração ----------
const probe = new Image();
probe.onload = () => {
  probe.alt = 'Foto de João Carlos';
  document.getElementById('ovalArt').replaceWith(probe);
};
probe.src = 'assets/foto.jpg';

document.getElementById('year').textContent = new Date().getFullYear();

// ---------- tempo de experiência (calculado a partir da data de início) ----------
function span(from, to) {
  let m = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth();
  if (to.getDate() < from.getDate()) m--;
  m = Math.max(m, 0);
  const y = Math.floor(m / 12), mo = m % 12;
  const a = y ? `${y} ${y > 1 ? 'anos' : 'ano'}` : '';
  const b = mo ? `${mo} ${mo > 1 ? 'meses' : 'mês'}` : '';
  return [a, b].filter(Boolean).join(' e ') || 'menos de 1 mês';
}
['expYears', 'expDur', 'eduDur'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  const start = new Date(el.dataset.start);
  const end = el.dataset.end ? new Date(el.dataset.end) : new Date();
  el.textContent = span(start, end);
});

// ---------- spotlight que segue o mouse ----------
document.addEventListener('mousemove', e => {
  const el = e.target.closest && e.target.closest('.spot');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  el.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
