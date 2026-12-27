const menu = document.querySelector(".foldout");
const toggle = menu.querySelector(".toggle");
const links = menu.querySelector("ul");
const place = document.querySelector(".place strong");

function setOpen(open) {
  menu.toggleAttribute("data-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  links.inert = !open;
}

menu.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") setOpen(true);
});

menu.addEventListener("pointerleave", () => {
  if (!links.contains(document.activeElement) || !document.activeElement.matches(":focus-visible")) setOpen(false);
});

toggle.addEventListener("click", (event) => {
  // Mouse hover already opens it; keyboard and touch toggle it explicitly.
  if (event.pointerType === "mouse") return setOpen(true);
  setOpen(!menu.hasAttribute("data-open"));
});

menu.addEventListener("focusout", (event) => {
  if (!menu.contains(event.relatedTarget)) setOpen(false);
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setOpen(false);
});

menu.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setOpen(false);
    toggle.focus();
  }
});

links.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault();
  links.querySelector("[aria-current]")?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "page");
  place.textContent = link.textContent;
  toggle.focus();
  setOpen(false);
});
