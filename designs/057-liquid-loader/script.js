const main = document.querySelector("main");
const loader = document.querySelector(".loader");
const percent = document.querySelector(".percent");
const caption = document.querySelector(".caption");
const pause = document.querySelector("#pause");
const restart = document.querySelector(".restart");
let value = 0;
let timer;

function show() {
  percent.textContent = `${value}%`;
  loader.setAttribute("aria-valuenow", value);
}

function start() {
  clearInterval(timer);
  value = 0;
  pause.checked = false;
  pause.disabled = false;
  main.removeAttribute("data-complete");
  caption.textContent = "Loading";
  show();

  // Simulated progress for the gallery. A real loader uses the task's progress.
  timer = setInterval(() => {
    if (pause.checked) return;
    value += 1;
    show();
    if (value < 100) return;

    clearInterval(timer);
    main.setAttribute("data-complete", "");
    caption.textContent = "Complete";
    pause.disabled = true;
  }, 100);
}

pause.addEventListener("change", () => {
  caption.textContent = pause.checked ? "Paused" : "Loading";
});

restart.addEventListener("click", start);
start();
