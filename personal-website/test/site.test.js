import { test } from 'node:test';
import assert from 'node:assert/strict';
import { greeting, nextTheme, validateContact } from '../js/site.js';

test('nextTheme', () => {
  assert.deepEqual(['light', 'dark'].map(nextTheme), ['dark', 'light']);
});
test('greeting', () => {
  assert.deepEqual([4, 5, 11, 12, 23].map(greeting),
    ['مساء الخير', 'صباح الخير', 'صباح الخير', 'مساء الخير', 'مساء الخير']);
});
test('validateContact', () => {
  const good = { name: 'Mona', email: 'mona@example.com', message: 'رسالة تجريبية طويلة' };
  assert.deepEqual(validateContact(good), {});
  assert.deepEqual(Object.keys(validateContact({ ...good, name: '  ' })), ['name']);
  for (const email of ['', 'mona', 'mona@example', 'mo na@example.com']) {
    assert.deepEqual(Object.keys(validateContact({ ...good, email })), ['email'], email);
  }
  assert.deepEqual(Object.keys(validateContact({ ...good, message: '   قصيرة   ' })), ['message']);
});
