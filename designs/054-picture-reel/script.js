const names = ["Golden peak", "Sunset for two", "Above the clouds", "Purple flower", "Misty forest", "Heart rock"];

const toy = document.querySelector(".toy");
const lever = document.querySelector(".lever");
const caption = document.querySelector(".caption");

let turn = 0;

lever.addEventListener("click", () => {
  turn += 1; // only grows, so the reel never spins back
  toy.style.setProperty("--turn", turn);

  const picture = turn % names.length;
  caption.innerHTML = `<b>${picture + 1}</b> <span>${names[picture]}</span>`;

  // Down, then let go. A script, so a quick click and Enter show it too.
  lever.classList.add("pulled");
  setTimeout(() => lever.classList.remove("pulled"), 140);
});

// The mouse position over the toy, from -1 to 1
toy.addEventListener("pointermove", (event) => {
  const box = toy.getBoundingClientRect();
  toy.style.setProperty("--x", ((event.clientX - box.left) / box.width) * 2 - 1);
  toy.style.setProperty("--y", ((event.clientY - box.top) / box.height) * 2 - 1);
});

toy.addEventListener("pointerleave", () => {
  toy.style.setProperty("--x", 0);
  toy.style.setProperty("--y", 0);
});
