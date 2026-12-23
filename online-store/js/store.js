// The cart in localStorage, and small helpers shared by the pages.
import { countItems } from './cart.js';
import { products } from './products.js';

const KEY = 'rukn-cart';

export const money = (amount) => `${amount} جنيه`;
export const findProduct = (id) => products.find((product) => product.id === id);

// Lines that do not match a product are dropped.
export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? [];
    return saved.filter(({ id, quantity }) => findProduct(id) && Number.isInteger(quantity) && quantity > 0);
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  showCount(cart);
}

export function showCount(cart = loadCart()) {
  document.querySelector('#cart-count').textContent = countItems(cart);
}

// element('a', { className: 'button', href: 'cart.html' }, 'العربة')
export function element(tag, properties = {}, ...children) {
  const node = Object.assign(document.createElement(tag), properties);
  node.append(...children);
  return node;
}
