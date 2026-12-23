// Cart logic. A cart is an array: [{ id: 1, quantity: 2 }].
// Every function returns a new cart; the original stays unchanged.

const SHIPPING = 50;
const FREE_SHIPPING_FROM = 500;

// A product already in the cart gets a higher quantity instead of a second line.
export function addToCart(cart, id, quantity = 1) {
  const line = cart.find((item) => item.id === id);
  if (!line) return [...cart, { id, quantity }];
  return setQuantity(cart, id, line.quantity + quantity);
}

// Quantity 0 removes the product.
export function setQuantity(cart, id, quantity) {
  return cart
    .map((item) => (item.id === id ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);
}

// Number of pieces.
export function countItems(cart) {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

export function cartTotals(cart, products) {
  const subtotal = cart.reduce((sum, { id, quantity }) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  return { subtotal, shipping, total: subtotal + shipping };
}
