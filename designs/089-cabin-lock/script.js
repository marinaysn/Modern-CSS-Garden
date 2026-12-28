const input = document.querySelector("input");
const show = document.querySelector("button");
const status = document.querySelector("[role=status]");
const items = document.querySelectorAll("#rules li");

// One test for each line of the list, in the same order
const tests = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9\s]/, /.{12,}/];
const words = ["The door is open.", "Very weak", "Weak", "Getting there", "Almost locked", "Locked. Sleep well!"];

// The script only marks the rules. CSS counts them and does the rest.
function check() {
  const done = tests.map((test) => test.test(input.value));
  items.forEach((item, i) => item.classList.toggle("ok", done[i]));
  status.textContent = words[done.filter(Boolean).length];
}

input.addEventListener("input", check);

show.addEventListener("click", () => {
  const on = input.type === "password";
  input.type = on ? "text" : "password";
  show.setAttribute("aria-pressed", on);
});

check(); // the browser can remember the text after a reload
