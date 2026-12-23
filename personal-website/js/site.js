// Logic of the page, without touching the DOM.

// nextTheme('light') -> 'dark', nextTheme('dark') -> 'light'
export function nextTheme(theme) {
  throw new Error('TODO: nextTheme');
}

// Hour 0-23: from 5 to 11 -> 'صباح الخير', any other hour -> 'مساء الخير'
export function greeting(hour) {
  throw new Error('TODO: greeting');
}

// Error text by field name; an empty object means the form is valid.
// - name: required
// - email: something@domain.tld, without spaces
// - message: at least 10 characters after trimming
export function validateContact({ name, email, message }) {
  throw new Error('TODO: validateContact');
}
