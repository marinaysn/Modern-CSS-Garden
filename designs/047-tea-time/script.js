const main = document.querySelector("main");
const slider = document.querySelector("input");
const output = document.querySelector("output");
const button = document.querySelector("button");
const note = document.querySelector(".note");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;

function show(value) {
  const percent = Math.round(value);
  main.style.setProperty("--brew", value);
  slider.value = percent;
  output.value = `${percent}%`;
  const message = percent === 100 ? "Just right. This moment is yours."
    : percent > 65 ? "Amber, warm, almost there."
    : percent > 0 ? "A little patience, a little warmth." : "A fresh start.";
  if (note.textContent !== message) note.textContent = message;
}

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  main.removeAttribute("data-brewing");
  button.textContent = Number(slider.value) === 100 ? "Another little pause" : "Brew a little calm";
}

slider.addEventListener("input", () => {
  show(Number(slider.value));
  stop();
});

button.addEventListener("click", () => {
  if (frame) return stop();
  if (Number(slider.value) === 100) show(0);
  if (reducedMotion.matches) {
    show(100);
    stop();
    return;
  }

  const start = Number(slider.value);
  const started = performance.now();
  main.setAttribute("data-brewing", "");
  button.textContent = "Take your time · Pause";

  function brew(now) {
    const value = Math.min(100, start + (now - started) / 60);
    show(value);
    if (value === 100) return stop();
    frame = requestAnimationFrame(brew);
  }

  frame = requestAnimationFrame(brew);
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches && frame) {
    show(100);
    stop();
  }
});
