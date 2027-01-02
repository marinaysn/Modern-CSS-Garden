// The lamp follows the pointer, CSS moves all the shadows
const main = document.querySelector("main");

addEventListener("pointermove", event => {
  const x = event.clientX / innerWidth * 2 - 1, y = event.clientY / innerHeight * 2 - 1;
  // Never straight above the clay, or there would be no shadow
  const far = Math.max(Math.hypot(x, y), .01), length = Math.min(Math.max(far, .7), 1);
  main.style.setProperty("--x", (x / far * length).toFixed(3));
  main.style.setProperty("--y", (y / far * length).toFixed(3));
});
