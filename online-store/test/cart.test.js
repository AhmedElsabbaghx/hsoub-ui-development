import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addToCart, cartTotals, countItems, setQuantity } from '../js/cart.js';
import { products } from '../js/products.js';
import { searchProducts } from '../js/search.js';

const cart = Object.freeze([Object.freeze({ id: 1, quantity: 2 }), Object.freeze({ id: 3, quantity: 1 })]);

test('addToCart', () => {
  assert.deepEqual(addToCart([], 4), [{ id: 4, quantity: 1 }]);
  assert.deepEqual(addToCart(cart, 1, 3), [{ id: 1, quantity: 5 }, { id: 3, quantity: 1 }]);
});
test('setQuantity', () => {
  assert.deepEqual(setQuantity(cart, 3, 4), [{ id: 1, quantity: 2 }, { id: 3, quantity: 4 }]);
  assert.deepEqual(setQuantity(cart, 1, 0), [{ id: 3, quantity: 1 }]);
});
test('countItems', () => {
  assert.equal(countItems(cart), 3);
  assert.equal(countItems([]), 0);
});
test('cartTotals', () => {
  const prices = [{ id: 1, price: 100 }, { id: 3, price: 299 }, { id: 5, price: 300 }];
  assert.deepEqual(cartTotals(cart, prices), { subtotal: 499, shipping: 50, total: 549 });
  assert.deepEqual(cartTotals([{ id: 1, quantity: 2 }, { id: 5, quantity: 1 }], prices), { subtotal: 500, shipping: 0, total: 500 });
  assert.deepEqual(cartTotals([], prices), { subtotal: 0, shipping: 0, total: 0 });
});
test('searchProducts', () => {
  assert.deepEqual(searchProducts(products, ' مكتب ').map((p) => p.id), [4, 5]);
  assert.deepEqual(searchProducts(products, 'تلوين').map((p) => p.id), [3]);
  assert.deepEqual(searchProducts(products, '  '), []);
});
