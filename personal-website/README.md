# personal-website

Practice project for the "Web Development Basics" track: a personal website in plain HTML, CSS and
JavaScript, with a dark theme and a contact form.

**Status:** done. The contact form checks the fields but does not send anything.

## Files
- `index.html`, `css/style.css` – the page.
- `js/site.js` – theme, greeting and form rules. `js/main.js` – connects them to the page.
- `test/` – page structure and form rules.

## How to run
From the repository root:

```bash
npm start      # http://localhost:8000/personal-website/
node --test "personal-website/test/*.test.js"
```
