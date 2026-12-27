const menu = document.querySelector(".menu");
const dropdown = document.querySelector(".dropdown");
const trigger = dropdown.querySelector("button");
const links = dropdown.querySelector("ul");
const place = document.querySelector(".place strong");

function setOpen(open) {
  dropdown.toggleAttribute("data-open", open);
  trigger.setAttribute("aria-expanded", String(open));
  links.inert = !open;
}

trigger.addEventListener("click", () => {
  setOpen(trigger.getAttribute("aria-expanded") !== "true");
});

dropdown.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") setOpen(true);
});

dropdown.addEventListener("pointerleave", () => {
  if (!links.contains(document.activeElement)) setOpen(false);
});

dropdown.addEventListener("focusout", (event) => {
  if (!dropdown.contains(event.relatedTarget)) setOpen(false);
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dropdown.hasAttribute("data-open")) {
    setOpen(false);
    trigger.focus();
  }
});

menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  event.preventDefault();
  menu.querySelector("[aria-current]")?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "page");
  place.textContent = link.textContent;
  if (links.contains(link)) trigger.focus();
  setOpen(false);
});
