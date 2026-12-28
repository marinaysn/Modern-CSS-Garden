// marina
const form = document.querySelector("form");
const inputs = [...form.querySelectorAll("input")];
const pond = document.querySelector(".pond");
const frog = document.querySelector(".frog");
const text = document.querySelector(".text");
const status = document.querySelector("[role=status]");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const messages = [
  "This button is shy. Fill in the form first.",
  "One down. The frog is getting tired...",
  "It sits still now. Log in!",
];

let place = 0.5; // 0 is the left bank, 1 is the right bank
let done = 0; // how many fields are correct

function hopTo(next) {
  frog.style.setProperty("--lean", next > place ? 1 : -1);
  place = Math.min(1, Math.max(0, next));
  frog.style.setProperty("--place", place);
  if (!calm.matches) frog.classList.add("hop");
}

frog.addEventListener("animationend", () => frog.classList.remove("hop"));

document.addEventListener("pointermove", (event) => {
  const box = frog.getBoundingClientRect();
  const x = event.clientX - (box.left + box.width / 2);
  const y = event.clientY - (box.top + box.height / 2);
  const distance = Math.hypot(x, y) || 1;

  // The eyes always follow you
  frog.style.setProperty("--look-x", x / Math.max(distance, 60));
  frog.style.setProperty("--look-y", y / Math.max(distance, 60));

  // Keyboard and reduced motion: the frog never runs away
  if (done === 2 || calm.matches || frog.classList.contains("hop")) return;

  const reach = done ? 65 : 105; // a tired frog lets you come closer
  if (distance > reach) return;

  const away = x < 0 ? 1 : -1;
  const next = place + away * (done ? 0.35 : 0.55);
  const cornered = away > 0 ? place > 0.85 : place < 0.15;
  hopTo(cornered ? 0.5 - away * (0.3 + Math.random() * 0.2) : next); // over your head!
});

form.addEventListener("input", () => {
  const before = done;
  done = inputs.filter((input) => input.validity.valid).length;
  form.dataset.done = done;
  form.classList.remove("in");
  text.textContent = "Log in";
  status.textContent = messages[done];
  if (done === 2 && before !== 2) hopTo(0.5); // back to the big leaf
});

form.addEventListener("submit", () => {
  form.classList.add("in");
  text.textContent = "Welcome!";
  status.textContent = "A prince, all along! Nothing was sent.";
});
// end marina
