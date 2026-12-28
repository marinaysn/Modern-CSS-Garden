const workspace = document.querySelector('.workspace');
const toggle = document.querySelector('.toggle');
const links = [...document.querySelectorAll('nav a')];
const descriptions = {
  dashboard: 'A little room for your next big idea.',
  analytics: 'See how your ideas are growing.',
  earn: 'Small steps, lovely possibilities.',
  notifications: 'All quiet. Your garden is up to date.',
  shop: 'A place for things you have made.',
  wallet: 'Keep your plans and possibilities together.',
  settings: 'Make this little workspace your own.'
};

function setExpanded(expanded) {
  workspace.dataset.expanded = String(expanded);
  toggle.setAttribute('aria-expanded', String(expanded));
  toggle.setAttribute('aria-label', expanded ? 'Collapse sidebar' : 'Expand sidebar');
}

toggle.addEventListener('click', () => setExpanded(workspace.dataset.expanded !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && workspace.dataset.expanded === 'true') {
    setExpanded(false);
    toggle.focus();
  }
});

function showPage() {
  const page = location.hash.slice(1);
  const selected = links.find(link => link.hash === `#${page}`) || links[0];
  for (const link of links) {
    if (link === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('h1').textContent = selected.dataset.label;
  document.querySelector('.description').textContent = descriptions[selected.hash.slice(1)];
  document.querySelector('.status').textContent = '';
}

addEventListener('hashchange', showPage);
document.querySelector('.logout').addEventListener('click', () => {
  document.querySelector('.status').textContent = 'Just a demo — you can stay a little longer.';
});
showPage();
