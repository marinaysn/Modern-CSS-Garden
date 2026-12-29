// CSS opens and moves the menu. The script only helps screen readers
// and closes the menu with Escape.

const items = document.querySelectorAll('li');

function tell() {
  for (const item of items) {
    const open = getComputedStyle(item.querySelector('.panel')).visibility === 'visible';
    item.querySelector('button').setAttribute('aria-expanded', open);
  }
}

for (const name of ['pointerover', 'focusin', 'focusout', 'transitionend']) {
  document.addEventListener(name, tell);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.activeElement.blur();
});
