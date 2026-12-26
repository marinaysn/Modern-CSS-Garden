const book = document.querySelector(".book");
const login = book.querySelector(".login");
const signup = book.querySelector(".signup");
const night = book.querySelector(".night");
const morning = book.querySelector(".morning");

function turn(toSignup) {
  book.classList.toggle("turned", toSignup); // CSS does the 3D turn

  // inert: covered things can't be clicked, reached with Tab or read aloud
  login.inert = night.inert = toSignup;
  signup.inert = morning.inert = !toSignup;

  // The pressed button is covered now, so move focus to the open form
  const open = toSignup ? signup : login;
  open.querySelector("h2").focus({ preventScroll: true });
}

night.querySelector("button").addEventListener("click", () => turn(true));
morning.querySelector("button").addEventListener("click", () => turn(false));

// Demo: the browser checks the fields, then we only show a message
for (const form of [login, signup]) {
  form.addEventListener("submit", () => {
    form.reset();
    form.querySelector("[role=status]").textContent = "It works! Nothing was sent.";
  });
}
