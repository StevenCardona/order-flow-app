import { randomBytes } from 'node:crypto';

/**
 * Generates a unique order number: ORD-YYYY-XXXXXXXX (hex).
 */
export function generateOrderNumber(now = new Date()): string {
  const year = now.getFullYear();
  const suffix = randomBytes(4).toString('hex').toUpperCase();
  return `ORD-${year}-${suffix}`;
}
