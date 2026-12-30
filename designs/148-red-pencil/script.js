const page = document.querySelector(".page");
const status = document.querySelector("#marks");
const button = document.querySelector("button");
const canMark = "highlights" in CSS;

// Words that a sentence can almost always lose
const extraWords = /\b(?:just|really|very|basically|actually|literally|totally|simply|quite|in order(?= to))\b/gi;
const longSentence = 22; // words

let before = null; // the text before the cut, for Undo

/* ---------- Find the places ---------- */

const findExtra = (text) => [...text.matchAll(extraWords)].map((match) => [match.index, match.index + match[0].length]);

function findLong(text) {
  return [...text.matchAll(/[^\s.!?][^.!?\n]*[.!?]*/g)]
    .filter((match) => match[0].trim().split(/\s+/).length > longSentence)
    .map((match) => [match.index, match.index + match[0].trimEnd().length]);
}

/* ---------- Mark them ---------- */

// The page can hold more than one piece of text. This finds the right piece for a place.
function toRanges(places) {
  const pieces = [];
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  for (let start = 0; walker.nextNode(); start += walker.currentNode.length) {
    pieces.push({ node: walker.currentNode, start });
  }
  const find = (place) => {
    const piece = pieces.findLast(({ start }) => start <= place);
    return [piece.node, place - piece.start];
  };
  return places.map(([from, to]) => {
    const range = new Range();
    range.setStart(...find(from));
    range.setEnd(...find(to));
    return range;
  });
}

const count = (number, one, many) => `${number} ${number === 1 ? one : many}`;

function read() {
  const text = page.textContent;
  const extra = findExtra(text);
  const long = findLong(text);

  if (canMark) {
    CSS.highlights.set("long", new Highlight(...toRanges(long)));
    CSS.highlights.set("extra", new Highlight(...toRanges(extra)));
  }

  const notes = [];
  if (extra.length) notes.push(count(extra.length, "extra word", "extra words"));
  if (long.length) notes.push(count(long.length, "long sentence", "long sentences"));
  status.textContent = !text.trim() ? "Write something. The pencil reads along." : notes.join(", ") || "Nothing to cut. Clear and short.";

  button.textContent = before === null ? "Cut them" : "Undo";
  button.disabled = before === null && !extra.length;
}

/* ---------- Cut them ---------- */

function cut(text) {
  return text
    .replace(extraWords, "\u0000") // a sign that nobody types
    .replace(/(^|[.!?]\s+|\n)\u0000, */g, "$1") // "Really, it was" also loses its comma
    .replace(/ *\u0000(?: *\u0000)* */g, " ")
    .replace(/ +([.,!?;:])/g, "$1")
    .replace(/(^|\n) +/g, "$1")
    .replace(/(^|[.!?]\s+|\n)([a-z])/g, (all, start, letter) => start + letter.toUpperCase());
}

button.addEventListener("click", () => {
  const text = page.textContent;
  page.textContent = before ?? cut(text);
  before = before === null ? text : null;
  read();
});

page.addEventListener("input", () => {
  if (!page.textContent) page.replaceChildren(); // the browser can leave an empty line behind
  before = null;
  read();
});

read();
