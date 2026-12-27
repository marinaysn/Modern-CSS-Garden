const main = document.querySelector("main");
const ring = document.querySelector(".ring");
const percent = document.querySelector(".percent");
const status = document.querySelector(".status");
const pause = document.querySelector("input");
let value = 0;
let timer;

function show() {
  main.style.setProperty("--p", value);
  ring.setAttribute("aria-valuenow", value);
  percent.replaceChildren(document.createTextNode(value), Object.assign(document.createElement("span"), { textContent: "%" }));
}

function start() {
  clearInterval(timer);
  value = 0;
  pause.checked = false;
  pause.disabled = false;
  status.textContent = "Preparing transfer";
  show();
  // Simulated progress for the standalone gallery preview.
  timer = setInterval(() => {
    if (pause.checked) return;
    value += 1;
    show();
    if (value === 10) status.textContent = "Transferring files";
    if (value === 85) status.textContent = "Finishing up";
    if (value < 100) return;
    clearInterval(timer);
    status.textContent = "Transfer complete";
    pause.disabled = true;
  }, 120);
}

pause.addEventListener("change", () => {
  status.textContent = pause.checked ? "Transfer paused" : value < 10 ? "Preparing transfer" : value < 85 ? "Transferring files" : "Finishing up";
});
document.querySelector("button").addEventListener("click", start);
start();
