// Cart logic. A cart is an array: [{ id: 1, quantity: 2 }].
// Every function returns a new cart; the original stays unchanged.

// A product already in the cart gets a higher quantity instead of a second line.
export function addToCart(cart, id, quantity = 1) {
  throw new Error('TODO: addToCart');
}

// Quantity 0 removes the product.
export function setQuantity(cart, id, quantity) {
  throw new Error('TODO: setQuantity');
}

// Number of pieces: countItems([{ id: 1, quantity: 2 }, { id: 3, quantity: 1 }]) -> 3
export function countItems(cart) {
  throw new Error('TODO: countItems');
}

// { subtotal, shipping, total }. Shipping is 50, free from 500 and up, and 0 for an empty cart.
export function cartTotals(cart, products) {
  throw new Error('TODO: cartTotals');
}
