const ticket = document.querySelector('.ticket');
const status = document.querySelector('.status');

ticket.addEventListener('click', () => {
  const punched = ticket.getAttribute('aria-pressed') !== 'true';
  ticket.setAttribute('aria-pressed', String(punched));
  ticket.setAttribute('aria-label', punched ? 'Reset the ticket' : 'Punch the ticket');
  status.textContent = punched ? "You're in! Click again for a fresh ticket." : 'Click to punch your ticket.';
});
