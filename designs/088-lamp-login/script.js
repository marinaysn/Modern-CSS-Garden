const cord = document.querySelector(".cord");
const form = document.querySelector("form");
const password = document.querySelector("#password");
const status = document.querySelector("[role=status]");

// The light shows the password, the dark hides it
function look() {
  password.type = cord.checked ? "text" : "password";
}

cord.addEventListener("change", () => {
  look();
  status.textContent = cord.checked ? "Now you can see the password." : "Too dark? Pull the cord.";
});

// Demo: the browser checks the fields, then we only turn the lamp off
form.addEventListener("submit", () => {
  form.reset();
  cord.checked = false;
  look();
  status.textContent = "It works! Lights off. Nothing was sent.";
});

look(); // the browser can remember the cord after a reload
