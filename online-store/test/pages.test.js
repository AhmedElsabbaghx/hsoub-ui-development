import { test } from 'node:test';
import { checkCount, checkPage, loadPage } from '../../test-helper.js';

const parts = {
  index: ['#products'],
  product: ['#product', 'input[type="number"][name="quantity"]', 'button#add-to-cart'],
  cart: ['#cart-items', '#cart-total', 'main a[href="checkout.html"]'],
  checkout: ['#checkout-form [name="name"][required]', '#checkout-form [name="phone"][required]',
    '#checkout-form [name="city"][required]', '#checkout-form [name="address"][required]'],
  search: ['main form input[type="search"]', '#results'],
  contact: ['form [name="name"]', 'form input[type="email"]', 'form textarea[name="message"]'],
};

for (const [name, selectors] of Object.entries(parts)) {
  const url = new URL(`../${name}.html`, import.meta.url);
  checkPage(name, url);
  test(`${name}: parts`, () => {
    const page = loadPage(url);
    for (const selector of [...selectors, 'header nav a[href="index.html"]', 'header a[href="cart.html"]']) {
      checkCount(page, selector, 1);
    }
  });
}
