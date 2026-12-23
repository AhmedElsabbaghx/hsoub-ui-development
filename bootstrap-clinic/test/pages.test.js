import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCount, checkPage, loadPage } from '../../test-helper.js';

const home = new URL('../index.html', import.meta.url);
const booking = new URL('../booking.html', import.meta.url);

for (const [name, url] of [['home', home], ['booking', booking]]) {
  checkPage(name, url);
  test(`${name}: navbar`, () => {
    const page = loadPage(url);
    const target = page.querySelector('nav.navbar .navbar-toggler')?.getAttribute('data-bs-target');
    assert.ok(target, 'toggler with data-bs-target');
    checkCount(page, `${target}.navbar-collapse`, 1);
    checkCount(page, 'nav.navbar .nav-link', 2);
  });
}
test('home: components', () => {
  const page = loadPage(home);
  checkCount(page, '.row [class*="col-"] .card', 3);
  checkCount(page, '.accordion .accordion-item', 3);
  const target = page.querySelector('[data-bs-toggle="modal"]')?.getAttribute('data-bs-target');
  assert.ok(target, 'button that opens the modal');
  checkCount(page, `${target}.modal .modal-body`, 1);
  checkCount(page, 'a[href="booking.html"]', 1);
});
test('booking: form', () => {
  const page = loadPage(booking);
  const form = 'form#booking-form.needs-validation';
  checkCount(page, `${form} input.form-control[name="name"]`, 1);
  checkCount(page, `${form} input[type="tel"][name="phone"]`, 1);
  checkCount(page, `${form} select.form-select[name="service"]`, 1);
  checkCount(page, `${form} input[type="date"][name="date"]`, 1);
  checkCount(page, `${form} .form-check input[type="radio"][name="visit"]`, 2);
  checkCount(page, `${form} textarea[name="notes"]`, 1);
  checkCount(page, `${form} .invalid-feedback`, 3);
  checkCount(page, `${form} [required]`, 4);
});
