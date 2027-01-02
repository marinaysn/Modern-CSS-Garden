const queue = document.querySelector('.queue');
const tasks = [...queue.querySelectorAll('.task')];
const status = document.querySelector('#sort-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let transition;
let revision = 0;

function sortedTasks(by) {
  return [...tasks].sort((first, second) => {
    if (by === 'name') {
      return first.querySelector('strong').textContent.localeCompare(second.querySelector('strong').textContent);
    }

    return Number(first.dataset[by]) - Number(second.dataset[by]);
  });
}

function sortQueue(by) {
  const request = ++revision;

  function update() {
    if (request !== revision) return;
    queue.replaceChildren(...sortedTasks(by));
    status.textContent = 'Sorted by ' + (by === 'effort' ? 'estimated time' : by) + '.';
  }

  if (!document.startViewTransition || reducedMotion.matches) {
    transition?.skipTransition();
    update();
    return;
  }

  transition?.skipTransition();
  transition = document.startViewTransition(update);
  const activeTransition = transition;
  activeTransition.ready.catch(() => {});

  activeTransition.finished.catch(() => {}).finally(() => {
    if (transition === activeTransition) transition = undefined;
  });
}

for (const radio of document.querySelectorAll('[name="sort"]')) {
  radio.addEventListener('change', () => {
    if (radio.checked) sortQueue(radio.value);
  });
}
