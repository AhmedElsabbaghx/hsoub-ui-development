# online-store

Practice project for the "Online Store" track: the front end of a stationery store, with Sass and
plain JavaScript. No real orders or payments; the cart lives in the browser.

**Status:** in progress; page skeletons and tests written, content, styles and scripts not finished yet.

## Files
- `PLAN.md` – what is planned.
- `index`, `product`, `cart`, `checkout`, `search`, `contact` – the pages.
- `scss/` – styles, built into `css/main.css` (not committed).
- `js/cart.js`, `js/search.js` – store logic. `js/products.js` – sample products.
- `test/` – pages, cart, search and Sass.

## How to run
From the repository root:

```bash
npm run sass   # build the styles
npm start      # http://localhost:8000/online-store/
node --test "online-store/test/*.test.js"
```
