// Only for the demo: marks the clicked link as the current page.
// On a real website each page sets aria-current itself, and no script is needed.
const menu = document.querySelector(".menu");

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault(); // the demo links lead nowhere
  menu.querySelector("[aria-current]").removeAttribute("aria-current");
  link.setAttribute("aria-current", "page");
});
