const video = document.querySelector('video');
const letters = document.querySelector('.letters');
const word = document.querySelector('#word');
const heading = document.querySelector('h1');
const play = document.querySelector('.play');
const status = document.querySelector('.status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let wantsPlayback = !reducedMotion.matches;
let inView = false;

function showWord() {
  const text = word.value.trim().toUpperCase() || 'CITY';
  const escaped = text.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]);
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 240" preserveAspectRatio="none"><text x="500" y="215" text-anchor="middle" fill="white" font-family="Arial Black, Impact, sans-serif" font-weight="900" font-size="270" textLength="960" lengthAdjust="spacingAndGlyphs">${escaped}</text></svg>`;
  letters.style.setProperty('--letter-mask', `url("data:image/svg+xml,${encodeURIComponent(mask)}")`);
  heading.textContent = text;
}

function showPlayback() {
  play.textContent = video.paused ? 'Play video' : 'Pause video';
}

async function syncPlayback() {
  if (!wantsPlayback || !inView || document.hidden) {
    video.pause();
    showPlayback();
    return;
  }
  try {
    await video.play();
    status.textContent = '';
  } catch {
    if (wantsPlayback && inView && !document.hidden) {
      wantsPlayback = false;
      status.textContent = 'Press Play video to start.';
    }
  }
  showPlayback();
}

video.muted = true;
word.addEventListener('input', showWord);
play.addEventListener('click', () => {
  wantsPlayback = video.paused;
  syncPlayback();
});
video.addEventListener('play', showPlayback);
video.addEventListener('pause', showPlayback);
video.addEventListener('error', () => {
  wantsPlayback = false;
  status.textContent = 'Video unavailable. The still preview remains visible.';
  showPlayback();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncPlayback();
}, { threshold: 0.1 }).observe(document.querySelector('.letter-window'));
document.addEventListener('visibilitychange', syncPlayback);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    wantsPlayback = false;
    syncPlayback();
  }
});
showWord();
