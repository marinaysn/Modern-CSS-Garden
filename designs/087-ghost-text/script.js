const letters = [...document.querySelectorAll(".letter")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let wave = [];

document.querySelector(".haunt").addEventListener("click", () => {
  wave.forEach((animation) => animation.cancel());
  if (reducedMotion.matches) return;

  wave = letters.map((letter, index) => {
    const style = getComputedStyle(letter);
    const resting = { filter: "blur(0)", color: style.color, textShadow: style.textShadow };
    return letter.animate([
      resting,
      { filter: "blur(0.16em)", color: "transparent", textShadow: style.getPropertyValue("--ghost-shadow"), offset: 0.35 },
      resting
    ], { duration: 1500, delay: index * 90, easing: "ease-in-out" });
  });
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) wave.forEach((animation) => animation.cancel());
});
