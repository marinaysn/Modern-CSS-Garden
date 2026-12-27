const flip = document.querySelector(".flip");

flip.addEventListener("click", () => {
  const pressed = flip.getAttribute("aria-pressed") === "true";
  flip.classList.toggle("hover-paused", flip.matches(":hover"));
  flip.setAttribute("aria-pressed", String(!pressed));
});

flip.addEventListener("pointerleave", () => {
  flip.classList.remove("hover-paused");
});
