const main = document.querySelector("main");
const input = document.querySelector("input");
const show = document.querySelector("button");
const word = document.querySelector(".word");
const items = document.querySelectorAll("#rules li");

/* ---------- The rules ---------- */

// Words and patterns that a thief tries first
const easy = /pass?w[o0]rd|qwert|asdf|letmein|welcome|admin|iloveyou|0123|1234|2345|3456|abcd|(.)\1\1/i;

// One test for each line of the list, in the same order
const tests = [
  (text) => /[a-z]/.test(text),
  (text) => /[A-Z]/.test(text),
  (text) => /\d/.test(text),
  (text) => /[^A-Za-z0-9\s]/.test(text),
  (text) => text.length >= 12,
  (text) => text.length >= 6 && !easy.test(text),
];
const words = ["Nothing typed yet", "Very weak", "Weak", "Fair", "Good", "Strong"];

function check() {
  const text = input.value;
  const done = tests.map((test) => test(text));
  items.forEach((item, i) => item.classList.toggle("ok", done[i]));

  // The first five rules give the points. An easy or short one never gets more than 2.
  const points = done.slice(0, 5).filter(Boolean).length;
  const guessed = easy.test(text);
  const weak = guessed || text.length < 8;
  const score = text ? Math.max(1, weak ? Math.min(points, 2) : points) : 0;

  main.dataset.score = score;
  word.textContent = guessed ? `${words[score]}: easy to guess` : words[score];
  smoothTo(score / 5);
}

show.addEventListener("click", () => {
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  show.setAttribute("aria-pressed", visible);
});

/* ---------- The silk ---------- */

// The canvas is small on purpose. The browser makes it bigger, and that softens it.
const canvas = document.querySelector(".silk");
const pen = canvas.getContext("2d");
const { width, height } = canvas;
const image = pen.createImageData(width, height);
const cloth = new Float32Array((width + 1) * (height + 1));
const still = matchMedia("(prefers-reduced-motion: reduce)");

let smooth = 0; // 0 is crumpled, 1 is smooth
let from = 0;
let to = 0;
let start = 0;
let running = false;

function draw() {
  const pull = 0.38 + 0.52 * (1 - smooth); // how much the cloth is twisted

  // 1. How high is the cloth here? Every round bends the space a little more,
  //    so simple waves turn into folds that flow into each other.
  for (let y = 0, i = 0; y <= height; y++) {
    for (let x = 0; x <= width; x++, i++) {
      let a = (x / height) * 3 + 1;
      let b = (y / height) * 3 + 2;
      for (let n = 1; n <= 5; n++) {
        a += (pull / n) * Math.sin(n * b * 1.3 + n * 1.7 + smooth * 0.6);
        b += (pull / n) * Math.cos(n * a * 1.1 + n * 0.9 - smooth * 0.4);
      }
      cloth[i] = Math.sin(a * 1.2 + b * 0.7) * 0.2;
    }
  }

  // 2. Two lamps. A slope that faces one of them is bright, all the others stay black.
  for (let y = 0, p = 0; y < height; y++) {
    for (let x = 0; x < width; x++, p += 4) {
      const i = y * (width + 1) + x;
      const dx = (cloth[i + 1] - cloth[i]) * height;
      const dy = (cloth[i + width + 1] - cloth[i]) * height;
      const length = Math.sqrt(dx * dx + dy * dy + 1);
      const lamp = Math.max(0, (0.6 * dx + 0.45 * dy + 0.66) / length) ** 9;
      const side = Math.max(0, (-0.7 * dx - 0.2 * dy + 0.68) / length) ** 12;
      image.data[p] = image.data[p + 1] = image.data[p + 2] = 9 + Math.min(1, lamp + side * 0.28) * 200;
      image.data[p + 3] = 255;
    }
  }
  pen.putImageData(image, 0, 0);
}

// Draws only while the cloth is moving, then stops
function frame(now) {
  const t = Math.min((now - start) / 1400, 1);
  smooth = from + (to - from) * (1 - (1 - t) ** 3);
  draw();
  running = t < 1;
  if (running) requestAnimationFrame(frame);
}

function smoothTo(value) {
  if (value === to) return;
  from = smooth;
  to = value;
  start = still.matches ? -Infinity : performance.now();
  if (!running) {
    running = true;
    requestAnimationFrame(frame);
  }
}

draw();
input.addEventListener("input", check);
check(); // the browser can remember the text after a reload
