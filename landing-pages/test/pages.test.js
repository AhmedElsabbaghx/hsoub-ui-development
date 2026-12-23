import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkCount, checkPage, loadPage } from '../../test-helper.js';

const parts = {
  'coming-soon': { '#countdown': 1, 'form input[type="email"][required]': 1 },
  product: { 'img[src="images/headphones.svg"]': 1, 'a.cta': 1, '.features > *': 3, '.price': 1 },
  company: { '#services article': 3, '#team': 1, '#contact': 1 },
  'mobile-app': { 'img[src="images/phone.svg"]': 1, 'a.store-link': 2, '.features > *': 3 },
  personal: { '#work article': 3, '.social a': 2 },
};

for (const [name, selectors] of Object.entries(parts)) {
  const url = new URL(`../${name}/index.html`, import.meta.url);
  checkPage(name, url);
  test(`${name}: parts`, () => {
    const page = loadPage(url);
    for (const [selector, least] of Object.entries(selectors)) checkCount(page, selector, least);
  });
  test(`${name}: small screens`, () => {
    const css = readFileSync(new URL('style.css', url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.match(css, /@media/);
  });
}
