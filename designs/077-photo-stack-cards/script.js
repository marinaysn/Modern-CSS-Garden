document.querySelectorAll(".stack").forEach((stack) => {
  stack.addEventListener("click", () => {
    stack.setAttribute("aria-pressed", String(stack.getAttribute("aria-pressed") !== "true"));
  });
});
