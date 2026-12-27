document.querySelectorAll('.progress-card').forEach(card => {
  const slider = card.querySelector('input[type="range"]');
  const ring = card.querySelector('.ring');
  const number = card.querySelector('.number');

  slider.addEventListener('input', () => {
    const value = slider.value;
    card.classList.add('adjusted');
    card.style.setProperty('--value', value);
    number.firstChild.textContent = value;
    ring.setAttribute('aria-valuenow', value);
  });
});
