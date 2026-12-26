const DROPS = 24;
const MAX_DROPS = 72; // fast clicking adds up to 3 blasts at once
const CIRCLE = 2 * Math.PI;

const button = document.querySelector(".blast");
const liquid = document.querySelector(".liquid");
const orb = document.querySelector(".orb");
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");

const random = (min, max) => min + Math.random() * (max - min);

// Where was the ball pressed? angle = which side, force = 0 (middle) to 1 (edge)
function getAim(event) {
  if (event.detail === 0) return { angle: 0, force: 0 }; // keyboard: act like the middle

  const ball = button.getBoundingClientRect();
  const x = (event.clientX - ball.left) / ball.width - 0.5;
  const y = (event.clientY - ball.top) / ball.height - 0.5;
  const fromMiddle = Math.hypot(x, y) * 2;

  return { angle: Math.atan2(y, x), force: fromMiddle < 0.3 ? 0 : Math.min(1, fromMiddle / 0.7) };
}

function addDrop(index, aim) {
  // Middle: a full circle. Edge: a narrow fan. A few drops always go their own way.
  const stray = aim.force > 0 && index % 6 === 0;
  const fan = stray ? CIRCLE : CIRCLE * (1 - 0.7 * aim.force);
  const place = (index + random(0.1, 0.9)) / DROPS - 0.5; // -0.5 to 0.5
  const angle = aim.angle + place * fan;
  const distance = stray ? random(14, 24) : random(16, 40); // vmin = % of the shorter screen side

  const drop = document.createElement("span");
  drop.className = "drop";
  drop.style.setProperty("--x", `${Math.cos(angle) * distance}vmin`);
  drop.style.setProperty("--y", `${Math.sin(angle) * distance}vmin`);
  drop.style.setProperty("--size", random(0.12, 0.32));
  drop.style.setProperty("--mix", `${50 + Math.cos(angle) * 50}%`); // first color left, second right
  drop.style.setProperty("--time", `${random(1300, 1850)}ms`);

  drop.addEventListener("animationend", () => drop.remove());
  liquid.append(drop);
}

button.addEventListener("click", (event) => {
  // Restart the ball's animation, even if it is still running
  button.classList.remove("bursting");
  void button.offsetWidth;
  button.classList.add("bursting");

  if (lessMotion.matches || liquid.querySelectorAll(".drop").length + DROPS > MAX_DROPS) return;
  const aim = getAim(event);
  for (let i = 0; i < DROPS; i++) addDrop(i, aim);
});

orb.addEventListener("animationend", () => button.classList.remove("bursting"));
