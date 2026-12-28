const journey = document.querySelector('.journey');
const services = [...document.querySelectorAll('.service')];
const paths = [...document.querySelectorAll('defs path')];
const strokes = [...document.querySelectorAll('.drawn use')];
const tip = document.querySelector('.tip');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const stops = [0, 200, 560, 920, 1280, 1640, 2000, 2400];
let lengths = [];
let frame = 0;

const clamp = value => Math.max(0, Math.min(1, value));

// Match the curve to the heading centres, including the centred mobile layout.
function measure() {
  const width = journey.clientWidth;
  const points = [
    { x: 1000, y: 0 },
    ...services.map((service, index) => ({ x: service.offsetLeft / width * 1000, y: stops[index + 1] })),
    { x: 0, y: 2400 }
  ];

  paths.forEach((path, index) => {
    const start = points[index];
    const end = points[index + 1];
    const gap = end.y - start.y;
    let curve;
    if (index === 1 || index === 5) {
      const direction = index === 1 ? 1 : -1;
      const loopX = Math.max(140, Math.min(860, start.x + direction * 110));
      curve = `C ${start.x - direction * 170} ${start.y + 160}, ${loopX + direction * 70} ${start.y + 210}, ${loopX} ${start.y + 55} C ${loopX - direction * 65} ${start.y - 55}, ${end.x - direction * 220} ${end.y - 150}, ${end.x} ${end.y}`;
    } else {
      curve = `C ${start.x} ${start.y + gap * 0.75}, ${end.x + (index % 2 ? -200 : 200)} ${end.y - gap * 0.55}, ${end.x} ${end.y}`;
    }
    path.setAttribute('d', `M ${start.x} ${start.y} ${curve}`);
  });

  lengths = paths.map(path => path.getTotalLength());
  strokes.forEach((stroke, index) => {
    stroke.style.strokeDasharray = `${lengths[index]} ${lengths[index]}`;
  });
  render();
}

function render() {
  frame = 0;
  const box = journey.getBoundingClientRect();
  const position = (innerHeight * 0.58 - box.top) / box.height * 2400;
  let activeLeg = 0;
  let activeProgress = 0;

  strokes.forEach((stroke, index) => {
    const progress = reducedMotion.matches ? 1 : clamp((position - stops[index]) / (stops[index + 1] - stops[index]));
    stroke.style.strokeDashoffset = lengths[index] * (1 - progress);
    if (position >= stops[index]) {
      activeLeg = index;
      activeProgress = progress;
    }
  });

  services.forEach((service, index) => {
    service.toggleAttribute('data-reached', reducedMotion.matches || position >= stops[index + 1]);
  });

  if (!reducedMotion.matches) {
    const point = paths[activeLeg].getPointAtLength(lengths[activeLeg] * activeProgress);
    tip.setAttribute('cx', point.x);
    tip.setAttribute('cy', point.y);
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}

addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', measure);
addEventListener('pageshow', measure);
reducedMotion.addEventListener('change', render);
measure();
document.documentElement.classList.add('enhanced');
