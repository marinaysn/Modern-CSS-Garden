// marina
const globe = document.querySelector(".globe");
const snow = document.querySelector(".snow");
const random = (from, to) => from + Math.random() * (to - from);

// Every flake gets two places: one in the storm and one on the ground
for (let n = 0; n < 90; n++) {
  const flake = document.createElement("i");
  const x = random(-40, 40);

  const values = {
    "--rest-x": x,
    "--rest-y": 22 + (x / 50) ** 2 * 4 + random(0, 12), // on the snowy hill
    "--angle": `${random(0, 360)}deg`,
    "--far": random(6, 45),
    "--laps": Math.random() < 0.75 ? 1 : 2, // whole numbers, so the circle closes
    "--late": Math.random(), // some flakes fall sooner than others
    "--size": random(0.9, 2.2),
  };
  for (const [name, value] of Object.entries(values)) flake.style.setProperty(name, value);
  snow.append(flake);
}

// The storm is on for half a second. CSS needs seven to calm it down.
let timer;
function storm() {
  globe.classList.add("storm");
  clearTimeout(timer);
  timer = setTimeout(() => globe.classList.remove("storm"), 500);
}

let start = null;
let way = 0; // how far you have moved it

globe.addEventListener("pointerdown", (event) => {
  start = { x: event.clientX, y: event.clientY };
  way = 0;
  globe.setPointerCapture(event.pointerId);
});

globe.addEventListener("pointermove", (event) => {
  if (!start) return;
  const limit = (value) => Math.max(-60, Math.min(60, value));
  globe.classList.add("held");
  globe.style.setProperty("--x", limit(event.clientX - start.x));
  globe.style.setProperty("--y", limit(event.clientY - start.y));
  way += Math.hypot(event.movementX, event.movementY);
  if (way > 40) storm();
});

function letGo() {
  start = null;
  globe.classList.remove("held");
  globe.style.setProperty("--x", 0);
  globe.style.setProperty("--y", 0);
}
globe.addEventListener("pointerup", letGo);
globe.addEventListener("pointercancel", letGo);

// A click or a key: the globe shakes itself
globe.addEventListener("click", (event) => {
  if (event.detail > 0 && way > 10) return; // this was a shake by hand
  globe.classList.add("rattle");
  storm();
});
globe.addEventListener("animationend", (event) => {
  if (event.animationName === "rattle") globe.classList.remove("rattle");
});
// end marina
