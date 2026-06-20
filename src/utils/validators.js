const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(\+\d{10,15}|0\d{9,10})$/;

export function validateEmail(value) {
  if (!value.trim()) return 'Email is required.';
  if (!EMAIL_REGEX.test(value.trim())) return 'Please enter a valid email address.';
  return '';
}

export function validatePhone(value) {
  if (!value.trim()) return 'Phone is required.';
  const cleaned = value.trim().replace(/[\s-]/g, '');
  if (!PHONE_REGEX.test(cleaned)) {
    return 'Use format +994501234567 or 0501234567.';
  }
  return '';
}

export function validateRequired(value, fieldName, minLength = 1) {
  if (!value.trim()) return `${fieldName} is required.`;
  if (value.trim().length < minLength) {
    return `${fieldName} must be at least ${minLength} characters.`;
  }
  return '';
}

export function validateContactForm({ name, email, phone, message }) {
  return {
    name: validateRequired(name, 'Name', 2),
    email: validateEmail(email),
    phone: validatePhone(phone),
    message: validateRequired(message, 'Message', 10),
  };
}

export function isFormValid(errors) {
  return Object.values(errors).every((err) => err === '');
}
