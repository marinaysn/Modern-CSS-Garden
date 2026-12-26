const planter = document.querySelector(".planter");
const input = planter.querySelector("input");
const showButton = planter.querySelector("button");
const status = planter.querySelector(".status");
const items = planter.querySelectorAll("#rules li");

// Same order as the list in the HTML
const rules = [
  { test: (p) => p.length >= 8, next: "use 8 characters" },
  { test: (p) => p.length >= 12, next: "use 12 characters" },
  { test: (p) => /\p{Ll}/u.test(p) && /\p{Lu}/u.test(p), next: "mix small and capital letters" },
  { test: (p) => /\d/.test(p), next: "add a number" },
  { test: (p) => /[^\p{L}\d\s]/u.test(p), next: "add a symbol" },
];

const stages = ["Just a seed.", "A sprout!", "The first leaf!", "Growing well.", "Almost in bloom.", "In full bloom!"];

// Hackers try these first. A real website checks a much longer list on the server.
const common = ["password", "qwerty", "letmein", "welcome", "iloveyou", "admin", "12345", "abc123"];

function isCommon(password) {
  const lower = password.toLowerCase();
  const plain = lower.replaceAll("@", "a").replaceAll("$", "s").replaceAll("0", "o").replaceAll("3", "e");
  return common.some((word) => lower.includes(word) || plain.includes(word));
}

input.addEventListener("input", () => {
  const password = input.value;
  const passed = rules.map((rule) => rule.test(password));
  const level = passed.filter(Boolean).length;
  const wilted = isCommon(password);

  planter.style.setProperty("--level", level); // CSS does the rest
  planter.classList.toggle("wilted", wilted);
  planter.classList.toggle("bloomed", level === 5 && !wilted);
  items.forEach((item, i) => item.classList.toggle("done", passed[i]));

  if (!password) status.textContent = "Just a seed. Start typing.";
  else if (wilted) status.textContent = "Oh no! Too easy to guess: hackers try this first.";
  else if (level === 5) status.textContent = "In full bloom! All five rules are met.";
  else status.textContent = `${stages[level]} Next: ${rules[passed.indexOf(false)].next}.`;
});

showButton.addEventListener("click", () => {
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  showButton.textContent = show ? "Hide" : "Show";
});
