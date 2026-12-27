const scene = document.querySelector('.split-view');
const instruction = document.querySelector('.instruction');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let dragging = false;
let position = { x: 0, y: 0 };

function moveDivide(x, y) {
  if (reduceMotion.matches) return;

  position = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
  scene.style.setProperty('--split', `${50 + position.x * 62}%`);
  scene.style.setProperty('--slope', `${7 + position.y * 4}%`);
  scene.style.setProperty('--title-x', `${-position.x * 16}px`);
  scene.style.setProperty('--title-y', `${-position.y * 12}px`);
}

function pointToPosition(event) {
  const bounds = scene.getBoundingClientRect();
  moveDivide(
    (event.clientX - bounds.left) / bounds.width * 2 - 1,
    (event.clientY - bounds.top) / bounds.height * 2 - 1
  );
}

scene.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse') return;
  dragging = true;
  scene.setPointerCapture(event.pointerId);
  pointToPosition(event);
});

scene.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse' || dragging) pointToPosition(event);
});

scene.addEventListener('pointerup', () => { dragging = false; });
scene.addEventListener('pointercancel', () => { dragging = false; });
scene.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') moveDivide(0, 0);
});

scene.addEventListener('keydown', event => {
  const steps = {
    ArrowLeft: [-0.15, 0],
    ArrowRight: [0.15, 0],
    ArrowUp: [0, -0.15],
    ArrowDown: [0, 0.15]
  };
  const step = steps[event.key];
  if (!step) return;

  event.preventDefault();
  moveDivide(position.x + step[0], position.y + step[1]);
});

if (reduceMotion.matches) {
  instruction.textContent = 'A still split view for reduced motion.';
}
