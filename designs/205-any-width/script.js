const frame = document.querySelector(".frame");
const buttons = document.querySelectorAll(".sizes button");

for (const button of buttons) {
  button.addEventListener("click", () => {
    const change = () => {
      frame.dataset.width = button.dataset.width;
      for (const other of buttons) other.ariaPressed = other === button;
    };
    // Older browsers change the width without the movement
    if (document.startViewTransition) document.startViewTransition(change);
    else change();
  });
}
