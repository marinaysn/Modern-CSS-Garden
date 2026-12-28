const stage = document.querySelector('.stage');
const bubble = document.querySelector('.bubble');
const again = document.querySelector('.again');
const hint = document.querySelector('#hint');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wishes = [
  'Make a little space for something lovely.',
  'Some things are better when you let them go.',
  'Here is to ideas too big to keep inside.'
];
let wish = 0;

// Only the light follows the pointer. The rainbow and glass are CSS gradients.
bubble.addEventListener('pointermove', event => {
  if (bubble.disabled || reducedMotion.matches) return;
  const box = bubble.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
  const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
  bubble.style.setProperty('--x', `${20 + x * 40}%`);
  bubble.style.setProperty('--y', `${15 + y * 35}%`);
  bubble.style.setProperty('--turn', `${-60 + x * 100 + y * 35}deg`);
});

bubble.addEventListener('click', () => {
  if (bubble.disabled) return;
  stage.setAttribute('data-popped', '');
  bubble.disabled = true;
  hint.textContent = wishes[wish % wishes.length];
  wish += 1;
  again.hidden = false;
  again.focus({ preventScroll: true });
});

again.addEventListener('click', () => {
  stage.removeAttribute('data-popped');
  bubble.disabled = false;
  bubble.style.removeProperty('--x');
  bubble.style.removeProperty('--y');
  bubble.style.removeProperty('--turn');
  hint.textContent = 'Move across the bubble. Tap to let it go.';
  again.hidden = true;
  bubble.focus({ preventScroll: true });
});
