const car = document.querySelector('.car');
const number = document.querySelector('.number');
const direction = document.querySelector('.direction');
const status = document.querySelector('.status');
const buttons = [...document.querySelectorAll('[data-floor]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const doorTime = 260;

let current = 0;
let requested = 0;
let running = false;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, reducedMotion.matches ? 0 : ms));
}

async function travel() {
  if (running || requested === current) return;
  running = true;

  try {
    while (requested !== current) {
      car.classList.remove('open');
      status.textContent = 'Doors closing';
      await wait(doorTime);

      while (requested !== current) {
        const destination = requested;
        const distance = Math.abs(destination - current);
        const duration = 350 + distance * 250;
        const goingUp = destination > current;

        direction.textContent = goingUp ? '▲' : '▼';
        status.textContent = (goingUp ? 'Going up to floor ' : 'Going down to floor ') + (destination + 1);
        car.style.setProperty('--travel', duration + 'ms');
        car.style.setProperty('--floor', destination);
        await wait(duration);

        current = destination;
        number.textContent = current + 1;
      }

      direction.textContent = '';
      car.classList.add('open');
      status.textContent = 'Floor ' + (current + 1) + ' · Opening doors';
      await wait(doorTime);
      status.textContent = 'Floor ' + (current + 1) + ' · Doors open';
    }
  } finally {
    running = false;
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    requested = Number(button.dataset.floor);
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(Number(option.dataset.floor) === requested));
    }
    travel();
  });
}
