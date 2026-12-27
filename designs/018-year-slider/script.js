const scene = document.querySelector(".scene");
const slider = document.querySelector("#day");
const month = document.querySelector(".month");

// The slider only sets one number. CSS does the rest.
function showDay() {
  const date = new Date(2026, 0, 1 + Number(slider.value));

  scene.style.setProperty("--t", slider.value / slider.max);
  month.textContent = date.toLocaleDateString("en", { month: "long" });
  slider.setAttribute("aria-valuetext", date.toLocaleDateString("en", { month: "long", day: "numeric" }));
}

// Adds one shape to the picture
function add(parent, tag, attributes, style = {}) {
  const shape = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, value);
  for (const [name, value] of Object.entries(style)) shape.style.setProperty(name, value);
  scene.querySelector(parent).append(shape);
  return shape;
}

// Looks random, but gives the same tree every time
const mix = (i, step) => (i * step) % 1;

// Places shape number i like a seed in a sunflower, so the crown fills evenly
function addToCrown(i, count, tag, className, attributes, style) {
  const angle = i * 2.4;
  const far = Math.sqrt((i + 0.5) / count);
  const x = 158 + Math.cos(angle) * far * 60;
  const y = 78 + Math.sin(angle) * far * 42;
  add(".crown", "g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` })
    .append(add(".crown", tag, { class: className, ...attributes }, {
      "--late": (mix(i * i, 0.713) * 0.08).toFixed(3),
      "--drift": `${Math.round(mix(i * i, 0.271) * 70 - 35)}px`,
      "--drop": `${Math.round(168 + mix(i, 0.713) * 20 - y)}px`,
      ...style,
    }));
}

const warm = ["#e8622c", "#f2a32b", "#c93f2f", "#f6c445"];

for (let i = 0; i < 90; i++) {
  addToCrown(i, 90, "path", "leaf", { d: "M-8 0 Q0 -9 9 0 Q0 9 -8 0" },
    { "--turn": `${Math.round(mix(i, 0.831) * 360)}deg`, "--warm": warm[i % 4] });
}

for (let i = 0; i < 34; i++) {
  addToCrown(i, 34, "circle", "blossom", { r: 3.4 });
}

for (let i = 2; i < 9; i++) addToCrown(i, 10, "circle", "apple", { r: 4.6 });

const tulips = ["#e8486a", "#f6b52f", "#a765c9", "#ff7f50"];
[92, 104, 118, 204, 218, 232, 292].forEach((x, i) => {
  const place = add(".tulips", "g", { transform: `translate(${x} ${176 + (i % 3) * 5})` });
  const tulip = add(".tulips", "g", { class: "tulip" }, { "--color": tulips[i % 4], "--late": i * 0.006 });
  tulip.append(
    add(".tulips", "path", { d: "M0 0 V-12 M0 -2 Q-6 -4 -6 -9 M0 -2 Q6 -4 6 -9" }),
    add(".tulips", "path", { d: "M-4.5 -19 L-2 -16 L0 -20 L2 -16 L4.5 -19 Q6 -10 0 -10 Q-6 -10 -4.5 -19" }));
  place.append(tulip);
});

for (let i = 0; i < 36; i++) {
  const speed = 5 + mix(i, 0.471) * 5;
  add(".snowfall", "circle", { cx: Math.round(mix(i, 0.618) * 320), r: (1 + mix(i, 0.377) * 1.5).toFixed(1) }, {
    "--y": `${Math.round(mix(i, 0.713) * 190)}px`,
    "--speed": `${speed.toFixed(1)}s`,
    "--start": `${(-speed * mix(i, 0.831)).toFixed(1)}s`,
  });
}

slider.addEventListener("input", showDay);
showDay();
