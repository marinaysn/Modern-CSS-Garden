const main = document.querySelector("main");
const sky = document.querySelector(".sky");
const pause = document.querySelector("[type=checkbox]");
const still = matchMedia("(prefers-reduced-motion: reduce)");

const step = 78; // a big star after so many pixels
const random = (from, to) => from + Math.random() * (to - from);

let last = null; // the last big star
let way = 0; // pixels since the last small star
let place = null; // where the pointer was
let touched = -Infinity; // when somebody last moved it

function add(name, values) {
  const star = document.createElement("i");
  star.className = name;
  for (const [key, value] of Object.entries(values)) star.style.setProperty(`--${key}`, value);
  star.addEventListener("animationend", () => star.remove());
  sky.append(star);
}

function dust(x, y) {
  add("dust", {
    x: `${x}px`,
    y: `${y}px`,
    size: `${random(5, 15)}px`,
    dx: `${random(-70, 70)}px`,
    dy: `${random(-45, 100)}px`,
    turn: `${random(-180, 180)}deg`,
    time: `${random(1, 2.2)}s`,
  });
}

function fix(x, y, joined = true) {
  if (last && joined) {
    const dx = x - last.x;
    const dy = y - last.y;
    add("line", { x: `${last.x}px`, y: `${last.y}px`, long: `${Math.hypot(dx, dy)}px`, angle: `${Math.atan2(dy, dx)}rad` });
  }
  add("fixed", { x: `${x}px`, y: `${y}px`, size: `${random(18, 32)}px` });
  last = { x, y };
}

function sprinkle(x, y) {
  if (place) way += Math.hypot(x - place.x, y - place.y);
  place = { x, y };
  if (way > 14) {
    way = 0;
    dust(x, y);
  }
}

/* ---------- Your constellation ---------- */

main.addEventListener("pointermove", (event) => {
  if (pause.checked || still.matches) return;
  const box = sky.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;

  // After a rest a new constellation begins, not joined to the old one
  if (event.timeStamp - touched > 1500) last = place = null;
  touched = event.timeStamp;

  sprinkle(x, y);
  if (!last || Math.hypot(x - last.x, y - last.y) > step) fix(x, y);
});

/* ---------- Real ones, when nobody moves ---------- */

// Every number is a place in a box of 100 x 100. null lifts the pen.
const real = [
  // The Plough
  [[2, 18], [24, 24], [40, 38], [58, 50], [64, 78], [96, 74], [98, 40], [58, 50]],
  // Cassiopeia
  [[4, 30], [26, 78], [50, 42], [74, 82], [96, 22]],
  // Orion
  [[18, 6], [40, 48], [22, 94], [80, 86], [60, 42], [74, 12], [18, 6], null, [40, 48], [50, 45], [60, 42]],
];
let number = 0;

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

// Scrolled out of view: draw nothing
let seen = false;
new IntersectionObserver(([entry]) => (seen = entry.isIntersecting)).observe(main);

const resting = () => seen && !pause.checked && !document.hidden && performance.now() - touched > 3500;

function spots(shape) {
  const { width, height } = sky.getBoundingClientRect();
  const size = Math.min(width * 0.5, height * 0.62);
  const left = width > 700 ? width * 0.45 : (width - size) / 2;
  const top = height * 0.08;
  return shape.map((spot) => spot && { x: left + (spot[0] / 100) * size * 1.2, y: top + (spot[1] / 100) * size });
}

async function show() {
  for (;;) {
    if (!resting()) {
      await wait(400);
      continue;
    }
    last = place = null;
    const shape = spots(real[number++ % real.length]);
    let from = null;
    for (const spot of shape) {
      if (!resting()) break;
      if (!spot) {
        last = place = from = null;
        continue;
      }
      // The pen glides from star to star and loses dust on the way
      for (let t = 0; from && t < 1 && resting(); t += 0.07) {
        sprinkle(from.x + (spot.x - from.x) * t, from.y + (spot.y - from.y) * t);
        await wait(24);
      }
      if (!resting()) break;
      fix(spot.x, spot.y);
      from = spot;
    }
    await wait(5200);
  }
}

// Reduced motion: one quiet constellation that stays
if (still.matches) {
  for (const spot of spots(real[0])) fix(spot.x, spot.y);
  for (const star of sky.children) star.style.animation = "none";
} else {
  show();
}
