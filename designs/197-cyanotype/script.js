/*
  A cyanotype is a photo made with iron salts: they go on yellow-green and turn blue in the sun.
  1. Every brush stroke is drawn as many thin bristles on the "coat" canvas.
  2. A moment later the same stroke is drawn again, in steps, on the "sun" canvas.
  3. Where the sun canvas is filled, the blue photo covers the yellow-green coat.
*/

const paper = document.querySelector(".paper");
const canvas = document.querySelector("canvas");
const { width, height } = canvas;
const view = canvas.getContext("2d");
const layer = () => Object.assign(document.createElement("canvas"), { width, height }).getContext("2d");
const coat = layer(), sun = layer(), print = layer(), blue = layer();
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- The photo in blue ---------- */

const photos = ["daisy", "valley", "peak"].map(name => {
  const image = new Image();
  image.src = `images/${name}.webp`;
  return image;
});
let current = 0;

async function loadPhoto() {
  const image = photos[current];
  await image.decode();
  if (image !== photos[current]) return;

  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
  const fill = (mode, color) => {
    print.globalCompositeOperation = mode;
    print.fillStyle = color;
    print.fillRect(0, 0, width, height);
  };
  print.globalCompositeOperation = "source-over";
  print.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
  fill("saturation", "#808080");

  // Multiply the gray photo by a copy of itself: red falls fastest, blue not at all
  const copy = layer();
  copy.drawImage(print.canvas, 0, 0);
  copy.globalCompositeOperation = "screen";
  copy.fillStyle = "rgb(0 110 255)";
  copy.fillRect(0, 0, width, height);
  print.globalCompositeOperation = "multiply";
  print.drawImage(copy.canvas, 0, 0);
  // The darkest parts become Prussian blue, never black
  fill("screen", "#0a2a55");
}

/* ---------- The brush ---------- */

const half = 75;
const bristles = Array.from({ length: 60 }, (_, i) => ({
  side: (i / 59 * 2 - 1) + (Math.random() - .5) * .04,
  wide: 2.5 + Math.random() * 4,
  ink: 1 - Math.abs(i / 59 * 2 - 1) ** 6 * .45,
  wave: Math.random() * 9,
  // Not every bristle touches the paper, or leaves it, at the same moment
  late: Math.random() * 45,
  tail: 8 + Math.random() * 60,
}));
const steps = 14;
let waiting = [];

// Half the width of one bristle's line: it runs dry and wet again in its own rhythm
function thickness({ wide, ink, wave }, way) {
  const wet = ink * (.84 + .46 * Math.sin(way * .007 + wave * 4) * Math.sin(way * .019 + wave));
  return wide * Math.min(1, Math.max(0, wet - .32) * 2) / 2;
}

function drawPart(pen, part, strength) {
  const { from, to, angleFrom, angleTo, way, gone, last } = part;
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const x = (to.x - from.x) / length, y = (to.y - from.y) / length;
  pen.globalAlpha = strength;
  pen.beginPath();
  for (const bristle of bristles) {
    const skip = Math.max(0, bristle.late - gone);
    if (!last && skip >= length) continue;
    const side = bristle.side * half, long = last ? bristle.tail : length + .3;
    const a = thickness(bristle, way), b = last ? 0 : thickness(bristle, way + length);
    if (!a && !b) continue;
    const ax = from.x - Math.sin(angleFrom) * side + x * skip, ay = from.y + Math.cos(angleFrom) * side + y * skip;
    const turnX = (Math.sin(angleFrom) - Math.sin(angleTo)) * side, turnY = (Math.cos(angleTo) - Math.cos(angleFrom)) * side;
    const bx = ax + x * (long - skip) + turnX, by = ay + y * (long - skip) + turnY;
    pen.moveTo(ax - y * a, ay + x * a);
    pen.lineTo(bx - y * b, by + x * b);
    pen.lineTo(bx + y * b, by - x * b);
    pen.lineTo(ax + y * a, ay - x * a);
  }
  pen.fill();
}

coat.fillStyle = sun.fillStyle = "#b5b052";

function makeStroke() {
  let from = null, angle = null, way = Math.random() * 1000, gone = 0, lastWay = null;

  const add = part => {
    drawPart(coat, part, .88);
    waiting.push({ ...part, born: performance.now(), step: 0 });
    paper.classList.remove("empty");
    start();
  };

  return {
    move(to) {
      if (!from) { from = to; return; }
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      if (length < 6) return;
      const goal = Math.atan2(to.y - from.y, to.x - from.x);
      // The brush turns slowly, and going back does not turn it around
      let turn = angle === null ? 0 : goal - angle;
      turn -= Math.PI * Math.round(turn / Math.PI);
      const next = angle === null ? goal : angle + turn * Math.min(1, length / 60);
      add({ from, to, angleFrom: angle ?? goal, angleTo: next, way, gone });
      lastWay = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
      from = to;
      angle = next;
      way += length;
      gone += length;
    },
    end() {
      if (!lastWay) return;
      const to = { x: from.x + lastWay.x, y: from.y + lastWay.y };
      add({ from, to, angleFrom: angle, angleTo: angle, way, gone, last: true });
      lastWay = null;
    },
  };
}

/* ---------- Drawing ---------- */

function show() {
  blue.globalCompositeOperation = "copy";
  blue.drawImage(sun.canvas, 0, 0);
  blue.globalCompositeOperation = "source-in";
  blue.drawImage(print.canvas, 0, 0);
  view.clearRect(0, 0, width, height);
  view.drawImage(coat.canvas, 0, 0);
  view.drawImage(blue.canvas, 0, 0);
}

// The brush that moves by itself: rows from left to right and back
let auto = null;

function startAuto() {
  const rows = 7, points = [];
  for (let row = 0; row < rows; row++) {
    const y = 110 + row * (height - 220) / (rows - 1);
    const left = 75 + Math.random() * 65, right = width - 75 - Math.random() * 65;
    const lean = (Math.random() - .5) * 30;
    for (let i = 0; i <= 40; i++) {
      const part = row % 2 ? 1 - i / 40 : i / 40;
      points.push({ x: left + (right - left) * part, y: y + lean * (part - .5) + Math.sin(part * 5 + row) * 5, row });
    }
  }
  auto = { points, done: 0, began: performance.now(), stroke: null, row: -1 };
  start();
}

function moveAuto(now) {
  const until = calm ? auto.points.length : Math.min(auto.points.length, Math.floor((now - auto.began) / 14));
  for (; auto.done < until; auto.done++) {
    const point = auto.points[auto.done];
    if (point.row !== auto.row) {
      auto.row = point.row;
      auto.stroke?.end();
      auto.stroke = makeStroke();
    }
    auto.stroke.move(point);
  }
  if (auto.done === auto.points.length) {
    auto.stroke.end();
    auto = null;
  }
}

let running = false;

function start() {
  if (running) return;
  running = true;
  requestAnimationFrame(frame);
}

function frame(now) {
  if (auto) moveAuto(now);
  for (const part of waiting) {
    const due = calm ? steps : Math.min(steps, Math.floor((now - part.born - 700) / 120) + 1);
    if (due > part.step) {
      // Strong enough to bring the print from step to due, also after a slow frame
      drawPart(sun, part, (due - part.step) / (steps - part.step));
      part.step = due;
    }
  }
  waiting = waiting.filter(part => part.step < steps);
  show();
  running = Boolean(auto || waiting.length);
  if (running) requestAnimationFrame(frame);
}

/* ---------- Pointer and buttons ---------- */

const strokes = new Map();
const place = event => ({
  x: event.offsetX / canvas.clientWidth * width,
  y: event.offsetY / canvas.clientHeight * height,
});

canvas.addEventListener("pointerdown", event => {
  if (event.button) return;
  canvas.setPointerCapture(event.pointerId);
  const stroke = makeStroke();
  stroke.move(place(event));
  strokes.set(event.pointerId, stroke);
});
canvas.addEventListener("pointermove", event => strokes.get(event.pointerId)?.move(place(event)));
for (const type of ["pointerup", "pointercancel"]) {
  canvas.addEventListener(type, event => {
    strokes.get(event.pointerId)?.end();
    strokes.delete(event.pointerId);
  });
}

document.querySelector("#brush").addEventListener("click", startAuto);

document.querySelector("#fresh").addEventListener("click", async () => {
  auto = null;
  waiting = [];
  strokes.clear();
  coat.clearRect(0, 0, width, height);
  sun.clearRect(0, 0, width, height);
  paper.classList.add("empty");
  show();
  current = (current + 1) % photos.length;
  await loadPhoto();
});

loadPhoto().then(startAuto);
