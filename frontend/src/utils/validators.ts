/** Validates an email address format. */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Validates a phone number (E.164 or common formats). */
export function isValidPhone(phone: string): boolean {
  return /^\+?[\d\s\-().]{7,15}$/.test(phone);
}

/** Validates password strength: min 8 chars, 1 uppercase, 1 digit, 1 special char. */
export function isStrongPassword(password: string): boolean {
  return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
}

/** Validates that a string is not empty after trimming. */
export function isNotEmpty(value: string): boolean {
  return value.trim().length > 0;
}

/** Validates a date string is in YYYY-MM-DD format and is a real date. */
export function isValidDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(date);
  return !isNaN(d.getTime());
}

/** Validates member is at least 16 years old. */
export function isValidMemberAge(dob: string): boolean {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  return age >= 16;
}

export type ValidationResult = { valid: boolean; error?: string };

export function validateLoginForm(email: string, password: string): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (password.length < 6) errors.password = 'Password must be at least 6 characters.';
  return errors;
}

export function validateRegisterForm(
  data: Record<string, string>
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!isNotEmpty(data.firstName)) errors.firstName = 'First name is required.';
  if (!isNotEmpty(data.lastName)) errors.lastName = 'Last name is required.';
  if (!isValidEmail(data.email)) errors.email = 'Please enter a valid email address.';
  if (!isStrongPassword(data.password))
    errors.password = 'Password must be at least 8 chars with 1 uppercase, 1 digit, 1 special char.';
  if (data.password !== data.confirmPassword)
    errors.confirmPassword = 'Passwords do not match.';
  if (!isNotEmpty(data.gymName)) errors.gymName = 'Gym name is required.';
  if (!isValidPhone(data.phone)) errors.phone = 'Please enter a valid phone number.';
  return errors;
}
