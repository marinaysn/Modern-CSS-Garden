// CSS does the swing. This only gives a sign a small push when you click it.
const signs = document.querySelector(".post ul");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

signs.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault(); // a demo: there is no page to open
  if (calm.matches) return;

  // `rotate` is added on top of the CSS `transform`, so the two never fight.
  // --side is 1 or -1, so left and right signs both move away from you.
  link.animate({
    rotate: ["y 0deg", "y calc(var(--side) * -16deg)", "y calc(var(--side) * 5deg)", "y 0deg"],
    offset: [0, 0.25, 0.6, 1],
    easing: "ease-in-out",
  }, 600);
});
