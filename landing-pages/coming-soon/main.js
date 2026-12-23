import { timeLeft } from './countdown.js';

const LAUNCH = new Date('2027-03-01T00:00:00+02:00');

function update() {
  const left = timeLeft(new Date(), LAUNCH);
  for (const [unit, value] of Object.entries(left)) {
    document.querySelector(`[data-unit="${unit}"]`).textContent = value;
  }
  if (new Date() >= LAUNCH) clearInterval(timer);
}

const timer = setInterval(update, 1000);
update();

const form = document.querySelector('#notify');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#notify-status').textContent = 'شكرًا لك. الاشتراك تجريبي، ولم يُحفظ بريدك.';
  form.reset();
});
