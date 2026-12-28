const phone = document.querySelector(".phone");
const field = document.querySelector("input");
const dial = document.querySelector(".dial");
const wheel = document.querySelector(".wheel");
const status = document.querySelector("[role=status]");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// A big number has a long way to the stop: 1 turns 60 degrees, 0 turns 330
const wayOf = (digit) => 30 + 30 * (Number(digit) || 10);

function write(digit) {
  if (field.value.length < field.maxLength) field.value += digit;
  status.textContent = "Dial on, or press Call.";
}

// ---------- The wheel turns by itself: a tap, a key, or typing ----------

let line = Promise.resolve(); // fast taps wait here for their turn
let waiting = 0;

function turn(digit, atStop) {
  waiting++;
  line = line.then(async () => {
    if (!calm.matches) {
      const way = `${wayOf(digit)}deg`;
      const time = wayOf(digit) * 1.6 + 120;
      await wheel.animate({ rotate: ["0deg", way] }, { duration: time, easing: "ease-in-out", fill: "forwards" }).finished;
      atStop?.();
      const back = wheel.animate({ rotate: [way, "0deg"] }, { duration: time * 1.3 });
      wheel.getAnimations().filter((one) => one !== back).forEach((one) => one.cancel());
      await back.finished;
    } else atStop?.();
    waiting--;
  });
}

// ---------- You turn the wheel ----------

let pull = null;
let dragged = false; // a real pull is not a tap

// Where is the finger around the middle of the dial? atan2 gives the angle.
function angleOf(event) {
  const box = dial.getBoundingClientRect();
  const x = event.clientX - (box.left + box.width / 2);
  const y = event.clientY - (box.top + box.height / 2);
  return Math.atan2(y, x) * 180 / Math.PI;
}

dial.addEventListener("pointerdown", (event) => {
  const digit = event.target.closest(".digit")?.textContent;
  dragged = false;
  if (!digit || waiting || pull) return;
  pull = { digit, angle: angleOf(event), turned: 0, far: 0 };
  event.target.setPointerCapture(event.pointerId);
});

dial.addEventListener("pointermove", (event) => {
  if (!pull) return;
  const angle = angleOf(event);
  // From 179 to -179 is a step of 2 degrees, not of 358
  const step = (angle - pull.angle + 540) % 360 - 180;
  pull.angle = angle;
  pull.turned += step;
  const way = wayOf(pull.digit);
  const shown = Math.max(0, Math.min(way, pull.turned));
  pull.far = Math.max(pull.far, shown);
  wheel.style.transition = "none";
  wheel.style.rotate = `${shown}deg`;
  dial.classList.toggle("caught", shown > way - 8);
});

function letGo() {
  if (!pull) return;
  const { digit, far } = pull;
  const caught = dial.classList.contains("caught");
  pull = null;
  dial.classList.remove("caught");

  // The spring pulls the wheel back: a longer way needs more time
  wheel.style.transition = `rotate ${far * 2 + 100}ms linear`;
  wheel.style.rotate = "0deg";
  if (caught) write(digit);
  else if (far > 8) status.textContent = "Not far enough. Go all the way to the stop.";
  dragged = far > 8;
}
dial.addEventListener("pointerup", letGo);
dial.addEventListener("pointercancel", letGo);

dial.addEventListener("click", (event) => {
  const digit = event.target.closest(".digit")?.textContent;
  if (digit && !(dragged && event.detail)) turn(digit, () => write(digit));
  dragged = false;
});

// ---------- The field and the call ----------

field.addEventListener("input", (event) => {
  field.value = field.value.replace(/\D/g, "");
  if (/^\d$/.test(event.data) && !waiting) turn(event.data);
});

document.querySelector(".erase").addEventListener("click", () => {
  field.value = field.value.slice(0, -1);
});

phone.addEventListener("submit", () => {
  if (field.value.length < 3) {
    status.textContent = "Dial 3 digits or more first.";
    return;
  }
  status.textContent = "Ring, ring...";
  phone.classList.add("ring");
  setTimeout(() => {
    phone.classList.remove("ring");
    status.textContent = "Nobody is home. Happy holidays!";
  }, 2400);
});
