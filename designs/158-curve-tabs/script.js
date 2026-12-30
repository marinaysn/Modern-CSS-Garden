const rail = document.querySelector('.rail');
const tabs = [...rail.querySelectorAll('[role="tab"]')];
const panel = document.querySelector('[role="tabpanel"]');
const descriptions = ["A little place to begin.","Make yourself at home.","Leave a little hello.","Keep the moments you love.","Find your own rhythm."];

function selectTab(index, focus = false) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  rail.style.setProperty('--active', index);
  panel.setAttribute('aria-labelledby', tabs[index].id);
  panel.querySelector('h1').textContent = tabs[index].getAttribute('aria-label');
  panel.querySelector('.description').textContent = descriptions[index];
  if (focus) tabs[index].focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(index));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next, true);
  });
});
