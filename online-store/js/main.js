import { addToCart, cartTotals, setQuantity } from './cart.js';
import { products } from './products.js';
import { searchProducts } from './search.js';
import { element, findProduct, loadCart, money, saveCart, showCount } from './store.js';

const $ = (selector) => document.querySelector(selector);
const params = new URLSearchParams(location.search);

function productCard({ id, name, price, category, image }) {
  const button = element('button', { className: 'button button--light', type: 'button' }, 'أضف إلى العربة');
  button.setAttribute('aria-label', `أضف ${name} إلى العربة`);
  button.addEventListener('click', () => {
    saveCart(addToCart(loadCart(), id));
    button.textContent = 'تمت الإضافة';
    setTimeout(() => { button.textContent = 'أضف إلى العربة'; }, 1500);
  });
  return element('article', { className: 'card' },
    element('a', { href: `product.html?id=${id}`, className: 'card__link' },
      element('img', { src: image, alt: '', width: 240, height: 240 }),
      element('h3', {}, name)),
    element('p', { className: 'muted' }, category),
    element('p', { className: 'price' }, money(price)),
    button);
}

function showTotals(list, cart) {
  const { subtotal, shipping, total } = cartTotals(cart, products);
  const rows = [['المنتجات', money(subtotal)], ['التوصيل', shipping ? money(shipping) : 'مجاني'], ['المجموع', money(total)]];
  list.replaceChildren(...rows.map(([label, value]) =>
    element('div', {}, element('dt', {}, label), element('dd', {}, value))));
}

function emptyCart() {
  return element('div', { className: 'empty' },
    element('p', {}, 'العربة فارغة.'),
    element('a', { className: 'button', href: 'index.html#products-section' }, 'تصفح المنتجات'));
}

function homePage() {
  const show = (category) => {
    $('#products').replaceChildren(...products
      .filter((product) => category === 'الكل' || product.category === category)
      .map(productCard));
    for (const button of $('#categories').children) {
      button.setAttribute('aria-pressed', String(button.textContent === category));
    }
  };
  const categories = ['الكل', ...new Set(products.map((product) => product.category))];
  $('#categories').append(...categories.map((category) =>
    element('button', { type: 'button', className: 'filter', onclick: () => show(category) }, category)));
  show('الكل');
}

function productPage() {
  const product = findProduct(Number(params.get('id') ?? 1));
  if (!product) {
    $('main').replaceChildren(element('h1', {}, 'المنتج غير موجود'),
      element('a', { className: 'button', href: 'index.html' }, 'العودة إلى المتجر'));
    return;
  }
  document.title = `${product.name} | ركن`;
  $('#product-image').src = product.image;
  $('#product-image').alt = product.name;
  $('#product-name').textContent = product.name;
  $('#product-category').textContent = product.category;
  $('#product-price').textContent = money(product.price);
  $('#product-description').textContent = product.description;
  $('#add-form').addEventListener('submit', (event) => {
    event.preventDefault();
    saveCart(addToCart(loadCart(), product.id, $('#quantity').valueAsNumber));
    $('#add-status').replaceChildren('تمت الإضافة. ', element('a', { href: 'cart.html' }, 'اذهب إلى العربة'));
  });
}

function cartPage() {
  const update = (cart) => { saveCart(cart); render(); };

  function render() {
    const cart = loadCart();
    $('#cart-summary').hidden = cart.length === 0;
    if (!cart.length) {
      $('#cart-items').replaceChildren(emptyCart());
      return;
    }
    $('#cart-items').replaceChildren(...cart.map(({ id, quantity }) => {
      const product = findProduct(id);
      const input = element('input', { type: 'number', min: 1, max: 99, value: quantity });
      input.setAttribute('aria-label', `كمية ${product.name}`);
      input.addEventListener('change', () => {
        update(input.checkValidity() && input.value ? setQuantity(cart, id, input.valueAsNumber) : cart);
      });
      const remove = element('button', { type: 'button', className: 'link-button' }, 'حذف');
      remove.setAttribute('aria-label', `حذف ${product.name}`);
      remove.addEventListener('click', () => update(setQuantity(cart, id, 0)));
      return element('div', { className: 'line' },
        element('img', { src: product.image, alt: '', width: 88, height: 88 }),
        element('div', { className: 'line__name' },
          element('a', { href: `product.html?id=${id}` }, product.name),
          element('p', { className: 'muted' }, money(product.price))),
        input,
        element('strong', { className: 'line__total' }, money(product.price * quantity)),
        remove);
    }));
    showTotals($('#cart-total'), cart);
  }
  render();
}

function checkoutPage() {
  const cart = loadCart();
  if (!cart.length) {
    $('#checkout').replaceChildren(emptyCart());
    return;
  }
  $('#order-items').append(...cart.map(({ id, quantity }) =>
    element('li', {}, `${findProduct(id).name} × ${quantity}`)));
  showTotals($('#order-total'), cart);

  $('#checkout-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const { total } = cartTotals(cart, products);
    const name = $('#name').value.trim();
    saveCart([]);
    const message = element('div', { className: 'empty' },
      element('h2', {}, `شكرًا ${name}`),
      element('p', {}, `سجلنا طلبك بقيمة ${money(total)}. هذا طلب تجريبي، ولن يصلك شيء.`),
      element('a', { className: 'button', href: 'index.html' }, 'العودة إلى المتجر'));
    message.setAttribute('role', 'status');
    $('#checkout').replaceChildren(message);
  });
}

function searchPage() {
  const text = params.get('q') ?? '';
  $('#search-form').elements.q.value = text;
  if (!text.trim()) return;
  const found = searchProducts(products, text);
  $('#search-status').textContent = found.length
    ? `عدد النتائج: ${found.length}`
    : `لا توجد منتجات تطابق «${text.trim()}».`;
  $('#results').append(...found.map((product) => productCard(product)));
}

function contactPage() {
  $('#contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    event.target.reset();
    $('#contact-status').textContent = 'شكرًا لك. النموذج تجريبي، ولم تُرسل الرسالة.';
  });
}

showCount();
const pages = {
  '#products': homePage,
  '#product': productPage,
  '#cart-items': cartPage,
  '#checkout': checkoutPage,
  '#search-form': searchPage,
  '#contact-form': contactPage,
};
for (const [selector, start] of Object.entries(pages)) {
  if ($(selector)) start();
}
