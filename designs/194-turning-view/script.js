// The browser does the scrolling and CSS does the turning. This only connects the buttons.
const row = document.querySelector("ul");
const back = document.querySelector(".back");
const next = document.querySelector(".next");
const dots = [...document.querySelectorAll("nav button")];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

let now = 0;

const goTo = index => row.scrollTo({
  left: index * row.clientWidth,
  behavior: calm.matches ? "instant" : "smooth"
});

back.addEventListener("click", () => goTo(now - 1));
next.addEventListener("click", () => goTo(now + 1));
dots.forEach((dot, index) => dot.addEventListener("click", () => goTo(index)));

row.addEventListener("scroll", () => {
  now = Math.round(row.scrollLeft / row.clientWidth);
  back.disabled = now === 0;
  next.disabled = now === dots.length - 1;
  dots.forEach((dot, index) => {
    if (index === now) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
});
