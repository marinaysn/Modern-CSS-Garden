//marina
const social = document.querySelector(".social");
const follow = document.querySelector(".follow");
const networks = document.querySelector("nav");
let pinned = false;
let hovered = false;

function update() {
  const focusedLink = networks.contains(document.activeElement);
  const open = pinned || hovered || focusedLink || document.activeElement === follow;
  social.classList.toggle("is-open", open);
  follow.setAttribute("aria-expanded", String(open));
  networks.inert = !open;
}

social.addEventListener("pointerenter", (event) => {
  if (event.pointerType !== "mouse") return;
  hovered = true;
  update();
});
social.addEventListener("pointerleave", () => {
  hovered = false;
  update();
});
social.addEventListener("focusin", update);
social.addEventListener("focusout", () => requestAnimationFrame(update));
follow.addEventListener("click", () => {
  pinned = !pinned;
  // A focused toggle must still be able to close on a second tap.
  const open = pinned;
  social.classList.toggle("is-open", open);
  follow.setAttribute("aria-expanded", String(open));
  networks.inert = !open;
});
social.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  pinned = false;
  hovered = false;
  follow.focus();
  social.classList.remove("is-open");
  follow.setAttribute("aria-expanded", "false");
  networks.inert = true;
});
//end marina
