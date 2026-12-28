// marina
const login = document.querySelector(".login");
const signup = document.querySelector(".signup");
const back = document.querySelector(".back");
const fresh = document.querySelector(".new");

// inert: the hidden side can't be clicked, reached with Tab or read aloud.
// The CSS looks at it too: when the login form is inert, the liquid flows right.
function flow(toSignup) {
  login.inert = back.inert = toSignup;
  signup.inert = fresh.inert = !toSignup;

  // The pressed button is gone now, so move focus to the open form
  const open = toSignup ? signup : login;
  open.querySelector("h1").focus({ preventScroll: true });
}

back.querySelector("button").addEventListener("click", () => flow(true));
fresh.querySelector("button").addEventListener("click", () => flow(false));

// Demo: the browser checks the fields, then we only show a message
for (const form of [login, signup]) {
  form.addEventListener("submit", () => {
    form.reset();
    form.querySelector("[role=status]").textContent = "It works! Nothing was sent.";
  });
}
// end marina
