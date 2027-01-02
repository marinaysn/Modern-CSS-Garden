const count = 110;

function random(min, max) {
  return min + Math.random() * (max - min);
}

for (const tile of document.querySelectorAll('.tile')) {
  const photo = tile.querySelector('.photo');
  const strips = tile.querySelector('.strips');
  const fragment = document.createDocumentFragment();

  tile.style.setProperty('--count', count);
  tile.style.setProperty('--photo', 'url("' + photo.getAttribute('src') + '")');

  for (let row = 0; row < count; row++) {
    const strip = document.createElement('span');
    strip.className = 'strip';
    strip.style.setProperty('--row', row);
    strip.style.setProperty('--dx', random(-34, 34));
    strip.style.setProperty('--dy', random(-28, 28));
    strip.style.setProperty('--angle', random(-175, 175) + 'deg');
    strip.style.setProperty('--pivot', random(35, 65) + '%');
    strip.style.setProperty('--delay', random(0, 130) + 'ms');
    fragment.append(strip);
  }

  strips.append(fragment);
  tile.classList.add('ready');
  tile.disabled = false;

  tile.addEventListener('click', () => {
    const isRestored = tile.getAttribute('aria-pressed') === 'true';
    tile.setAttribute('aria-pressed', String(!isRestored));
  });
}
