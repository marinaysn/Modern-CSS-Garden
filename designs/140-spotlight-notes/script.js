const scene = document.querySelector('.scene');
const size = document.querySelector('#size');
const controls = document.querySelector('.controls');
let x = 0.5;
let y = 0.42;

function moveLight(nextX, nextY) {
  x = Math.max(0, Math.min(1, nextX));
  y = Math.max(0, Math.min(1, nextY));
  scene.style.setProperty('--x', (x * 100).toFixed(2) + '%');
  scene.style.setProperty('--y', (y * 100).toFixed(2) + '%');
}

function follow(event) {
  const bounds = scene.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  moveLight((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
}

scene.addEventListener('pointermove', follow);
scene.addEventListener('pointerdown', follow);
scene.addEventListener('keydown', event => {
  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (event.key === 'Home') {
    event.preventDefault();
    moveLight(0.5, 0.42);
  } else if (directions[event.key]) {
    event.preventDefault();
    const [dx, dy] = directions[event.key];
    const step = event.shiftKey ? 0.1 : 0.04;
    moveLight(x + dx * step, y + dy * step);
  }
});

size.addEventListener('input', () => {
  scene.style.setProperty('--radius', size.value + 'px');
});
controls.addEventListener('submit', event => event.preventDefault());
