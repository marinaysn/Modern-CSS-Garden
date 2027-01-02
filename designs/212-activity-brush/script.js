const main = document.querySelector('main');
const startInput = document.querySelector('#start');
const endInput = document.querySelector('#end');
const bars = [...document.querySelectorAll('.bar')];
const period = document.querySelector('.period');
const total = document.querySelector('#total');
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function update(changed) {
  let start = Number(startInput.value);
  let end = Number(endInput.value);

  if (changed === startInput) {
    start = Math.min(start, end - 1);
  } else {
    end = Math.max(end, start + 1);
  }

  start = Math.max(0, Math.min(months.length - 1, start));
  end = Math.max(start + 1, Math.min(months.length, end));
  startInput.value = start;
  endInput.value = end;

  main.style.setProperty('--start', start / months.length * 100 + '%');
  main.style.setProperty('--end', end / months.length * 100 + '%');

  const startMonth = months[start];
  const endMonth = months[end - 1];
  startInput.setAttribute('aria-valuetext', startMonth);
  endInput.setAttribute('aria-valuetext', endMonth);
  period.value = start === end - 1
    ? startMonth.slice(0, 3)
    : startMonth.slice(0, 3) + ' – ' + endMonth.slice(0, 3);

  let sum = 0;
  bars.forEach((bar, index) => {
    const selected = index >= start && index < end;
    bar.classList.toggle('selected', selected);
    if (selected) sum += Number(bar.dataset.count);
  });
  total.value = sum;
}

startInput.addEventListener('input', () => update(startInput));
endInput.addEventListener('input', () => update(endInput));
update();
