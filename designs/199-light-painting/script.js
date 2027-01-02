/*
  A photo with a long exposure: the shutter stays open while somebody moves a light.
  1. The numbers are smooth paths. The light follows them and leaves a ribbon of thin lines.
  2. Small copies of the picture, made big again step by step, are the glow.
  3. One of the small copies is drawn upside down in strips: the lake.
*/

const scene = document.querySelector("main");
const canvas = document.querySelector("canvas");
const view = canvas.getContext("2d");
const layer = () => document.createElement("canvas").getContext("2d");
const light = layer(), trail = layer();
// The glow: every copy is half as big as the one before it
const glows = [4, 8, 16, 32].map(part => ({ part, pen: layer() }));
const soft = glows[0].pen;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const shore = .62;

/* ---------- The numbers ---------- */

// Corners of the strokes, in a box that is 1 high. The light is off between two strokes.
const four = [
  [[.46, 0], [.31, .24], [.14, .47], [.01, .63], [.05, .685], [.24, .68], [.46, .665], [.72, .64]],
  [[.52, .36], [.5, .6], [.49, .82], [.47, 1.02]],
];
const zero = [[[.42, .03], [.24, .05], [.08, .26], [.03, .54], [.1, .84], [.3, 1], [.5, .87], [.62, .58], [.58, .24], [.42, .04], [.27, .07]]];
const strokes = [[four, 0], [zero, .86], [four, 1.62]].flatMap(([digit, left]) =>
  digit.map(stroke => stroke.map(([x, y]) => ({ x: x + left, y }))));
const wide = 2.34;

// A smooth curve through all the points (Catmull-Rom)
function along(points, part) {
  const at = Math.min(part * (points.length - 1), points.length - 1.0001);
  const i = Math.floor(at), t = at - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map(n => points[Math.min(Math.max(i + n, 0), points.length - 1)]);
  const mix = key => .5 * (2 * b[key] + (c[key] - a[key]) * t + (2 * a[key] - 5 * b[key] + 4 * c[key] - d[key]) * t * t
    + (3 * b[key] - a[key] - 3 * c[key] + d[key]) * t ** 3);
  return { x: mix("x"), y: mix("y") };
}

// The whole show as a list of short steps. null means: the light is off.
const plan = strokes.flatMap((stroke, number) => {
  const count = stroke.length * 13;
  const steps = Array.from({ length: count + 1 }, (_, i) => {
    const part = i / count;
    // The hand starts and stops gently
    const eased = part * .55 + part * part * (3 - 2 * part) * .45;
    return { ...along(stroke, eased), angle: .7 + Math.sin(part * 4 + number * 1.3) * .8 };
  });
  return [...steps, ...Array(9).fill(null)];
});

/* ---------- Ribbon ---------- */

let width = 0, height = 0, size = 0, left = 0, above = 0;

const place = spot => ({ ...spot, x: left + spot.x * size, y: above + spot.y * size });

function ribbon(pen, a, b, hue, half) {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  // A slow light burns brighter into the photo
  const bright = Math.min(1, .35 + size * .012 / (length + .5));
  const edge = (spot, side) => [spot.x + Math.cos(spot.angle) * side * half, spot.y + Math.sin(spot.angle) * side * half];

  pen.globalCompositeOperation = "lighter";
  pen.fillStyle = `hsl(${hue} 100% 55% / ${bright * .16})`;
  pen.beginPath();
  pen.moveTo(...edge(a, -1));
  pen.lineTo(...edge(b, -1));
  pen.lineTo(...edge(b, 1));
  pen.lineTo(...edge(a, 1));
  pen.fill();

  for (let i = -3; i <= 3; i++) {
    const side = i / 3;
    pen.strokeStyle = `hsl(${hue + side * 14} 100% ${82 - Math.abs(side) * 22}% / ${bright * (1 - Math.abs(side) * .45)})`;
    pen.lineWidth = Math.max(1, half * (i ? .13 : .3));
    pen.beginPath();
    pen.moveTo(...edge(a, side));
    pen.lineTo(...edge(b, side));
    pen.stroke();
  }
}

/* ---------- Painting the numbers ---------- */

let done = 0, began = 0;

function paint(until) {
  for (; done < until; done++) {
    const a = plan[done], b = plan[done + 1];
    if (a && b) ribbon(light, place(a), place(b), 42 - done / plan.length * 72, size * .034);
  }
}

function again() {
  light.clearRect(0, 0, width, height);
  done = 0;
  began = performance.now() + 300;
  if (calm) {
    paint(plan.length - 1);
    show(0);
  }
}

/* ---------- Painting with the pointer ---------- */

const hands = new Map();

function follow(event) {
  const before = hands.get(event.pointerId);
  const spot = { x: event.offsetX, y: event.offsetY, angle: .8 + Math.sin(performance.now() / 500) * .6 };
  if (!before) { hands.set(event.pointerId, spot); return; }
  if (Math.hypot(spot.x - before.x, spot.y - before.y) < 3) return;
  ribbon(trail, before, spot, 195, size * .026);
  hands.set(event.pointerId, spot);
}

for (const type of ["pointerdown", "pointermove"]) canvas.addEventListener(type, follow);
for (const type of ["pointerleave", "pointercancel"]) canvas.addEventListener(type, event => hands.delete(event.pointerId));

/* ---------- Drawing ---------- */

function glow() {
  const copy = (to, from, mode, alpha = 1) => {
    to.globalCompositeOperation = mode;
    to.globalAlpha = alpha;
    to.drawImage(from.canvas, 0, 0, to.canvas.width, to.canvas.height);
  };
  // Down to the smallest copy, and back up. Small steps keep the glow round.
  copy(soft, light, "copy");
  copy(soft, trail, "lighter");
  for (let i = 1; i < glows.length; i++) copy(glows[i].pen, glows[i - 1].pen, "copy");
  for (let i = glows.length - 1; i > 0; i--) copy(glows[i - 1].pen, glows[i].pen, "lighter", .7);
}

function show(now) {
  glow();

  view.globalCompositeOperation = "copy";
  view.globalAlpha = 1;
  view.drawImage(light.canvas, 0, 0, width, height);
  view.globalCompositeOperation = "lighter";
  view.drawImage(trail.canvas, 0, 0, width, height);
  view.globalAlpha = .8;
  view.drawImage(soft.canvas, 0, 0, width, height);

  // The light itself
  const tip = done && done < plan.length - 1 && plan[done];
  if (tip) {
    const { x, y } = place(tip), reach = size * .22;
    const halo = view.createRadialGradient(x, y, 0, x, y, reach);
    halo.addColorStop(0, "#fff");
    halo.addColorStop(.12, "rgb(255 220 170 / .8)");
    halo.addColorStop(.35, "rgb(255 150 90 / .2)");
    halo.addColorStop(1, "rgb(255 120 80 / 0)");
    view.globalAlpha = 1;
    view.fillStyle = halo;
    view.fillRect(x - reach, y - reach, reach * 2, reach * 2);
  }

  // The lake: nothing shines below the shore, then the mirror picture in strips
  const line = Math.round(height * shore), strip = 3;
  const shrunk = soft.canvas.height / height;
  for (let down = 0; down < height - line && down < line - strip; down += strip) {
    // Three ripples that never meet in the same way, wider near the viewer
    const far = Math.sqrt(down) * 5;
    const wave = (Math.sin(far * 1.7 - now * .0019) + Math.sin(far * .73 + now * .0011) + Math.sin(far * 3.1 - now * .0027) * .5) * (.6 + down * .014);
    view.globalAlpha = .75 * (1 - down / (height - line) * .7);
    view.drawImage(soft.canvas, 0, (line - down - strip) * shrunk, soft.canvas.width, strip * shrunk, wave, line + down, width, strip);
  }
  view.globalAlpha = 1;

  scene.style.setProperty("--lit", (done / (plan.length - 1)).toFixed(2));
}

let last = 0;

function frame(now) {
  const passed = Math.min(Math.max(now - last, 0), 100);
  last = now;
  paint(Math.min(plan.length - 1, Math.floor((now - began) / 11)));

  // The pointer's light fades away
  trail.globalCompositeOperation = "destination-out";
  trail.fillStyle = `rgb(0 0 0 / ${Math.max(.012, 1 - Math.exp(-passed / 900))})`;
  trail.fillRect(0, 0, width, height);

  show(now);
  requestAnimationFrame(frame);
}

/* ---------- Start ---------- */

new ResizeObserver(() => {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(devicePixelRatio, 1.5);
  for (const pen of [view, light, trail]) {
    pen.canvas.width = Math.round(width * scale);
    pen.canvas.height = Math.round(height * scale);
    pen.setTransform(scale, 0, 0, scale, 0, 0);
  }
  for (const { pen, part } of glows) {
    pen.canvas.width = Math.ceil(width / part);
    pen.canvas.height = Math.ceil(height / part);
  }
  size = Math.min(height * shore * .72, width * .82 / wide);
  left = (width - size * wide) / 2;
  above = height * shore * .93 - size;

  const until = done;
  done = 0;
  paint(until);
  if (calm) show(0);
}).observe(canvas);

document.querySelector("button").addEventListener("click", again);

again();
if (calm) {
  done = plan.length - 1;
  canvas.addEventListener("pointermove", () => show(0));
} else {
  requestAnimationFrame(frame);
}
