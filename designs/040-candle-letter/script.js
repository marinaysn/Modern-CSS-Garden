const main = document.querySelector("main");
const text = document.querySelector("textarea");
const count = document.querySelector("#count");
const spoken = document.querySelector("[role=status]");
const flame = document.querySelector(".flame");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// One number does it all: 1 is a new candle, 0 is the end. CSS makes the rest.
function burn() {
  const left = text.maxLength - text.value.length;
  main.style.setProperty("--left", left / text.maxLength);
  main.classList.toggle("out", left === 0);
  count.textContent = left === 0 ? "The candle is out" : `${left} character${left === 1 ? "" : "s"} left`;

  // A screen reader hears it only twice, not after every character
  const message = left === 0 ? "The candle is out. Delete some text to light it again."
    : left <= 20 ? "20 characters or fewer left." : "";
  if (spoken.textContent !== message) spoken.textContent = message;
}

text.addEventListener("input", () => {
  burn();
  if (calm.matches) return;
  // Your hand moves the air, so the flame leans a little
  const lean = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 10);
  flame.animate({ rotate: ["0deg", `${lean}deg`, "0deg"] }, { duration: 350, easing: "ease-out" });
});

document.querySelector("button").addEventListener("click", () => {
  text.value = "";
  burn();
  text.focus();
});

burn();
