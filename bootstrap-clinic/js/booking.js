// Booking rules. Dates are text: 'YYYY-MM-DD', so they can be compared directly.

const FRIDAY = 5;

export function isWorkingDay(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay() !== FRIDAY;
}

// Egyptian mobile number: 11 digits starting with 010, 011, 012 or 015.
export function isValidPhone(phone) {
  return /^01[0125]\d{8}$/.test(phone);
}

// A date can be booked when it is a working day, not before today.
export function canBook(date, today) {
  return date >= today && isWorkingDay(date);
}
