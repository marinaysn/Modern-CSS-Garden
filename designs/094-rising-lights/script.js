// marina
const lights = document.querySelector(".lights");
const count = 60;
const random = (from, to) => from + Math.random() * (to - from);

// The script only rolls the dice. All the movement is in the CSS.
for (let n = 0; n < count; n++) {
  const light = document.createElement("i");
  const size = random(2, 7);

  light.style.setProperty("--x", (n + Math.random()) / count); // 0 is left, 1 is right
  light.style.setProperty("--size", `${size}px`);
  light.style.setProperty("--time", `${random(12, 16) - size}s`); // big is near, and near is faster
  light.style.setProperty("--start", Math.random()); // so the screen is full from the first second
  lights.append(light);
}
// end marina
