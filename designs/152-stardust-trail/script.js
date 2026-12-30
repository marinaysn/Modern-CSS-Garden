const field = document.querySelector('.field');
const particles = document.querySelector('.particles');
const color = document.querySelector('#color');
const pause = document.querySelector('#pause');
const clear = document.querySelector('.clear');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let previous = null;
let keyboardX = 0.5;
let keyboardY = 0.45;

function star(x, y) {
  if (pause.checked || document.hidden) return;
  const particle = document.createElement('i');
  particle.className = 'star';
  particle.style.left = x + 'px';
  particle.style.top = y + 'px';
  particle.style.setProperty('--size', (7 + Math.random() * 22).toFixed(1) + 'px');
  particle.style.setProperty('--color', color.value);
  particle.style.setProperty('--dx', (Math.random() * 36 - 18).toFixed(1) + 'px');
  particle.style.setProperty('--dy', (-15 - Math.random() * 40).toFixed(1) + 'px');
  particle.style.setProperty('--turn', (Math.random() * 100 - 50).toFixed(1) + 'deg');
  particle.addEventListener('animationend', () => particle.remove(), { once: true });
  particles.append(particle);
  const limit = reducedMotion.matches ? 40 : 100;
  while (particles.childElementCount > limit) particles.firstElementChild.remove();
}

function draw(event) {
  if (event.target.closest('.controls')) { previous = null; return; }
  const bounds = field.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  if (!previous) { star(x, y); previous = { x, y }; return; }
  const dx = x - previous.x;
  const dy = y - previous.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 12) return;
  const steps = Math.min(20, Math.floor(distance / 12));
  for (let i = 1; i <= steps; i++) star(previous.x + dx * i / steps, previous.y + dy * i / steps);
  previous = { x, y };
}

field.addEventListener('pointermove', draw);
field.addEventListener('pointerdown', event => {
  if (!event.target.closest('.controls')) previous = null;
  draw(event);
});
field.addEventListener('pointerleave', () => { previous = null; });
field.addEventListener('pointercancel', () => { previous = null; });
field.addEventListener('keydown', event => {
  if (event.target !== field) return;
  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (!directions[event.key]) return;
  event.preventDefault();
  const [dx, dy] = directions[event.key];
  keyboardX = Math.max(0.04, Math.min(0.96, keyboardX + dx * 0.04));
  keyboardY = Math.max(0.04, Math.min(0.96, keyboardY + dy * 0.04));
  star(keyboardX * field.clientWidth, keyboardY * field.clientHeight);
});
clear.addEventListener('click', () => { particles.replaceChildren(); previous = null; });
pause.addEventListener('change', () => { previous = null; });
document.addEventListener('visibilitychange', () => { previous = null; });
