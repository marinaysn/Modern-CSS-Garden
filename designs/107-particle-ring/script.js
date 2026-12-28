const stage = document.querySelector('.stage');
const svg = stage.querySelector('svg');
const clockwise = document.querySelector('.clockwise');
const runner = document.querySelector('.runner');
const anchors = document.querySelector('.anchors');
const particles = document.querySelector('.particles');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const namespace = 'http://www.w3.org/2000/svg';
const dots = [];
const pointer = { active: false, x: 200, y: 200 };
const radius = 132;
let frame = 0;
let previousTime = 0;
let orbitAngle = -Math.PI / 2;

// Each dot remembers one home on the circle. The small pale dots mark those homes.
for (let index = 0; index < 64; index++) {
  const angle = index / 64 * Math.PI * 2;
  const homeX = 200 + Math.cos(angle) * radius;
  const homeY = 200 + Math.sin(angle) * radius;
  const anchor = document.createElementNS(namespace, 'circle');
  anchor.setAttribute('cx', homeX);
  anchor.setAttribute('cy', homeY);
  anchor.setAttribute('r', '0.9');
  anchors.append(anchor);
  const dot = document.createElementNS(namespace, 'circle');
  dot.setAttribute('cx', homeX);
  dot.setAttribute('cy', homeY);
  dot.setAttribute('r', '3');
  particles.append(dot);
  dots.push({ element: dot, angle, homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0 });
}

function start() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(animate);
}

function paint(dot) {
  dot.element.setAttribute('cx', dot.x.toFixed(2));
  dot.element.setAttribute('cy', dot.y.toFixed(2));
}

function settle() {
  for (const dot of dots) {
    dot.x = dot.homeX;
    dot.y = dot.homeY;
    dot.vx = dot.vy = 0;
    paint(dot);
  }
}

function animate(time) {
  frame = 0;
  if (document.hidden) { previousTime = 0; return; }
  if (reducedMotion.matches) {
    settle();
    for (const dot of dots) {
      dot.element.style.fill = pointer.active && Math.hypot(dot.x - pointer.x, dot.y - pointer.y) < 48 ? 'var(--gold)' : '';
    }
    previousTime = 0;
    return;
  }
  const step = previousTime ? Math.min((time - previousTime) / 16.667, 2) : 1;
  previousTime = time;
  const sources = pointer.active ? [pointer] : [];
  if (clockwise.checked) {
    orbitAngle += 0.018 * step;
    const orbit = { x: 200 + Math.cos(orbitAngle) * radius, y: 200 + Math.sin(orbitAngle) * radius };
    sources.push(orbit);
    runner.setAttribute('cx', orbit.x);
    runner.setAttribute('cy', orbit.y);
  }
  let moving = clockwise.checked;

  for (const dot of dots) {
    // A spring brings it home; damping takes the energy out of each bounce.
    dot.vx += (dot.homeX - dot.x) * 0.025 * step;
    dot.vy += (dot.homeY - dot.y) * 0.025 * step;
    for (const source of sources) {
      const dx = dot.x - source.x;
      const dy = dot.y - source.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 48) {
        const force = (1 - distance / 48) * 1.8 * step;
        dot.vx += (distance ? dx / distance : Math.cos(dot.angle)) * force;
        dot.vy += (distance ? dy / distance : Math.sin(dot.angle)) * force;
      }
    }
    dot.vx *= 0.89 ** step;
    dot.vy *= 0.89 ** step;
    dot.x += dot.vx * step;
    dot.y += dot.vy * step;
    if (Math.hypot(dot.x - dot.homeX, dot.y - dot.homeY) < 0.05 && Math.hypot(dot.vx, dot.vy) < 0.02) {
      dot.x = dot.homeX;
      dot.y = dot.homeY;
      dot.vx = dot.vy = 0;
    } else moving = true;
    paint(dot);
  }
  if (moving) start();
  else previousTime = 0;
}

stage.addEventListener('pointermove', event => {
  const matrix = svg.getScreenCTM();
  if (!matrix) return;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  Object.assign(pointer, { active: true, x: point.x, y: point.y });
  start();
});
stage.addEventListener('pointerleave', () => {
  pointer.active = false;
  start();
});
stage.addEventListener('pointercancel', () => { pointer.active = false; start(); });
stage.addEventListener('pointerup', event => {
  if (event.pointerType !== 'mouse') { pointer.active = false; start(); }
});
clockwise.addEventListener('change', () => {
  stage.toggleAttribute('data-running', clockwise.checked);
  start();
});
clockwise.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    pointer.active = false;
    clockwise.checked = false;
    stage.removeAttribute('data-running');
    settle();
  }
});
function motionPreference() {
  pointer.active = false;
  clockwise.disabled = reducedMotion.matches;
  if (reducedMotion.matches) clockwise.checked = false;
  stage.toggleAttribute('data-running', clockwise.checked);
  for (const dot of dots) dot.element.style.fill = '';
  settle();
  start();
}
reducedMotion.addEventListener('change', motionPreference);
motionPreference();
document.addEventListener('visibilitychange', () => { previousTime = 0; start(); });
