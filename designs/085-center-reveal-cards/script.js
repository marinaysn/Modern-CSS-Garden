const status = document.querySelector(".status");
const previews = {
  Robin: { profile: "Builds thoughtful interfaces, one detail at a time.", work: "Recent work: a design system for an independent studio.", chat: "Hi! What would you like to build together?" },
  Alex: { profile: "Turns complex information into clear, useful stories.", work: "Recent work: a dashboard that makes the important things visible.", chat: "Hello! Let's find the story in your next project." },
  Sam: { profile: "Connects creative ideas with practical technology.", work: "Recent work: an interactive prototype for a small creative team.", chat: "Hey! Tell me about the idea you cannot stop thinking about." }
};

document.querySelectorAll(".person").forEach((person) => {
  const name = person.dataset.name;
  const photo = person.querySelector(".photo");
  const reveal = person.querySelector(".reveal");
  reveal.addEventListener("click", () => {
    const open = !photo.hasAttribute("data-open");
    photo.toggleAttribute("data-open", open);
    reveal.setAttribute("aria-pressed", String(open));
  });
  person.querySelectorAll(".actions button").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "save") {
        const saved = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", String(saved));
        status.textContent = `${name} ${saved ? "added to" : "removed from"} saved profiles.`;
      } else {
        status.textContent = `${name} — ${previews[name][action]}`;
      }
    });
  });
});
