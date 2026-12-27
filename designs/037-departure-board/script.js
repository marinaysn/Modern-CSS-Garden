const drum = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-.!?";
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const input = document.querySelector("input");

// Every cell knows two letters: the one you see now and the next one. CSS turns the flap.
function show(cell, now, next) {
  cell.next = next;
  cell.style.setProperty("--now", JSON.stringify(now));
  cell.style.setProperty("--next", JSON.stringify(next));
}

for (const row of document.querySelectorAll(".flaps")) {
  for (let i = 0; i < row.dataset.cells; i++) {
    const cell = document.createElement("span");
    cell.className = "cell";
    cell.append(document.createElement("i")); // the flap that turns
    cell.way = [];
    show(cell, " ", " ");
    row.append(cell);
  }
}

// All letters between the old and the new one, but not more than ten
function wayTo(from, to) {
  const start = drum.indexOf(from), end = drum.indexOf(to);
  if (end < 0) return ["?", "!", to]; // not on the drum, like É or Ж
  const way = [];
  for (let i = start; i !== end;) {
    i = (i + 1) % drum.length;
    way.push(drum[i]);
  }
  return way.slice(-10);
}

function write(row, text) {
  const letters = [...text.toUpperCase()];
  [...row.children].forEach((cell, i) => {
    const letter = letters[i] ?? " ";
    if (letter === (cell.way.at(-1) ?? cell.next)) return; // already there, or on its way

    if (calm.matches) return show(cell, letter, letter);
    cell.way = wayTo(cell.next, letter);
    if (!cell.classList.contains("turning")) {
      show(cell, cell.next, cell.way.shift());
      cell.classList.add("turning");
    }
  });
}

// CSS is the clock: after every turn of a flap we get this event and load the next letter
document.addEventListener("animationiteration", event => {
  if (event.pseudoElement !== "::before") return; // both halves send it, one is enough
  const cell = event.target.parentElement;
  const now = cell.next;
  show(cell, now, cell.way.shift() ?? now);
  if (cell.next === now) cell.classList.remove("turning");
});

function depart() {
  const place = input.value.trim();
  write(document.querySelector("#place"), place);
  write(document.querySelector("#gate"), place ? String(place.length).padStart(2, "0") : "");
}

function tick() {
  const now = new Date();
  write(document.querySelector("#time"), now.toTimeString().slice(0, 5));
  setTimeout(tick, (60 - now.getSeconds()) * 1000);
}

input.addEventListener("input", depart);
document.querySelector(".ideas").addEventListener("click", event => {
  if (!event.target.matches("button")) return;
  input.value = event.target.textContent;
  depart();
});

depart();
tick();
