const menu = document.querySelector(".menu");
const place = document.querySelector(".place");
const nudges = new WeakMap();

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault();
  nudges.get(link)?.cancel();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nudges.set(link, link.animate([
      { translate: "0 0" },
      { translate: "0 4px", offset: 0.35 },
      { translate: "0 -1px", offset: 0.7 },
      { translate: "0 0" }
    ], { duration: 320, easing: "ease-out" }));
  }
  menu.querySelector("[aria-current]")?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "page");
  place.textContent = `You are here: ${link.textContent.trim()}`;
});
