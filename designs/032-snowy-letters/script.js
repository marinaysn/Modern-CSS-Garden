const title = document.querySelector("h1");
const form = document.querySelector("form");
const input = document.querySelector("input");

// One <span> per letter. Letters that stay keep their snow.
function write(word) {
  const letters = [...word.trim() || "Winter"];
  title.setAttribute("aria-label", letters.join(""));
  title.setAttribute("role", "img"); // read as one word, not letter by letter

  letters.forEach((letter, i) => {
    const span = title.children[i] ?? title.appendChild(document.createElement("span"));
    if (span.dataset.letter === letter) return;
    span.dataset.letter = letter; // for the falling snow in CSS
    span.textContent = letter;
  });
  while (title.children.length > letters.length) title.lastChild.remove();

  // How wide is the word, counted in em? CSS makes the letters fit.
  const width = [...title.children].reduce((sum, span) => sum + span.offsetWidth, 0);
  const wide = width / parseFloat(getComputedStyle(title).fontSize);
  title.style.setProperty("--wide", Math.max(wide, 2.5).toFixed(2));
}

title.textContent = "";
write(input.value);
input.addEventListener("input", () => write(input.value));

// The button does to all letters what the mouse does to one
form.addEventListener("submit", event => {
  event.preventDefault();
  [...title.children].forEach((span, i) => {
    setTimeout(() => span.classList.add("shake"), i * 60);
    setTimeout(() => span.classList.remove("shake"), i * 60 + 900);
  });
});
