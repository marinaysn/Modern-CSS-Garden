// Lays the tiles and passes the slider's number to the CSS. The shapes are all CSS.
const floor = document.querySelector(".floor");
const curve = document.querySelector("#curve");
const buttons = document.querySelectorAll(".cuts button");
const columns = 13, rows = 9; // the same numbers as in the CSS

for (let row = 0; row < rows; row++) {
  for (let column = 0; column < columns; column++) {
    const tile = document.createElement("i");
    const fromCentre = Math.hypot(column - (columns - 1) / 2, row - (rows - 1) / 2);
    tile.style.setProperty("--far", fromCentre.toFixed(2));
    // Handmade tiles are never quite the same color
    tile.style.setProperty("--glaze", (Math.random() * 0.1 - 0.05).toFixed(3));
    tile.classList.toggle("green", (row + column) % 2 === 1);
    floor.append(tile);
  }
}

function cut(value, ripple) {
  floor.classList.toggle("ripple", ripple);
  floor.style.setProperty("--curve", value);

  // The nearest ready cut names the shape for screen readers
  const names = [...buttons];
  const nearest = names.reduce((a, b) => Math.abs(b.value - value) < Math.abs(a.value - value) ? b : a);
  curve.setAttribute("aria-valuetext", nearest.textContent);
  for (const button of names) button.setAttribute("aria-pressed", Number(button.value) === Number(value));
}

// Dragging moves all tiles at once, a button sends a wave out from the centre
curve.addEventListener("input", () => cut(curve.value, false));
for (const button of buttons) {
  button.addEventListener("click", () => {
    curve.value = button.value;
    cut(button.value, true);
  });
}

cut(curve.value, false);
