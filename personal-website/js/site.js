// Logic of the page, without touching the DOM.

export function nextTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}

// Morning is from 5 to 11.
export function greeting(hour) {
  return hour >= 5 && hour <= 11 ? 'صباح الخير' : 'مساء الخير';
}

// Error text by field name; an empty object means the form is valid.
export function validateContact({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'اكتب اسمك.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'اكتب بريدًا صحيحًا مثل name@example.com';
  if (message.trim().length < 10) errors.message = 'اكتب رسالة من 10 حروف على الأقل.';
  return errors;
}
