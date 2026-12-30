const form = document.querySelector(".verification");
const input = document.querySelector("#code");
const cells = [...document.querySelectorAll(".cells span")];
const status = document.querySelector("#status");
const verify = document.querySelector(".verify");
const reset = document.querySelector(".reset");

function renderSelection() {
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;

  cells.forEach((cell, index) => {
    cell.classList.toggle("active", start === end && index === Math.min(start, cells.length - 1));
    cell.classList.toggle("selected", index >= start && index < end);
  });
}

function renderInput() {
  const original = input.value;
  const cursor = input.selectionStart ?? original.length;
  const digits = original.replace(/[^0-9]/g, "").slice(0, cells.length);

  if (original !== digits) {
    const position = Math.min(original.slice(0, cursor).replace(/[^0-9]/g, "").length, digits.length);
    input.value = digits;
    input.setSelectionRange(position, position);
  }

  cells.forEach((cell, index) => {
    cell.textContent = digits[index] ?? "";
  });

  form.dataset.state = "idle";
  form.removeAttribute("data-feedback");
  verify.textContent = "Verify code";
  form.style.setProperty("--progress", (digits.length / cells.length * 100) + "%");
  input.removeAttribute("aria-invalid");
  verify.disabled = digits.length !== cells.length;
  status.textContent = digits.length === cells.length ? "Ready to verify." : "Enter or paste six digits.";
  renderSelection();
}

input.addEventListener("input", renderInput);
input.addEventListener("focus", renderSelection);
input.addEventListener("select", renderSelection);
input.addEventListener("keyup", renderSelection);
input.addEventListener("click", event => {
  if (event.detail === 1) {
    const index = cells.findIndex(cell => {
      const bounds = cell.getBoundingClientRect();
      return event.clientX < bounds.left + bounds.width / 2;
    });
    const position = Math.min(index < 0 ? cells.length : index, input.value.length);
    input.setSelectionRange(position, position);
  }
  renderSelection();
});

function playFeedback(state) {
  form.removeAttribute("data-feedback");
  // Flush the removed animation so the same result can animate again.
  void form.offsetWidth;
  form.dataset.feedback = state;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (input.value === "781234") {
    form.dataset.state = "success";
    status.textContent = "Demo code verified.";
    verify.disabled = true;
    verify.textContent = "Verified";
    playFeedback("success");
  } else {
    form.dataset.state = "error";
    input.setAttribute("aria-invalid", "true");
    status.textContent = "That code does not match. Try 781234.";
    input.focus();
    input.select();
    renderSelection();
    playFeedback("error");
  }
});

reset.addEventListener("click", () => {
  input.value = "";
  renderInput();
  input.focus();
});

form.classList.add("enhanced");
renderInput();
