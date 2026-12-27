const main = document.querySelector("main");
const progress = document.querySelector("progress");
const button = document.querySelector("button");
const note = document.querySelector(".note");
let timer = 0;

// In a real app this number comes from an upload or a download
function show(value) {
  progress.value = value;
  main.style.setProperty("--p", value);
}

function rest(label) {
  clearInterval(timer);
  timer = 0;
  main.removeAttribute("data-knitting");
  button.textContent = label;
}

function knit() {
  show(Math.min(100, progress.value + 1 + Math.random() * 5));
  if (progress.value < 100) return;

  rest("Unravel it");
  main.setAttribute("data-done", "");
  note.textContent = "Finished. Stay warm!";
}

button.addEventListener("click", () => {
  if (timer) return rest("Knit");

  if (progress.value === 100) {
    main.removeAttribute("data-done");
    main.setAttribute("data-unravel", "");
    note.textContent = "";
    show(0);
    button.textContent = "Knit";
    return;
  }

  main.removeAttribute("data-unravel");
  main.setAttribute("data-knitting", "");
  button.textContent = "Take a break";
  timer = setInterval(knit, 600);
});
