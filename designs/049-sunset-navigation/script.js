const header = document.querySelector(".header");
const threshold = document.querySelector(".threshold");

// The marker leaves the top of the viewport after the first 80px of scrolling.
// IntersectionObserver handles scrolling without a listener running on every pixel.
const observer = new IntersectionObserver(([entry]) => {
  header.toggleAttribute("data-scrolled", entry.boundingClientRect.bottom <= 0);
});

observer.observe(threshold);
