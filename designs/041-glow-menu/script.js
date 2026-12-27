const menu = document.querySelector(".menu");
const place = document.querySelector(".place strong");

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault();
  menu.querySelector("[aria-current]")?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "page");
  place.textContent = link.textContent;
});
