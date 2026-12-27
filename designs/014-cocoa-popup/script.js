const popup = document.querySelector("dialog");

// showModal, not show: it adds the backdrop and keeps the keyboard inside
document.querySelector(".open").addEventListener("click", () => popup.showModal());

// A click outside the box closes it too (the backdrop counts as the dialog)
popup.addEventListener("click", (event) => {
  const box = popup.getBoundingClientRect();
  const inside =
    event.clientX >= box.left && event.clientX <= box.right &&
    event.clientY >= box.top && event.clientY <= box.bottom;
  if (event.target === popup && !inside) popup.close();
});
