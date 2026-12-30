const main = document.querySelector("main");
const card = document.querySelector(".card");
const form = document.querySelector("form");
const done = document.querySelector(".done");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let timer;

// 36 sparks around the card. CSS puts them on the edge and makes them fly.
const random = (from, to) => from + Math.random() * (to - from);

for (let i = 0; i < 36; i++) {
  const spark = document.createElement("i");
  spark.className = "spark";
  spark.style.cssText = `
    --at: ${((i + Math.random()) / 36) * 100}%;
    --far: ${random(14, 75)}px;
    --side: ${random(-18, 18)}px;
    --size: ${random(1.5, 4)}px;
    --time: ${random(0.9, 2)}s;
    --wait: ${random(0, 0.7)}s;`;
  card.append(spark);
}

function change(signedIn) {
  main.classList.toggle("in", signedIn);
  form.inert = signedIn;
  done.inert = !signedIn;
  clearTimeout(timer);

  if (signedIn) {
    // The heading gets the focus when it is visible, and a screen reader reads it
    timer = setTimeout(() => done.querySelector("h2").focus({ preventScroll: true }), still.matches ? 0 : 1700);
  } else {
    form.reset();
    form.querySelector("input").focus({ preventScroll: true });
  }
}

// The browser checks the fields first. This runs only when they are correct.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  change(true);
});

done.querySelector("button").addEventListener("click", () => change(false));
