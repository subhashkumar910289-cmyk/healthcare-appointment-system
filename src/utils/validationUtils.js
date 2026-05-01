/**
 * Input validation utility functions
 */

/**
 * Validate an email address
 * @param {string} email
 * @returns {{ valid: boolean, error: string }}
 */
export function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  // RFC 5322-inspired simple email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, error: '' };
}

/**
 * Validate a password
 * @param {string} password
 * @returns {{ valid: boolean, error: string }}
 */
export function validatePassword(password) {
  if (!password || typeof password !== 'string') {
    return { valid: false, error: 'Password must be at least 8 characters.' };
  }
  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters.' };
  }
  return { valid: true, error: '' };
}

/**
 * Validate the full registration input
 * @param {{ email: string, password: string, displayName: string, role: string }} input
 * @returns {{ valid: boolean, errors: Object }}
 */
export function validateRegistrationInput({ email, password, displayName, role }) {
  const errors = {};

  const emailResult = validateEmail(email);
  if (!emailResult.valid) {
    errors.email = emailResult.error;
  }

  const passwordResult = validatePassword(password);
  if (!passwordResult.valid) {
    errors.password = passwordResult.error;
  }

  if (!displayName || typeof displayName !== 'string' || displayName.trim().length === 0) {
    errors.displayName = 'Display name is required.';
  }

  if (!role || !['patient', 'doctor', 'admin'].includes(role)) {
    errors.role = 'Please select a valid role.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
