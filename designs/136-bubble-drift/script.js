const field = document.querySelector('.bubbles');
const fragment = document.createDocumentFragment();

for (let i = 0; i < 80; i++) {
  const bubble = document.createElement('i');
  const angle = Math.random() * Math.PI * 2;
  const duration = 16 + Math.random() * 18;
  bubble.className = 'bubble';
  bubble.style.setProperty('--size', (2 + Math.random() * 5).toFixed(2) + 'rem');
  bubble.style.setProperty('--x', (Math.cos(angle) * 85).toFixed(2) + 'vw');
  bubble.style.setProperty('--y', (Math.sin(angle) * 85).toFixed(2) + 'vh');
  bubble.style.setProperty('--hue', (Math.random() * 360).toFixed(0) + 'deg');
  bubble.style.setProperty('--duration', duration.toFixed(2) + 's');
  bubble.style.setProperty('--delay', (-Math.random() * duration).toFixed(2) + 's');
  bubble.style.setProperty('--rest-x', (Math.random() * 100 - 50).toFixed(2) + 'vw');
  bubble.style.setProperty('--rest-y', (Math.random() * 100 - 50).toFixed(2) + 'vh');
  fragment.append(bubble);
}
field.append(fragment);

let inView = true;
function updateActivity() {
  document.documentElement.toggleAttribute('data-sleeping', document.hidden || !inView);
}
document.addEventListener('visibilitychange', updateActivity);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    updateActivity();
  });
  observer.observe(document.querySelector('main'));
}
updateActivity();
