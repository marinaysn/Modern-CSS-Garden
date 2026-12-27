const form = document.querySelector("form");
const password = form.querySelector("#password");
const show = form.querySelector(".show");

function reveal(on) {
  password.type = on ? "text" : "password";
  show.setAttribute("aria-pressed", on);
}

show.addEventListener("click", () => reveal(password.type === "password"));

// Demo: the browser checks the fields, then we only show a message
form.addEventListener("submit", () => {
  form.reset();
  reveal(false);
  form.querySelector("[role=status]").textContent = "It works! Nothing was sent.";
});
