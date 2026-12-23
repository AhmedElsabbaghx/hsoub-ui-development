# bootstrap-clinic

Practice project for the "CSS Frameworks" track: a dental clinic website with Bootstrap 5 (RTL),
with a home page and a booking form. The clinic is fictional.

**Status:** done. Bookings are checked but not sent anywhere.

## Files
- `index.html` – navbar, cards, modal, accordion. `booking.html` – the booking form.
- `css/theme.css` – the Arabic font.
- `js/booking.js` – booking rules. `js/main.js` – form validation.
- `test/` – components, form fields and booking rules.

## How to run
From the repository root:

```bash
npm start      # http://localhost:8000/bootstrap-clinic/
node --test "bootstrap-clinic/test/*.test.js"
```
