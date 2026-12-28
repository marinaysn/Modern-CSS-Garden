const list = document.querySelector(".stops");
const stops = [...list.children];
const status = document.querySelector("[role=status]");

// The line of photos: the hidden one, the big one, then the queue
let line = [stops.at(-1), ...stops.slice(0, -1)];
let last = 0;

function place(jumper) {
  line.forEach((stop, index) => {
    const now = index === 1;
    stop.classList.toggle("jump", stop === jumper);
    stop.classList.toggle("now", now);
    stop.style.setProperty("--place", index - 1);
    stop.inert = index === 0 || index === line.length - 1; // these two are out of sight
  });

  const name = document.createElement("span");
  name.className = "visually-hidden";
  name.textContent = `${line[1].querySelector("h2").textContent}, `;
  status.replaceChildren(name, `${stops.indexOf(line[1]) + 1} / ${stops.length}`);
}

// Too fast, and there is no big photo yet to grow on top of
function tooFast() {
  const time = performance.now();
  if (time - last < 450) return true;
  last = time;
}

function goTo(stop) {
  if (stop === line[1] || tooFast()) return;
  const [hidden, big, ...queue] = line;
  line = [big, stop, ...queue.filter((other) => other !== stop), hidden];
  place(hidden); // from behind the big photo to the end of the queue, without a flight
}

function goBack() {
  if (tooFast()) return;
  line = [line.at(-1), ...line.slice(0, -1)];
  place();
}

const goNext = () => goTo(line[2]);

document.querySelector(".next").addEventListener("click", goNext);
document.querySelector(".back").addEventListener("click", goBack);
for (const stop of stops) stop.querySelector("button").addEventListener("click", () => goTo(stop));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") goNext();
  if (event.key === "ArrowLeft") goBack();
});

// Swipe with a finger
let startX;
list.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
list.addEventListener("touchend", (event) => {
  const way = event.changedTouches[0].clientX - startX;
  if (way < -40) goNext();
  if (way > 40) goBack();
});
