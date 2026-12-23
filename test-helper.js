import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'node-html-parser';

export const loadPage = (url) => parse(readFileSync(url, 'utf8'));

// Rules every page follows.
export function checkPage(name, url) {
  test(`${name}: page basics`, () => {
    const page = loadPage(url);
    const html = page.querySelector('html');
    assert.equal(html.getAttribute('lang'), 'ar');
    assert.equal(html.getAttribute('dir'), 'rtl');
    assert.ok(page.querySelector('title')?.text.trim(), 'title');
    assert.ok(page.querySelector('meta[name="viewport"]'), 'viewport');
    assert.ok(page.querySelector('meta[name="description"]')?.getAttribute('content'), 'description');
    assert.equal(page.querySelectorAll('h1').length, 1, 'one h1');
    assert.ok(page.querySelector('main'), 'main');
    assert.ok(page.querySelector('footer'), 'footer');
  });

  test(`${name}: images, links and fields`, () => {
    const page = loadPage(url);
    for (const img of page.querySelectorAll('img')) {
      assert.notEqual(img.getAttribute('alt'), undefined, `alt is missing: ${img}`);
    }
    for (const element of page.querySelectorAll('[href], [src]')) {
      const link = element.getAttribute('href') ?? element.getAttribute('src');
      if (/^(https?:|mailto:|tel:)/.test(link)) continue;
      const [path, id] = link.split('#');
      const file = path.split('?')[0];
      // css/main.css of the store is built by Sass
      if (file && file !== 'css/main.css') assert.ok(existsSync(new URL(file, url)), `file not found: ${link}`);
      if (!file && id) assert.ok(page.getElementById(id), `section not found: ${link}`);
    }
    for (const field of page.querySelectorAll('input, select, textarea')) {
      if (['hidden', 'submit'].includes(field.getAttribute('type'))) continue;
      const id = field.getAttribute('id');
      const labelled = field.getAttribute('aria-label') || field.closest('label')
        || (id && page.querySelector(`label[for="${id}"]`));
      assert.ok(labelled, `label is missing: ${field}`);
    }
  });
}

export function checkCount(page, selector, least) {
  const found = page.querySelectorAll(selector).length;
  assert.ok(found >= least, `${selector}: expected at least ${least}, found ${found}`);
}
