const main = document.querySelector("main");
const ring = document.querySelector(".ring");
const label = document.querySelector(".name");
const pause = document.querySelector("#pause");
const lenses = document.querySelector(".lenses");
const still = matchMedia("(prefers-reduced-motion: reduce)");

const FULL = Math.PI * 2;
const ROLL_TIME = 1.4; // seconds from the ring to the middle
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

/* ---------- The lens ---------- */

// A picture used as instructions: red says how far to move each pixel sideways,
// green how far up or down. Most in the middle, nothing at the edge.
function lensMap(size = 128) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  const map = context.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size + 0.5) / size * 2 - 1;
    const y = (Math.floor(i / size) + 0.5) / size * 2 - 1;
    const strength = Math.max(0, 1 - (x * x + y * y)) * 1.25;
    map.data.set([(0.5 - x * strength) * 255, (0.5 - y * strength) * 255, 128, 255], i * 4);
  }
  context.putImageData(map, 0, 0);
  return canvas.toDataURL();
}

// Red, green and blue go through the lens separately. When they bend a little
// differently, the edges get the rainbow of a real glass lens.
const map = lensMap();
function makeLens(id) {
  const only = channel => [0, 1, 2].map(row => [0, 1, 2, 3, 4].map(column => Number(row === channel && column === channel)).join(" ")).join(" ") + " 0 0 0 1 0";
  lenses.insertAdjacentHTML("beforeend", `
    <filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
      <feImage href="${map}" x="0" y="0" preserveAspectRatio="none" result="map"/>
      ${[0, 1, 2].map(channel => `
        <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G"/>
        <feOffset/>
        <feColorMatrix values="${only(channel)}" result="c${channel}"/>`).join("")}
      <feBlend in="c0" in2="c1" mode="screen" result="c01"/>
      <feBlend in="c01" in2="c2" mode="screen"/>
    </filter>`);
  const filter = lenses.lastElementChild;
  return {
    image: filter.querySelector("feImage"),
    bends: filter.querySelectorAll("feDisplacementMap"),
    offsets: filter.querySelectorAll("feOffset"),
  };
}

/* ---------- The photos ---------- */

const photos = [...ring.children].map((button, i, all) => {
  button.setAttribute("aria-pressed", "false");
  return {
    button, i,
    img: button.firstElementChild,
    name: button.firstElementChild.alt,
    slot: i / all.length * FULL, // its place on the ring
    lens: makeLens("lens-" + i),
    puff: 0, // 0 small, 1 blown up under the pointer
    out: 0,  // 0 on the ring, 1 in the middle
  };
});

let turn = 0, speed = 0.12;  // the ring, in radians
let pointer = null;          // where the mouse is, or null
let swipe = 0;               // how fast the pointer moves around the ring
let hovered = null;
let chosen = null;           // in the middle, or on its way
let waiting = null;          // picked while the middle was still taken

function send(photo) {
  chosen = photo;
  const angle = photo.slot + turn;
  // Roll the way a wheel would: to the left when it comes from the right
  photo.roll = Math.cos(angle) > 0 ? -FULL : FULL;
  aim(photo);
}

// The nearest upright position, so the photo makes one roll and not three
function aim(photo) {
  photo.upright = Math.round((photo.slot + turn + Math.PI / 2) / FULL) * FULL;
}

function pick(photo) {
  if (photo === chosen) {
    waiting = null;
    release();
  } else if (chosen || photos.some(other => other.out > 0)) {
    waiting = photo; // it comes as soon as the middle is free
    release();
  } else {
    send(photo);
  }
}

function release() {
  if (!chosen) return;
  if (chosen.out === 1) aim(chosen);
  chosen = null;
}

/* ---------- Every frame ---------- */

let width, height, radius, small, big;
function measure() {
  width = main.clientWidth;
  height = main.clientHeight;
  const side = Math.min(width, height);
  radius = side * 0.37;
  small = radius * FULL / photos.length * 0.74;
  big = side * 0.25;
}

function wanted(photo) {
  // A photo with keyboard focus behaves as if the pointer were on it
  const focused = photos.find(p => p.button.matches(":focus-visible") && p.out === 0);
  let angle, near = 1;
  if (pointer) {
    const x = pointer.x - width / 2, y = pointer.y - height / 2;
    const away = Math.abs(Math.hypot(x, y) - radius);
    near = 1 - Math.min(1, Math.max(0, (away - big * 0.35) / (big * 0.45)));
    angle = Math.atan2(y, x);
  }
  if ((!pointer || near === 0) && focused) {
    near = 1;
    angle = focused.slot + turn;
  }
  if (angle === undefined || near === 0) return 0;
  let distance = Math.abs(photo.slot + turn - angle) % FULL;
  distance = Math.min(distance, FULL - distance);
  return near * Math.exp(-((distance / 0.4) ** 2));
}

let last = performance.now();
const start = last;
function frame(now) {
  const seconds = Math.min(0.05, (now - last) / 1000);
  last = now;

  // The ring never stops by itself. It only slows down so a photo is easy to catch.
  const stop = pause.checked || still.matches;
  const goal = stop ? 0 : hovered ? 0.05 : 0.12;
  speed += (goal - speed) * Math.min(1, seconds * 4);
  turn += speed * seconds;
  swipe *= Math.exp(-seconds * 5);

  // A photo waits until the one before it has cleared the middle
  if (waiting && photos.every(photo => photo.out < 0.35)) {
    send(waiting);
    waiting = null;
  }

  let strongest = null;
  for (const photo of photos) {
    const step = still.matches ? 1 : seconds / ROLL_TIME;
    photo.out = Math.min(1, Math.max(0, photo.out + (photo === chosen ? step : -step)));
    const target = photo.out > 0 ? 0 : wanted(photo);
    photo.puff += (target - photo.puff) * (1 - Math.exp(-seconds * 11));
    if (photo.puff < 0.002) photo.puff = 0;
    if (target > 0.3 && (!strongest || photo.puff > strongest.puff)) strongest = photo;
    draw(photo, now);
  }

  if (strongest !== hovered) hovered = strongest;
  const text = (chosen ?? waiting ?? hovered)?.name ?? "Pick a photo";
  if (label.textContent !== text) label.textContent = text;
  main.classList.toggle("taken", Boolean(chosen) || photos.some(photo => photo.out > 0.3));

  requestAnimationFrame(frame);
}

function draw(photo, now) {
  const { button, img, lens, puff } = photo;
  const angle = photo.slot + turn;
  // At the start the photos pop up one after another
  const born = still.matches ? 1 : ease(Math.min(1, Math.max(0, (now - start - photo.i * 45) / 500)));
  const way = ease(photo.out);

  // The whole photo, as large as fits inside the ring
  const ratio = img.naturalWidth / img.naturalHeight || 1;
  const room = (radius - small / 2) * 0.92 * 2;
  const fullHeight = room / Math.hypot(ratio, 1);

  const square = mix(small, big, puff) * born;
  const w = mix(square, fullHeight * ratio, way);
  const h = mix(square, fullHeight, way);
  const x = width / 2 + Math.cos(angle) * radius * (1 - way);
  const y = height / 2 + Math.sin(angle) * radius * (1 - way);
  const tilt = mix(angle + Math.PI / 2, (photo.upright ?? 0) + (photo.roll ?? 0), way);

  button.style.width = w + "px";
  button.style.height = h + "px";
  button.style.transform = `translate(${x - w / 2}px, ${y - h / 2}px) rotate(${tilt}rad)`;
  button.style.zIndex = photo.out > 0 && photo.out < 1 ? 200 : photo.out === 1 ? 5 : Math.round(puff * 100) + 10;
  button.style.setProperty("--puff", puff.toFixed(3));
  button.setAttribute("aria-pressed", photo === chosen);
  button.classList.toggle("landed", photo.out === 1);

  // Only the few photos near the pointer go through the lens
  const bent = puff > 0.02;
  img.style.filter = bent ? `url(#lens-${photo.i})` : "";
  if (!bent) return;
  lens.image.setAttribute("width", w);
  lens.image.setAttribute("height", h);
  const bend = w * 0.2 * puff;
  const spread = Math.max(-0.05, Math.min(0.05, swipe * 0.012)) * w * puff;
  [1.2, 1, 0.8].forEach((amount, channel) => {
    lens.bends[channel].setAttribute("scale", bend * amount);
    lens.offsets[channel].setAttribute("dx", (1 - channel) * spread);
  });
}

/* ---------- Pointer and keyboard ---------- */

main.addEventListener("pointermove", event => {
  const box = main.getBoundingClientRect();
  const next = { x: event.clientX - box.left, y: event.clientY - box.top, time: event.timeStamp };
  if (pointer && next.time > pointer.time) {
    const from = Math.atan2(pointer.y - height / 2, pointer.x - width / 2);
    const to = Math.atan2(next.y - height / 2, next.x - width / 2);
    const moved = Math.atan2(Math.sin(to - from), Math.cos(to - from));
    swipe = mix(swipe, moved / (next.time - pointer.time) * 1000, 0.3);
  }
  pointer = next;
});
main.addEventListener("pointerleave", () => pointer = null);
main.addEventListener("pointerup", event => { if (event.pointerType !== "mouse") pointer = null; });

// The ring moves between press and release, so a click can miss its button.
// In that case the photo that was blown up counts.
main.addEventListener("click", event => {
  if (event.target.closest(".pause")) return;
  const button = event.target.closest("button");
  const photo = photos.find(p => p.button === button) ?? hovered;
  if (photo) pick(photo);
});

addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  waiting = null;
  release();
});

new ResizeObserver(measure).observe(main);
measure();
requestAnimationFrame(frame);
