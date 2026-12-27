const main = document.querySelector("main");
const menu = document.querySelector("#menu");
const place = document.querySelector(".place strong");
const links = [...menu.querySelectorAll("a")];

// The browser opens and closes the menu. This only remembers where you are.
menu.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  event.preventDefault(); // a demo: there are no real pages to go to

  links.forEach(other => other.removeAttribute("aria-current"));
  link.setAttribute("aria-current", "page");
  place.textContent = link.textContent;

  // The bee rests on this petal, and the bud takes its color
  const petal = getComputedStyle(link).getPropertyValue("--petal");
  main.style.setProperty("--here", petal);
  main.style.setProperty("--current", links.indexOf(link));

  menu.hidePopover();
});
