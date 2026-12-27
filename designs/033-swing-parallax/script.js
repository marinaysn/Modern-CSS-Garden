const scene = document.querySelector('.parallax');
const title = document.querySelector('h1');
const instruction = document.querySelector('.instruction');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let dragging = false;
const start = { x: -1, y: 0 };
let position = start;

// The title follows the mouse: x = -1 is its start on the left, x = 1 the right edge
function titleTravel(x) {
  const room = scene.clientWidth - title.offsetWidth - title.offsetLeft * 2;
  return (x + 1) / 2 * room;
}

function moveLayers(x, y) {
  if (reduceMotion.matches) return;

  position = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
  scene.style.setProperty('--back-x', `${position.x * 12}px`);
  scene.style.setProperty('--back-y', `${position.y * 9}px`);
  scene.style.setProperty('--title-x', `${titleTravel(position.x)}px`);
  scene.style.setProperty('--title-y', `${position.y * 14}px`);
  scene.style.setProperty('--front-x', `${-position.x * 22}px`);
  scene.style.setProperty('--front-y', `${-position.y * 16}px`);
}

function pointToPosition(event) {
  const bounds = scene.getBoundingClientRect();
  moveLayers(
    ((event.clientX - bounds.left) / bounds.width * 2 - 1) * 1.15, // the end comes a little before the edge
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
  if (event.pointerType === 'mouse') moveLayers(start.x, start.y);
});

scene.addEventListener('keydown', event => {
  const steps = {
    ArrowLeft: [-0.2, 0],
    ArrowRight: [0.2, 0],
    ArrowUp: [0, -0.2],
    ArrowDown: [0, 0.2]
  };
  const step = steps[event.key];
  if (!step) return;

  event.preventDefault();
  moveLayers(position.x + step[0], position.y + step[1]);
});

if (reduceMotion.matches) {
  instruction.textContent = 'A still scene for reduced motion.';
}

moveLayers(start.x, start.y);
