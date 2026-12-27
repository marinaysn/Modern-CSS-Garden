const form = document.querySelector("form");
const input = document.querySelector("#name");
const field = document.querySelector(".field");
const caterpillar = document.querySelector(".caterpillar");
const head = document.querySelector(".head");
const message = document.querySelector("output");
const invitation = message.textContent;

// One segment per letter. Old segments stay, so only the new one grows.
function eat() {
  const letters = [...input.value];
  const segments = [...caterpillar.querySelectorAll("span")];

  letters.forEach((letter, i) => {
    let segment = segments[i];
    if (!segment) {
      segment = document.createElement("span");
      segment.style.setProperty("--i", i);
      head.before(segment);
    }
    segment.textContent = letter;
  });
  segments.slice(letters.length).forEach(segment => segment.remove());

  field.style.setProperty("--letters", letters.length);
}

// Typing again brings the caterpillar back
input.addEventListener("input", () => {
  if (form.classList.contains("flying")) {
    form.classList.remove("flying");
    message.textContent = invitation;
  }
  eat();
});

// The browser checks the field first, so this only runs when there is a name
form.addEventListener("submit", event => {
  event.preventDefault(); // nothing is sent anywhere
  form.classList.add("flying");
  message.textContent = `Hello, ${input.value.trim()}! Thank you for the meal.`;
});

eat();
