const journey = document.querySelector('.journey');
const scene = document.querySelector('.scene');
const reset = document.querySelector('.reset');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scheduled = false;

function render() {
  scheduled = false;
  const start = journey.getBoundingClientRect().top + window.scrollY;
  const distance = Math.max(1, journey.offsetHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, (window.scrollY - start) / distance));
  const radius = Math.hypot(scene.clientWidth, scene.clientHeight / 2);
  scene.style.setProperty('--radius', ((reducedMotion.matches ? 1 : progress) * radius).toFixed(2) + 'px');
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(render);
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
reducedMotion.addEventListener('change', schedule);
reset.addEventListener('click', () => {
  const top = journey.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
});
render();
