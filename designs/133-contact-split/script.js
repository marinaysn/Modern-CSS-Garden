const split = document.querySelector('.split');
const trigger = split.querySelector('.trigger');
const options = split.querySelector('.options');
const status = document.querySelector('.status');
let hovered = false;
let returningFocus = false;

function setOpen(open) {
  split.dataset.open = String(open);
  trigger.setAttribute('aria-expanded', String(open));
  options.inert = !open;
}

split.addEventListener('pointerenter', event => {
  if (event.pointerType === 'touch') return;
  hovered = true;
  setOpen(true);
});

split.addEventListener('pointerleave', () => {
  hovered = false;
  if (!split.contains(document.activeElement)) setOpen(false);
});

split.addEventListener('focusin', () => {
  if (!returningFocus) setOpen(true);
});

split.addEventListener('focusout', event => {
  if (!hovered && !split.contains(event.relatedTarget)) setOpen(false);
});

trigger.addEventListener('click', () => {
  setOpen(true);
  options.querySelector('button').focus();
});

split.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  returningFocus = true;
  trigger.focus();
  setOpen(false);
  returningFocus = false;
});

options.addEventListener('click', event => {
  const option = event.target.closest('button');
  if (option) status.textContent = option.getAttribute('aria-label') + ' selected. Just a demo!';
});
