// The script only moves drops and paints them as white circles.
// The liquid look and the colors come from CSS.

const page = document.querySelector('main');
const canvas = document.querySelector('canvas');
const paint = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const EDGE = 60; // the canvas is this much bigger than the page, see the CSS
const SCALE = 0.5; // half the pixels are enough, because CSS blurs them

let width, height, size;
let drops = [];
let swirls = [];
let pen = null; // where the ink comes out
let target = null; // where the pointer is
let lastMove = -Infinity;
let sinceDrop = 0;
let sinceSwirl = 0;
let side = 1;
let before = 0;
let visible = true;

new ResizeObserver(() => {
  width = page.clientWidth;
  height = page.clientHeight;
  size = Math.min(width, height) * 0.1 + 6;
  canvas.width = (width + EDGE * 2) * SCALE;
  canvas.height = (height + EDGE * 2) * SCALE;
}).observe(page);

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
}).observe(page);

addEventListener('pointermove', (event) => {
  const box = page.getBoundingClientRect();
  target = { x: event.clientX - box.left, y: event.clientY - box.top };
  lastMove = performance.now();
});

// When nobody moves the pointer, the ink draws a slow loop by itself
function ownPath(now) {
  const t = now / 1000;
  return {
    x: width * (0.5 + 0.38 * Math.sin(t * 0.8)),
    y: height * (0.5 + 0.27 * Math.sin(t * 1.5 + 1)),
  };
}

// Drops and swirls are left behind by distance, not by time.
// So the line has no gaps, also when the pointer is fast.
function movePen(to, seconds) {
  pen ??= { ...to };
  const follow = 1 - Math.exp(-9 * seconds);
  const dx = (to.x - pen.x) * follow;
  const dy = (to.y - pen.y) * follow;
  const way = Math.hypot(dx, dy);
  if (way < 0.05) return;

  const step = size * 0.13;
  for (sinceDrop += way; sinceDrop > step; sinceDrop -= step) {
    const part = 1 - (sinceDrop - step) / way;
    drops.push({
      x: pen.x + dx * part,
      y: pen.y + dy * part,
      vx: (dx / seconds) * 0.12,
      vy: (dy / seconds) * 0.12,
      size: size * (0.3 + Math.random() * 0.7),
      age: 0,
      life: 0.7 + Math.random() * 1.6,
    });
  }

  // Water behind a moving boat turns left, right, left, right. Same here.
  sinceSwirl += way;
  if (sinceSwirl > size * 1.7) {
    sinceSwirl = 0;
    side = -side;
    swirls.push({
      x: pen.x - (dy / way) * size * 0.7 * side,
      y: pen.y + (dx / way) * size * 0.7 * side,
      turn: side * size * 3.4,
      age: 0,
    });
  }

  pen.x += dx;
  pen.y += dy;
}

function moveDrops(seconds) {
  for (const swirl of swirls) swirl.age += seconds;
  swirls = swirls.filter((swirl) => swirl.age < 2);

  for (const drop of drops) {
    let vx = drop.vx;
    let vy = drop.vy;
    for (const swirl of swirls) {
      const x = (drop.x - swirl.x) / size;
      const y = (drop.y - swirl.y) / size;
      const power = swirl.turn * Math.exp(-(x * x + y * y) / 2) * (1 - swirl.age / 2);
      vx -= y * power;
      vy += x * power;
    }
    drop.x += vx * seconds;
    drop.y += vy * seconds;
    drop.vx *= Math.exp(-2 * seconds);
    drop.vy *= Math.exp(-2 * seconds);
    drop.age += seconds;
  }
  drops = drops.filter((drop) => drop.age < drop.life);
}

function draw() {
  paint.setTransform(1, 0, 0, 1, 0, 0);
  paint.clearRect(0, 0, canvas.width, canvas.height);
  paint.setTransform(SCALE, 0, 0, SCALE, EDGE * SCALE, EDGE * SCALE);
  paint.fillStyle = '#fff';
  for (const drop of drops) {
    const left = 1 - drop.age / drop.life;
    paint.beginPath();
    paint.arc(drop.x, drop.y, drop.size * Math.sqrt(left), 0, Math.PI * 2);
    paint.fill();
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  const seconds = Math.min((now - before) / 1000, 0.04);
  before = now;
  if (!visible || !width || !seconds) return;

  const alone = now - lastMove > 2500;
  if (!alone) movePen(target, seconds);
  else if (!calm.matches) movePen(ownPath(now), seconds);

  moveDrops(seconds);
  draw();
}

requestAnimationFrame(frame);
