const board = document.querySelector('.board');
const svg = board.querySelector('svg');
const field = document.querySelector('.cubes');
const wander = document.querySelector('.wander');
const waveButton = document.querySelector('.wave');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const namespace = 'http://www.w3.org/2000/svg';
const cubes = [];
const pointer = { active: false, x: 360, y: 243, source: 'pointer' };
let row = 3;
let column = 3;
let frame = 0;
let previousTime = 0;
let lastWander = 0;
let visible = true;

// Paint the back rows first, so the front cubes cover them naturally.
for (let depth = 0; depth <= 14; depth++) {
  for (let col = 0; col < 8; col++) {
    const line = depth - col;
    if (line < 0 || line > 7) continue;
    const x = 360 + (col - line) * 38;
    const y = 110 + depth * 19;
    const tile = document.createElementNS(namespace, 'g');
    tile.setAttribute('transform', `translate(${x} ${y})`);
    tile.style.setProperty('--tint', `oklch(0.73 0.18 ${(col * 47 + line * 29) % 360})`);
    tile.innerHTML = '<ellipse class="shadow" cx="0" cy="44" rx="29" ry="11"/><g class="cube"><polygon class="left" points="-32,-8 0,8 0,43 -32,27"/><polygon class="right" points="0,8 32,-8 32,27 0,43"/><polygon class="top" points="0,-24 32,-8 0,8 -32,-8"/></g>';
    field.append(tile);
    cubes.push({ x, y, row: line, column: col, body: tile.querySelector('.cube'), shadow: tile.querySelector('.shadow'), height: 0, pulseAt: -Infinity });
  }
}

function start() {
  if (!frame && visible && !document.hidden) frame = requestAnimationFrame(animate);
}

function animate(time) {
  frame = 0;
  if (!visible || document.hidden) { previousTime = 0; return; }
  const delta = previousTime ? Math.min(time - previousTime, 48) : 16;
  previousTime = time;
  const wandering = wander.checked && !reducedMotion.matches;
  if (wandering && !pointer.active && time - lastWander > 280) {
    cubes[Math.floor(Math.random() * cubes.length)].pulseAt = time;
    lastWander = time;
  }

  let moving = wandering;
  for (const cube of cubes) {
    const distance = Math.hypot(pointer.x - cube.x, pointer.y - cube.y);
    const nearby = pointer.active ? Math.max(0, 1 - distance / 115) ** 2 * 62 : 0;
    const age = time - cube.pulseAt;
    const pulse = !reducedMotion.matches && age >= 0 && age < 1200 ? Math.sin(age / 1200 * Math.PI) * 62 : 0;
    const target = Math.max(nearby, pulse);
    if (reducedMotion.matches) cube.height = 0;
    else cube.height += (target - cube.height) * (1 - Math.exp(-delta / (target > cube.height ? 65 : 130)));
    if (!reducedMotion.matches && Math.abs(cube.height - target) < 0.04) cube.height = target;
    const energy = reducedMotion.matches ? nearby / 62 : cube.height / 62;
    cube.body.style.setProperty('--lift', `${cube.height.toFixed(2)}px`);
    cube.body.style.setProperty('--energy', energy.toFixed(3));
    cube.shadow.style.opacity = (0.15 - cube.height / 900).toFixed(3);
    cube.shadow.style.scale = (1 - cube.height / 220).toFixed(3);
    if (!reducedMotion.matches && (Math.abs(cube.height - target) > 0.04 || age < 1200)) moving = true;
  }
  if (moving) start();
  else previousTime = 0;
}

function locate(event) {
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  pointer.x = point.x;
  pointer.y = point.y;
  pointer.active = true;
  pointer.source = 'pointer';
  start();
}

function sendWave(x = 360, y = 243) {
  if (reducedMotion.matches) return;
  const now = performance.now();
  for (const cube of cubes) cube.pulseAt = now + Math.hypot(cube.x - x, cube.y - y) * 1.6;
  start();
}

function keyboardPosition() {
  const selected = cubes.find(cube => cube.row === row && cube.column === column);
  Object.assign(pointer, { x: selected.x, y: selected.y, active: true, source: 'keyboard' });
  start();
}

board.addEventListener('pointermove', locate);
board.addEventListener('pointerdown', event => {
  board.focus({ preventScroll: true });
  locate(event);
  sendWave(pointer.x, pointer.y);
});
board.addEventListener('pointerleave', () => { pointer.active = false; start(); });
board.addEventListener('pointercancel', () => { pointer.active = false; start(); });
board.addEventListener('pointerup', event => {
  if (event.pointerType !== 'mouse') { pointer.active = false; start(); }
});
board.addEventListener('focus', keyboardPosition);
board.addEventListener('blur', () => {
  if (pointer.source === 'keyboard') { pointer.active = false; start(); }
});
board.addEventListener('keydown', event => {
  const directions = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
  if (directions[event.key]) {
    event.preventDefault();
    row = Math.max(0, Math.min(7, row + directions[event.key][0]));
    column = Math.max(0, Math.min(7, column + directions[event.key][1]));
    keyboardPosition();
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    sendWave(pointer.x, pointer.y);
  } else if (event.key === 'Escape') {
    wander.checked = false;
    pointer.active = false;
    for (const cube of cubes) cube.pulseAt = -Infinity;
    start();
  }
});

waveButton.addEventListener('click', () => sendWave());
wander.addEventListener('change', start);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    wander.checked = false;
    for (const cube of cubes) cube.pulseAt = -Infinity;
  }
  start();
});
document.addEventListener('visibilitychange', () => { previousTime = 0; start(); });
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(board);
if (reducedMotion.matches) wander.checked = false;
start();
