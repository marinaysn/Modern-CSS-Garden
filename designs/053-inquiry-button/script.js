const inquiry = document.querySelector(".inquiry");
const label = inquiry.querySelector(".label");
const status = document.querySelector(".status");
const replay = document.querySelector(".replay");

inquiry.addEventListener("click", () => {
  if (inquiry.dataset.state !== "idle") return;

  inquiry.dataset.state = "sending";
  inquiry.setAttribute("aria-busy", "true");
  inquiry.setAttribute("aria-disabled", "true");
  label.textContent = "Sending";
  status.textContent = "Previewing the sending state…";

  // A short simulated request for this standalone button study.
  setTimeout(() => {
    inquiry.dataset.state = "sent";
    inquiry.removeAttribute("aria-busy");
    label.textContent = "Sent. Thank you.";
    status.textContent = "Preview complete.";
    replay.disabled = false;
  }, 1100);
});

replay.addEventListener("click", () => {
  inquiry.dataset.state = "idle";
  inquiry.removeAttribute("aria-disabled");
  label.textContent = "Send inquiry";
  status.textContent = "A button interaction study.";
  inquiry.focus();
  replay.disabled = true;
});
