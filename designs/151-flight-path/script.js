const main = document.querySelector("main");
const sky = document.querySelector(".sky");
const range = document.querySelector("input");
const button = document.querySelector("button");

const minutes = 255; // the whole flight
const seconds = 24; // so long it takes here
const dots = 36;

for (let i = 0; i < dots; i++) {
  const dot = document.createElement("i");
  dot.style.setProperty("--at", i / (dots - 1));
  sky.prepend(dot);
}

let place = 0; // from 0 to 1
let flying = false;
let before = 0;

function show() {
  main.style.setProperty("--p", place);
  range.value = Math.round(place * minutes);
  const left = minutes - range.value;
  range.setAttribute("aria-valuetext", left ? `${Math.floor(left / 60)} hours ${left % 60} minutes left` : "Landed");
  button.textContent = flying ? "Pause" : place === 1 ? "Again" : "Fly";
}

function frame(now) {
  if (!flying) return;
  place = Math.min(place + (now - before) / 1000 / seconds, 1);
  before = now;
  if (place === 1) flying = false;
  show();
  requestAnimationFrame(frame);
}

function fly() {
  if (place === 1) place = 0;
  flying = true;
  before = performance.now();
  show();
  requestAnimationFrame(frame);
}

button.addEventListener("click", () => {
  if (!flying) return fly();
  flying = false;
  show();
});

// Your hand on the slider stops the flight
range.addEventListener("input", () => {
  flying = false;
  place = range.value / minutes;
  show();
});

if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  place = 0.4;
  show();
} else {
  fly();
}
