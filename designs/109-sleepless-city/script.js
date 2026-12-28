// CSS does the drawing. The script only passes the time to it as --t.
const time = document.querySelector('#time');
const clock = document.querySelector('#clock');
const mood = document.querySelector('#mood');
const play = document.querySelector('#play');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// [hours after 18:00, words]
const moods = [
  [0, 'Dinner time'],
  [3, 'Kids go to bed'],
  [5, 'One more episode'],
  [7.5, 'Only night owls'],
  [10, 'First coffee'],
  [11.5, 'Good morning'],
];

let frame = 0;
let last = 0;
let now = 0;

function show() {
  const hours = Number(time.value);
  const minutes = Math.round(hours * 60);
  const text = String(Math.floor(18 + minutes / 60) % 24).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
  document.documentElement.style.setProperty('--t', hours);
  clock.textContent = text;
  mood.textContent = moods.findLast(([start]) => hours >= start)[1];
  time.setAttribute('aria-valuetext', `${text}, ${mood.textContent}`);
}

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = 'Let the night pass';
}

// One hour of the night takes one second
function pass(stamp) {
  now += Math.min(stamp - last, 100) / 1000;
  last = stamp;
  time.value = now;
  show();
  if (now >= 12) stop();
  else frame = requestAnimationFrame(pass);
}

play.addEventListener('click', () => {
  if (frame) return stop();
  now = Number(time.value) >= 12 ? 0 : Number(time.value);

  // Reduced motion: one step of two hours per click, nothing moves by itself
  if (reducedMotion.matches) {
    time.value = Number(time.value) >= 12 ? 0 : now + 2;
    return show();
  }
  play.textContent = 'Stop the clock';
  last = performance.now();
  frame = requestAnimationFrame(pass);
});

time.addEventListener('input', () => {
  stop();
  show();
});

show();
