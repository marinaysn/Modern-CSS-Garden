const scene = document.querySelector('.scene');
const position = document.querySelector('#position');
const phase = document.querySelector('#phase');
const totality = document.querySelector('.totality');

function showEclipse(scrubbing = true) {
  const value = Number(position.value);
  const distance = Math.abs(value - 50);
  const name = distance <= 0.65 ? 'Total eclipse' : distance < 17 ? 'Partial eclipse' : 'Daylight';
  scene.toggleAttribute('data-scrubbing', scrubbing);
  scene.style.setProperty('--position', String(value));
  if (phase.textContent !== name) phase.textContent = name;
  position.setAttribute('aria-valuetext', `${value}% · ${name}`);
  scene.setAttribute('aria-label', `Sun and moon over a mountain lake. ${name}.`);
}

position.addEventListener('input', () => showEclipse());
totality.addEventListener('click', () => {
  position.value = '50';
  showEclipse(false);
});
showEclipse();
