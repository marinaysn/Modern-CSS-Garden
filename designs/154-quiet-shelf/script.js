const input = document.querySelector("input");
const status = document.querySelector("[role=status]");
const none = document.querySelector(".none");
const books = [...document.querySelectorAll("li")];

// "Brontë" and "bronte" are the same here
const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

for (const book of books) {
  book.title = `${book.textContent} by ${book.dataset.by}`;
  book.words = plain(`${book.title} ${book.dataset.about}`);
}

function show() {
  const wanted = plain(input.value).split(/\s+/).filter(Boolean);
  for (const book of books) book.hidden = !wanted.every((word) => book.words.includes(word));

  const found = books.filter((book) => !book.hidden);
  none.hidden = found.length > 0;
  status.textContent = found.length === 1 ? found[0].title : `${found.length} of ${books.length} books`;
}

input.addEventListener("input", () => {
  // The browser compares the page before and after show(). Old browsers just show the result.
  if (document.startViewTransition) document.startViewTransition(show);
  else show();
});

show();
