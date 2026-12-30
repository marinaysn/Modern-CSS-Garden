const letter = document.querySelector("#letter");
const carriage = document.querySelector(".carriage");
const paper = document.querySelector(".paper");
const hammer = document.querySelector(".hammer");
const LETTERS = 24; // on one line, the same number as in the CSS
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// The end of the line: the last word moves down, like a typist would do it by hand
function wrap() {
  let text = letter.value, cursor = letter.selectionEnd, start = 0;
  while (start <= text.length) {
    let end = text.indexOf("\n", start);
    if (end < 0) end = text.length;
    if (end - start > LETTERS) {
      const space = text.lastIndexOf(" ", start + LETTERS);
      if (space > start) {
        text = text.slice(0, space) + "\n" + text.slice(space + 1);
        end = space;
      } else {
        end = start + LETTERS; // one very long word
        text = text.slice(0, end) + "\n" + text.slice(end);
        if (cursor > end) cursor++;
      }
    }
    start = end + 1;
  }
  if (text !== letter.value) {
    letter.value = text;
    letter.setSelectionRange(cursor, cursor);
  }
}

// Count the lines and letters before the cursor. The CSS does the rest.
let column = 0;
function follow() {
  const lines = letter.value.slice(0, letter.selectionEnd).split("\n");
  const next = lines.at(-1).length;
  if (next !== column) carriage.classList.toggle("back", Math.abs(next - column) > 2);
  column = next;
  carriage.style.setProperty("--column", column);
  paper.style.setProperty("--row", lines.length - 1);
  paper.style.setProperty("--rows", letter.value.split("\n").length);
}

function press(key) {
  const button = document.querySelector(`[data-key="${CSS.escape(key.length === 1 ? key.toLowerCase() : key)}"]`);
  button?.classList.add("down");
  setTimeout(() => button?.classList.remove("down"), 90);
}

function strike() {
  if (calm.matches) return;
  hammer.animate(
    { scale: ["1 0", "1 1", "1 0"], rotate: [`${Math.random() * 60 - 30}deg`, "0deg", "0deg"] },
    { duration: 130, easing: "ease-out" }
  );
}

letter.addEventListener("input", event => {
  wrap();
  follow();
  if (event.inputType?.startsWith("insert") && event.data?.trim()) strike();
});
letter.addEventListener("keydown", event => press(event.key));
document.addEventListener("selectionchange", follow);
letter.addEventListener("selectionchange", follow);

// The keys on the machine type too, and the cursor stays in the letter
document.querySelector(".keys").addEventListener("pointerdown", event => event.preventDefault());
document.querySelector(".keys").addEventListener("click", event => {
  const key = event.target.closest("button")?.dataset.key;
  if (!key || (letter.value.length >= letter.maxLength && letter.selectionStart === letter.selectionEnd)) return;
  letter.setRangeText(key === "Enter" ? "\n" : key, letter.selectionStart, letter.selectionEnd, "end");
  wrap();
  follow();
  press(key);
  if (key.trim() && key !== "Enter") strike();
});

letter.setSelectionRange(letter.value.length, letter.value.length);
follow();
