// marina
const photos = [...document.querySelectorAll("button")];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let flight = null;
const opened = () => photos.find((photo) => photo.ariaPressed === "true");

// Take this photo off the string. show() without a photo hangs everything back.
function show(next) {
  const change = () => {
    for (const photo of photos) photo.ariaPressed = String(photo === next);
  };

  // The whole trick: the browser takes a picture before and after the change,
  // and moves every named element from its old place to its new one
  if (document.startViewTransition && !calm.matches) {
    const mine = flight = document.startViewTransition(change);
    mine.ready.catch(() => {}); // a fast second key skips the first flight: that is fine
    mine.finished.then(() => {
      if (flight === mine) flight = null;
    });
  } else {
    change();
  }
}

// Click a photo to take it, click it again (or the wall) to hang it back.
// During a flight every mouse click lands on the wall, so then the wall does nothing.
document.addEventListener("click", (event) => {
  const photo = event.target.closest("button");
  if (photo && photo !== opened()) show(photo);
  else if (opened() && !flight) show();
});

document.addEventListener("keydown", (event) => {
  const now = photos.indexOf(opened());
  if (now < 0) return;
  if (event.key === "Escape") show();

  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (step) {
    const next = photos.at((now + step) % photos.length);
    next.focus({ preventScroll: true });
    show(next);
  }
});
// end marina
