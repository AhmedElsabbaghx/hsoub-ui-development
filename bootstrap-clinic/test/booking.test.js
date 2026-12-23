import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canBook, isValidPhone, isWorkingDay } from '../js/booking.js';

test('isWorkingDay', () => {
  assert.equal(isWorkingDay('2026-12-25'), false);
  assert.equal(isWorkingDay('2026-12-26'), true);
  assert.equal(isWorkingDay('2026-12-24'), true);
});
test('isValidPhone', () => {
  for (const phone of ['01012345678', '01112345678', '01212345678', '01512345678']) assert.equal(isValidPhone(phone), true, phone);
  for (const phone of ['', '01312345678', '0101234567', '010123456789', '0101234567a']) assert.equal(isValidPhone(phone), false, phone);
});
test('canBook', () => {
  assert.equal(canBook('2026-12-24', '2026-12-24'), true);
  assert.equal(canBook('2026-12-23', '2026-12-24'), false);
  assert.equal(canBook('2026-12-25', '2026-12-24'), false);
  assert.equal(canBook('2027-01-02', '2026-12-24'), true);
});
