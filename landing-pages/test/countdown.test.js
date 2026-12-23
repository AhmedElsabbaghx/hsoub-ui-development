import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timeLeft } from '../coming-soon/countdown.js';

test('timeLeft', () => {
  const target = new Date('2027-01-01T00:00:00Z');
  assert.deepEqual(timeLeft(new Date('2026-12-29T21:58:57Z'), target), { days: 2, hours: 2, minutes: 1, seconds: 3 });
  assert.deepEqual(timeLeft(new Date('2026-12-31T23:59:59.500Z'), target), { days: 0, hours: 0, minutes: 0, seconds: 0 });
  assert.deepEqual(timeLeft(new Date('2027-02-01T00:00:00Z'), target), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});
