const cards = [...document.querySelectorAll(".mist-card")];

cards.forEach(card => {
  card.addEventListener("click", () => {
    const wasPressed = card.getAttribute("aria-pressed") === "true";
    cards.forEach(other => other.setAttribute("aria-pressed", "false"));
    card.classList.toggle("preview-paused", wasPressed);
    card.setAttribute("aria-pressed", String(!wasPressed));
  });

  card.addEventListener("pointerleave", () => card.classList.remove("preview-paused"));
  card.addEventListener("blur", () => card.classList.remove("preview-paused"));
});
