# online-store

Practice project for the "Online Store" track: the front end of a stationery store, with Sass and
plain JavaScript. No real orders or payments; the cart lives in the browser.

**Status:** done. Orders and messages are not sent anywhere.

## Files
- `index`, `product`, `cart`, `checkout`, `search`, `contact` – the pages.
- `scss/` – styles, built into `css/main.css`.
- `js/cart.js`, `js/search.js` – store logic. `js/store.js` – saved cart. `js/main.js` – the pages. `js/products.js` – sample products.
- `test/` – pages, cart, search and Sass.

## How to run
From the repository root:

```bash
npm run sass   # after changing scss/
npm start      # http://localhost:8000/online-store/
node --test "online-store/test/*.test.js"
```
