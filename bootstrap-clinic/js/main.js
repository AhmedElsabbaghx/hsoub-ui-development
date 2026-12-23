import { canBook, isValidPhone } from './booking.js';

const form = document.querySelector('#booking-form');
const alertBox = document.querySelector('#booking-alert');
const { name, phone, service, date } = Object.fromEntries(
  ['name', 'phone', 'service', 'date'].map((id) => [id, document.getElementById(id)]),
);

// Local date as YYYY-MM-DD.
function todayText() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-');
}

function checkFields() {
  phone.setCustomValidity(isValidPhone(phone.value.trim()) ? '' : 'phone');
  date.setCustomValidity(date.value && canBook(date.value, todayText()) ? '' : 'date');
}

date.min = todayText();
form.addEventListener('input', checkFields);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkFields();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    form.querySelector(':invalid').focus();
    return;
  }

  const day = new Date(`${date.value}T00:00:00`)
    .toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
  const message = document.createElement('div');
  message.className = 'alert alert-success';
  message.textContent = `شكرًا ${name.value.trim()}، موعد ${service.value} يوم ${day}. هذا حجز تجريبي ولم يُرسل إلى أي جهة.`;
  alertBox.replaceChildren(message);
  alertBox.scrollIntoView({ block: 'center' });

  form.reset();
  form.classList.remove('was-validated');
});
