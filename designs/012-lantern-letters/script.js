const snow = document.querySelector(".snow");
const word = document.querySelector(".word");
const text = document.querySelector("#text");
const light = document.querySelector("#light");

function write() {
  const letters = [...text.value];
  word.style.setProperty("--count", letters.length);
  word.replaceChildren(
    ...letters.map((letter, i) => {
      const span = document.createElement("span");
      span.textContent = span.dataset.letter = letter;
      span.style.setProperty("--i", i);
      return span;
    })
  );
}

function moveLantern(x, y) {
  snow.classList.add("held"); // stops the opening animation
  snow.style.setProperty("--x", x);
  if (y !== undefined) snow.style.setProperty("--y", y);
}

// Mouse, pen or finger: from pixels to 0-100
function follow(event) {
  const box = snow.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 100;
  const y = ((event.clientY - box.top) / box.width) * 100; // also by the width, like cqi
  moveLantern(x, y);
  light.value = x;
}

snow.addEventListener("pointermove", follow);
snow.addEventListener("pointerdown", follow);
light.addEventListener("input", () => moveLantern(light.value)); // for the keyboard
text.addEventListener("input", write);

write();
