import 'server-only';

import bcrypt from 'bcryptjs';

const COMMON_PASSWORDS = new Set([
  'password', 'password1', 'password123', '1234567890', 'qwerty1234',
  'letmein123', 'iloveyou1', 'admin12345', 'welcome123', 'abc1234567',
]);

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/** Returns an error message when the password fails policy, null when acceptable. */
export function passwordPolicyError(password: string): string | null {
  if (password.length < 10) return 'Password must be at least 10 characters long.';
  if (password.length > 128) return 'Password must be at most 128 characters long.';
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Password must contain at least one letter and one number.';
  }
  if (COMMON_PASSWORDS.has(password.toLowerCase())) {
    return 'Password is too common; choose something less predictable.';
  }
  return null;
}
