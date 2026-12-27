const button = document.querySelector(".blow");
const rotor = document.querySelector(".rotor");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let blowing = false;
let speed = 0;
let angle = 0;
let frame = 0;
let previousTime = 0;
let keyboardInput = false;
let gustTimer;

function animate(time) {
  const seconds = Math.min((time - previousTime) / 1000, 0.05);
  previousTime = time;
  const target = blowing ? 720 : 0;
  // Exponential easing makes acceleration and coasting independent of frame rate.
  speed += (target - speed) * (1 - Math.exp(-seconds * (blowing ? 1.8 : 1.3)));
  angle = (angle + speed * seconds) % 360;
  rotor.style.setProperty("--turn", `${angle}deg`);
  frame = blowing || speed > 0.5 ? requestAnimationFrame(animate) : 0;
}

function setWind(value) {
  blowing = value;
  document.body.toggleAttribute("data-blowing", value);
  if (reducedMotion.matches) return;
  if (!frame && (blowing || speed > 0.5)) {
    previousTime = performance.now();
    frame = requestAnimationFrame(animate);
  }
}

button.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  clearTimeout(gustTimer);
  button.setPointerCapture(event.pointerId);
  setWind(true);
});

for (const type of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
  button.addEventListener(type, () => setWind(false));
}

button.addEventListener("keydown", (event) => {
  if (![" ", "Enter"].includes(event.key)) return;
  event.preventDefault();
  keyboardInput = true;
  setWind(true);
});

button.addEventListener("keyup", (event) => {
  if (![" ", "Enter"].includes(event.key)) return;
  event.preventDefault();
  setWind(false);
  setTimeout(() => { keyboardInput = false; }, 0);
});

// Assistive technologies can activate a button without pointer or key events.
button.addEventListener("click", (event) => {
  if (event.detail !== 0 || keyboardInput) return;
  clearTimeout(gustTimer);
  setWind(true);
  gustTimer = setTimeout(() => setWind(false), 700);
});

function stop() {
  clearTimeout(gustTimer);
  setWind(false);
  cancelAnimationFrame(frame);
  frame = 0;
  speed = 0;
  keyboardInput = false;
}

window.addEventListener("blur", stop);
document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
reducedMotion.addEventListener("change", stop);
