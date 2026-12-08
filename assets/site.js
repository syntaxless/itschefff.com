(() => {
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Timeline fill follows the scroll
const timeline = document.getElementById('timeline');
const paint = () => {
  if (!timeline || still) return;
  const line = window.innerHeight * 0.65;
  timeline.querySelectorAll('[data-step]').forEach((step) => {
    const r = step.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (line - r.top) / (r.height || 1)));
    step.querySelector('[data-fill]').style.height = (p * 100) + '%';
    const dot = step.querySelector('[data-dot]');
    const lit = line > r.top + 12;
    dot.style.background = lit ? '#c1272d' : '#141414';
    dot.style.borderColor = lit ? '#c1272d' : '#5a5a5a';
  });
};
window.addEventListener('scroll', paint, { passive: true });
window.addEventListener('resize', paint);
paint();

// Images cascade in
const root = document.getElementById('root');
if (root && !still && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      el.style.animationDelay = (n++ * 150) + 'ms';
      el.classList.remove('wait');
      el.classList.add('enter');
      el.addEventListener('animationend', () => { el.classList.remove('enter'); el.style.animationDelay = ''; }, { once: true });
    });
  });
  root.querySelectorAll('img, [data-picture-slot]').forEach((el) => {
    if (el.alt === "It's Chefff" || el.closest('button')) return;
    el.classList.add('wait');
    io.observe(el);
  });
}

// Earlier work toggle
const more = document.getElementById('more');
if (more) more.addEventListener('click', () => {
  const box = document.getElementById('earlier');
  box.hidden = !box.hidden;
  more.textContent = box.hidden ? 'Show Earlier Work' : 'Show Less';
  more.setAttribute('aria-expanded', String(!box.hidden));
  paint();
});

// Off the clock photos
const panels = document.querySelectorAll('[data-pop-panel]');
const show = (name) => panels.forEach((p) => { p.hidden = p.dataset.popPanel !== name || !p.hidden; });
document.querySelectorAll('[data-pop]').forEach((b) => b.addEventListener('click', () => show(b.dataset.pop)));
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => panels.forEach((p) => { p.hidden = true; })));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') panels.forEach((p) => { p.hidden = true; }); });
})();
