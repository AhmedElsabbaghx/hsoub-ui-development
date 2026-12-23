import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkCount, checkPage, loadPage } from '../../test-helper.js';

const url = new URL('../index.html', import.meta.url);
checkPage('personal-website', url);

test('sections and navigation', () => {
  const page = loadPage(url);
  for (const id of ['about', 'skills', 'projects', 'contact']) {
    assert.ok(page.querySelector(`section#${id}`), `section #${id}`);
    assert.ok(page.querySelector(`nav a[href="#${id}"]`), `nav link to #${id}`);
  }
  checkCount(page, '#skills li', 3);
  checkCount(page, '#projects article', 3);
  checkCount(page, 'button#theme-toggle', 1);
});
test('contact form', () => {
  const page = loadPage(url);
  for (const name of ['name', 'email', 'message']) checkCount(page, `#contact form [name="${name}"]`, 1);
  checkCount(page, '#contact input[type="email"]', 1);
});
test('styles', () => {
  const css = readFileSync(new URL('../css/style.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(css, /display:\s*flex/);
  assert.match(css, /display:\s*grid/);
  assert.match(css, /@media/);
});
