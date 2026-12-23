// Booking rules. Dates are text: 'YYYY-MM-DD'.

// The clinic is closed on Friday. isWorkingDay('2026-12-25') -> false
export function isWorkingDay(date) {
  throw new Error('TODO: isWorkingDay');
}

// Egyptian mobile number: 11 digits starting with 010, 011, 012 or 015.
export function isValidPhone(phone) {
  throw new Error('TODO: isValidPhone');
}

// A date can be booked when it is a working day, not before today.
export function canBook(date, today) {
  throw new Error('TODO: canBook');
}
