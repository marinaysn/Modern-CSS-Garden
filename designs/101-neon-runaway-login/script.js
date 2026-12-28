// marina
const form = document.querySelector("form");
const inputs = [...form.querySelectorAll("input")];
const track = document.querySelector(".track");
const button = document.querySelector("button");
const text = document.querySelector(".text");
const status = document.querySelector("[role=status]");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const messages = [
  "Fill in the form. Until then, it runs.",
  "It's getting tired...",
  "Fine. It stays put now.",
];

let done = 0; // how many fields are correct
let x = 0; // where the button is going, in pixels from the middle
let timer;

function runTo(next) {
  button.style.setProperty("--tilt", Math.sign(next - x));
  button.style.setProperty("--x", next);
  x = next;
  clearTimeout(timer);
  timer = setTimeout(() => button.style.setProperty("--tilt", 0), 180);
}

function runAway(event) {
  // Keyboard and reduced motion: the button never moves
  if (done === 2 || calm.matches) return;

  const box = track.getBoundingClientRect();
  const mouse = event.clientX - (box.left + box.width / 2);
  const above = Math.abs(event.clientY - (box.top + box.height / 2));
  const half = button.offsetWidth / 2;
  const gap = half + (done ? 8 : 26); // a tired button lets you come closer
  if (above > box.height || Math.abs(mouse - x) >= gap) return;

  // Stay on the same side of the mouse. No room left? Slip past to the other side.
  const wall = box.width / 2 - half - 6;
  let side = x < mouse ? -1 : 1;
  if (Math.abs(mouse + side * gap) > wall) side = -side;
  runTo(Math.max(-wall, Math.min(wall, mouse + side * gap)));
}

document.addEventListener("pointermove", runAway);
document.addEventListener("pointerdown", runAway);

let login;
form.addEventListener("input", () => {
  clearTimeout(login);
  done = inputs.filter((input) => input.validity.valid).length;
  form.dataset.state = "";
  text.textContent = "Log in";
  status.textContent = messages[done];
  if (done === 2 && x !== 0) runTo(0);
});

form.addEventListener("submit", () => {
  if (form.dataset.state) return; // one login is enough
  form.dataset.state = "busy";
  status.textContent = "Logging in...";
  login = setTimeout(() => {
    form.dataset.state = "in";
    text.textContent = "Welcome back!";
    status.textContent = "You caught it! Nothing was sent.";
    if (!calm.matches) sparks();
  }, 1200);
});

// Little lights fly out of the button
function sparks() {
  for (let n = 0; n < 22; n++) {
    const spark = document.createElement("i");
    spark.style.setProperty("--angle", `${Math.random() * 360}deg`);
    spark.style.setProperty("--far", `${4 + Math.random() * 6}rem`);
    spark.addEventListener("animationend", () => spark.remove());
    track.append(spark);
  }
}
// end marina
