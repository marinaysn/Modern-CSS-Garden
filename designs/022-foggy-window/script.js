const glass = document.querySelector(".glass");
const photo = document.querySelector("img");
const wipes = document.querySelector(".wipes");
const clearButton = document.querySelector(".clear");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const views = [
  ["images/boat.webp", "Four people in a small boat on a golden lake at sunset"],
  ["images/friends.webp", "Four friends arm in arm in a wheat field, seen from behind"],
  ["images/sea.webp", "Two rows of old wooden posts walking out into a misty sea"],
];
let view = 0;
let last = null; // where the hand was a moment ago
let count = 0;

function add(className, x, y, style = {}) {
  const spot = document.createElement("span");
  spot.className = className;
  for (const [name, value] of Object.entries({ "--x": x, "--y": y, ...style })) {
    spot.style.setProperty(name, value);
  }
  spot.addEventListener("animationend", () => spot.remove()); // the fog is back
  wipes.append(spot);
}

// Fills the way from the last point to this one, so a fast hand leaves no gaps
function wipeTo(x, y) {
  const { width, height } = glass.getBoundingClientRect();
  const from = last ?? { x, y };
  const distance = Math.hypot((x - from.x) * width, (y - from.y) * height);
  if (last && distance < 14) return;

  const steps = Math.max(1, Math.round(distance / 18));
  for (let i = 1; i <= steps; i++) {
    const spotX = from.x + (x - from.x) * i / steps;
    const spotY = from.y + (y - from.y) * i / steps;
    add("wipe", spotX, spotY);
    if (++count % 14 === 0 && !calm.matches) add("drip", spotX, spotY, { "--long": 18 + (count * 7) % 30 });
  }
  last = { x, y };
}

// A mouse wipes when it moves, a finger when it slides
glass.addEventListener("pointermove", event => {
  const box = glass.getBoundingClientRect();
  wipeTo((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
});
glass.addEventListener("pointerleave", () => last = null);
glass.addEventListener("pointercancel", () => last = null);

// Somebody has already drawn a heart on the glass
function drawHeart() {
  for (let i = 0; i < 44; i++) {
    const t = i / 44 * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    add("wipe", 0.25 + x * 0.0105, 0.46 - y * 0.014, {
      "--size": "7cqw",
      "--wait": calm.matches ? "0s" : `${0.5 + i * 0.03}s`,
    });
  }
}

function setClean(clean) {
  glass.classList.toggle("clean", clean);
  clearButton.setAttribute("aria-pressed", clean);
}

function show() {
  [photo.src, photo.alt] = views[view];
  glass.style.setProperty("--photo", `url("${photo.src}")`);
  wipes.replaceChildren();
  setClean(false);
  drawHeart();
}

clearButton.addEventListener("click", () => setClean(!glass.classList.contains("clean")));
document.querySelector(".next").addEventListener("click", () => {
  view = (view + 1) % views.length;
  show();
});

show();
