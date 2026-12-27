const pond = document.querySelector(".pond");
const water = pond.querySelector(".water");
const clock = pond.querySelector(".clock");
const slider = document.querySelector("#travel");
const text = document.querySelector("time");

const mirror = clock.cloneNode(true);
water.append(mirror);
const clocks = [clock, mirror];

let shift = 0; // how far we travelled, in milliseconds

function setDigit(place, digit) {
  const current = place.querySelector("span:not(.old)");
  if (current?.textContent === digit) return;

  const next = document.createElement("span");
  next.textContent = digit;
  current?.classList.add("old"); // CSS makes it sink
  place.replaceChildren(...(current ? [current, next] : [next]));
}

function show() {
  const now = new Date(Date.now() + shift);
  const hour = now.getHours();
  const minute = now.getMinutes();

  // 12-hour clock: 0 becomes 12, and every number gets two digits
  const digits = [hour % 12 || 12, minute, now.getSeconds()].map((n) => String(n).padStart(2, "0")).join("");
  const half = hour < 12 ? "AM" : "PM";

  for (const one of clocks) {
    one.querySelectorAll(".tile i").forEach((place, i) => setDigit(place, digits[i]));
    one.querySelector(".half").textContent = half;
  }

  pond.style.setProperty("--hour", hour + minute / 60);
  pond.dataset.sky = hour < 5 || hour >= 20 ? "night" : hour < 8 ? "dawn" : hour < 17 ? "day" : "dusk";

  // For screen readers and the slider
  const label = `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${half}`;
  if (text.textContent !== label) text.textContent = label;
  slider.value = hour * 60 + minute;
  slider.setAttribute("aria-valuetext", label);
}

function tick() {
  show();

  water.querySelector(".ring")?.remove();
  const ring = document.createElement("i");
  ring.className = "ring";
  water.append(ring);

  setTimeout(tick, 1000 - (Date.now() % 1000)); // wait for the next full second
}

slider.addEventListener("input", () => {
  const target = new Date();
  target.setHours(0, Number(slider.value));
  shift = target - Date.now();
  show();
});

document.querySelector("button").addEventListener("click", () => {
  shift = 0;
  show();
});

tick();
