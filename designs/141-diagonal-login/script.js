const auth = document.querySelector('.auth');
const login = auth.querySelector('.login');
const register = auth.querySelector('.register');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let changing = false;

for (const button of auth.querySelectorAll('[data-switch]')) {
  button.addEventListener('click', () => {
    if (changing) return;
    const registering = button.dataset.switch === 'register';
    auth.dataset.mode = registering ? 'register' : 'login';
    login.inert = registering;
    register.inert = !registering;
    login.setAttribute('aria-hidden', String(registering));
    register.setAttribute('aria-hidden', String(!registering));
    const active = registering ? register : login;
    if (reducedMotion.matches) {
      active.querySelector('h1').focus({ preventScroll: true });
      return;
    }
    changing = true;
    auth.setAttribute('aria-busy', 'true');
    setTimeout(() => {
      active.querySelector('h1').focus({ preventScroll: true });
      auth.removeAttribute('aria-busy');
      changing = false;
    }, 1150);
  });
}

for (const form of [login, register]) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.reset();
    form.querySelector('.status').textContent = 'All set! This was a local demo.';
  });
}
