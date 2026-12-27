document.querySelectorAll(".person").forEach((person) => {
  person.addEventListener("click", () => {
    person.setAttribute("aria-pressed", String(person.getAttribute("aria-pressed") !== "true"));
  });
});
