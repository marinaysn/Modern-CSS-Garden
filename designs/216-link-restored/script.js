const main = document.querySelector('main');
const heading = document.querySelector('h1');
const description = document.querySelector('.description');
const button = document.querySelector('button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

button.addEventListener('click', () => {
  if (main.dataset.state === 'connecting') return;

  if (main.dataset.state === 'connected') {
    main.dataset.state = 'disconnected';
    heading.textContent = 'Connection interrupted';
    description.textContent = 'The link is temporarily disconnected.';
    button.textContent = 'Reconnect';
    return;
  }

  main.dataset.state = 'connecting';
  heading.textContent = 'Reconnecting…';
  description.textContent = 'Re-establishing the link.';
  button.textContent = 'Connecting…';
  button.disabled = true;

  function complete() {
    main.dataset.state = 'connected';
    heading.textContent = 'Connection restored';
    description.textContent = 'The link is active again.';
    button.textContent = 'Disconnect';
    button.disabled = false;
  }

  if (reducedMotion.matches) {
    complete();
  } else {
    setTimeout(complete, 520);
  }
});
