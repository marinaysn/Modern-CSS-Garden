const carousel = document.querySelector(".carousel");
const viewport = carousel.querySelector(".viewport");
const reviews = [...carousel.querySelectorAll(".review")];
const dots = carousel.querySelector(".dots");
const counter = carousel.querySelector(".counter");
const playback = carousel.querySelector(".playback");
const narrow = matchMedia("(max-width: 32rem)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let page = 0;
let playing = !reducedMotion.matches;
let timer;

function pageSize() { return narrow.matches ? 1 : 3; }
function pageCount() { return Math.ceil(reviews.length / pageSize()); }

function showState() {
  [...dots.children].forEach((dot, index) => dot.setAttribute("aria-current", String(index === page)));
  counter.textContent = `Page ${page + 1} of ${pageCount()}`;
}

function setPlaying(value) {
  clearInterval(timer);
  playing = value;
  playback.textContent = playing ? "Pause" : "Play";
  playback.setAttribute("aria-label", playing ? "Pause automatic slides" : "Play automatic slides");
  counter.setAttribute("aria-live", playing ? "off" : "polite");
  if (playing) {
    timer = setInterval(() => {
      if (!document.hidden) go(page + 1, false);
    }, 5500);
  }
}

function go(next, manual = true) {
  if (manual) setPlaying(false);
  page = (next + pageCount()) % pageCount();
  const target = reviews[page * pageSize()];
  viewport.scrollTo({ left: target.offsetLeft - reviews[0].offsetLeft, behavior: reducedMotion.matches ? "instant" : "smooth" });
  showState();
}

function layout() {
  page = Math.min(page, pageCount() - 1);
  dots.replaceChildren(...Array.from({ length: pageCount() }, (_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show testimonial page ${index + 1}`);
    dot.addEventListener("click", () => go(index));
    return dot;
  }));
  viewport.scrollTo({ left: reviews[page * pageSize()].offsetLeft - reviews[0].offsetLeft, behavior: "instant" });
  showState();
}

carousel.querySelector(".previous").addEventListener("click", () => go(page - 1));
carousel.querySelector(".next").addEventListener("click", () => go(page + 1));
playback.addEventListener("click", () => setPlaying(!playing));
viewport.addEventListener("keydown", (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  go(page + (event.key === 'ArrowRight' ? 1 : -1));
});
viewport.addEventListener("pointerdown", () => setPlaying(false));
viewport.addEventListener("wheel", () => setPlaying(false), { passive: true });
viewport.addEventListener("scroll", () => {
  const distance = pageSize() === 1 ? reviews[1].offsetLeft - reviews[0].offsetLeft : reviews[3].offsetLeft - reviews[0].offsetLeft;
  page = Math.min(pageCount() - 1, Math.max(0, Math.round(viewport.scrollLeft / distance)));
  showState();
}, { passive: true });
narrow.addEventListener("change", layout);
new ResizeObserver(layout).observe(viewport);
reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) setPlaying(false); });
layout();
setPlaying(playing);
