import { greeting, nextTheme, validateContact } from './site.js';

document.querySelector('#greeting').textContent = greeting(new Date().getHours());

// Theme: the saved choice, otherwise the system setting.
const root = document.documentElement;
const toggle = document.querySelector('#theme-toggle');

function applyTheme(theme) {
  root.dataset.theme = theme;
  toggle.textContent = theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الغامق';
}

const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(localStorage.getItem('theme') ?? systemTheme);

toggle.addEventListener('click', () => {
  const theme = nextTheme(root.dataset.theme);
  localStorage.setItem('theme', theme);
  applyTheme(theme);
});

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const errors = validateContact(Object.fromEntries(new FormData(form)));

  for (const name of ['name', 'email', 'message']) {
    form.elements[name].setAttribute('aria-invalid', String(name in errors));
    document.querySelector(`#${name}-error`).textContent = errors[name] ?? '';
  }

  const [firstError] = Object.keys(errors);
  if (firstError) {
    status.textContent = '';
    form.elements[firstError].focus();
    return;
  }
  // There is no server behind the form.
  status.textContent = 'البيانات صحيحة. الإرسال غير مفعّل في هذه النسخة التجريبية.';
  form.reset();
});
