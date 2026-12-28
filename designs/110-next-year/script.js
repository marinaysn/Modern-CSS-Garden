const year = document.querySelector('#year');
const fields = Object.fromEntries(['days', 'hours', 'minutes', 'seconds'].map(unit => [unit, document.querySelector(`#${unit}`)]));
let timer = 0;

function countdownToNextYear(now) {
  // Numeric date parts use the visitor's local time, including local midnight.
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1);
  const remaining = Math.ceil((target.getTime() - now.getTime()) / 1000);
  return {
    year: nextYear,
    days: Math.floor(remaining / 86400),
    hours: Math.floor(remaining / 3600) % 24,
    minutes: Math.floor(remaining / 60) % 60,
    seconds: remaining % 60
  };
}

function update() {
  clearTimeout(timer);
  const now = new Date();
  // Recalculate the target each tick: January 1 automatically starts a new countdown.
  const countdown = countdownToNextYear(now);
  const nextYear = String(countdown.year);
  if (year.textContent !== nextYear) year.textContent = nextYear;
  for (const [unit, element] of Object.entries(fields)) {
    const value = String(countdown[unit]).padStart(2, '0');
    if (element.textContent !== value) element.textContent = value;
  }
  // Read the clock again on each tick rather than subtracting one from stored values.
  if (!document.hidden) timer = setTimeout(update, 1000 - now.getMilliseconds() + 10);
}

document.addEventListener('visibilitychange', update);
addEventListener('pageshow', update);
update();
