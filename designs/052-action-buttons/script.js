const save = document.querySelector(".save");
const copy = document.querySelector(".copy");
const remove = document.querySelector(".delete");
const note = document.querySelector(".note");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One place changes the state. CSS does the rest.
function show(button, state, message) {
  button.dataset.state = state;
  note.textContent = message; // role="status": screen readers hear it too
}

// Back to the start, so you can try it again
async function reset(button) {
  const message = note.textContent;
  await wait(2000);
  // Keep the note if another button has written a new one
  show(button, "idle", note.textContent === message ? "" : note.textContent);
}

// ---------- Save ----------
save.addEventListener("click", async () => {
  if (save.dataset.state !== "idle") return; // no double save
  show(save, "busy", "Saving your changes");
  await wait(1600); // here a real page would call the server
  show(save, "done", "All changes saved");
  reset(save);
});

// ---------- Copy ----------
copy.addEventListener("click", async () => {
  if (copy.dataset.state === "done") return;
  try {
    await navigator.clipboard.writeText("https://marinaysn.github.io/Modern-CSS-Garden/");
    show(copy, "done", "Link copied");
    reset(copy);
  } catch {
    show(copy, "error", "The browser blocked the copy");
  }
});

// ---------- Hold to delete ----------
const isPress = (event) => event.key === "Enter" || event.key === " ";

function hold() {
  if (remove.dataset.state === "idle") remove.toggleAttribute("data-holding", true);
}

function letGo() {
  if (!remove.hasAttribute("data-holding")) return;
  remove.removeAttribute("data-holding");
  if (remove.dataset.state === "idle") note.textContent = "Keep holding to delete";
}

function finish() {
  remove.removeAttribute("data-holding");
  show(remove, "done", "Launch plan deleted");
  reset(remove);
}

remove.addEventListener("pointerdown", (event) => {
  if (event.button === 0) hold();
});
for (const type of ["pointerup", "pointerleave", "pointercancel", "blur"]) {
  remove.addEventListener(type, letGo);
}

remove.addEventListener("keydown", (event) => {
  if (!isPress(event)) return;
  event.preventDefault(); // the hold decides, not a quick press
  hold();
});
remove.addEventListener("keyup", (event) => {
  if (!isPress(event)) return;
  event.preventDefault();
  letGo();
});
remove.addEventListener("contextmenu", (event) => event.preventDefault());

// The CSS fill is the timer: when it is full, the hold is complete
remove.querySelector(".fill").addEventListener("transitionend", () => {
  if (remove.hasAttribute("data-holding")) finish();
});

// Screen readers and voice control send a click and cannot hold: ask twice instead
let asked = false;
remove.addEventListener("click", (event) => {
  if (event.detail !== 0 || remove.dataset.state !== "idle") return;
  if (asked) finish();
  else note.textContent = "Activate again to delete";
  asked = !asked;
});
remove.addEventListener("blur", () => { asked = false; });
