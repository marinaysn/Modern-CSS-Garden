const main = document.querySelector('main');
const letter = document.querySelector('.letter');
const toggle = document.querySelector('button');

toggle.addEventListener('click', () => {
  const closing = main.dataset.state === 'open';

  main.dataset.state = closing ? 'closed' : 'open';
  letter.inert = closing;
  toggle.setAttribute('aria-expanded', String(!closing));
  toggle.textContent = closing ? 'Open note' : 'Fold note';
});
