const meadow = document.querySelector('.meadow');
const flower = document.querySelector('.dandelion');
const puff = document.querySelector('.puff');
const seeds = document.querySelector('.seeds');
const hint = document.querySelector('.hint');

flower.addEventListener('click', () => {
  if (meadow.classList.contains('blowing')) return;

  hint.textContent = 'Your wish is on its way.';
  meadow.classList.add('blowing');

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const scene = meadow.getBoundingClientRect();
    const head = puff.getBoundingClientRect();
    const centerX = head.left - scene.left + head.width / 2;
    const centerY = head.top - scene.top + head.height / 2;

    for (let i = 0; i < 18; i++) {
      const seed = document.createElement('span');
      seed.className = 'seed';
      seed.style.setProperty('--x', `${centerX + (Math.random() - 0.5) * 55}px`);
      seed.style.setProperty('--y', `${centerY + (Math.random() - 0.5) * 55}px`);
      seed.style.setProperty('--dx', `${90 + Math.random() * scene.width * 0.65}px`);
      seed.style.setProperty('--dy', `${-130 + Math.random() * 180}px`);
      seed.style.setProperty('--spin', `${-70 + Math.random() * 140}deg`);
      seed.style.setProperty('--duration', `${2.2 + Math.random() * 0.8}s`);
      seed.style.setProperty('--delay', `${i * 0.04}s`);
      seed.addEventListener('animationend', () => seed.remove(), { once: true });
      seeds.append(seed);
    }
  }

  window.setTimeout(() => {
    meadow.classList.remove('blowing');
    hint.textContent = 'Tap the flower, or press Enter.';
  }, 3200);
});
