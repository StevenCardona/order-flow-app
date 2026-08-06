import {
  ORDER_STATUS_VALUES,
  OrderStatus,
  PAYMENT_METHOD_VALUES,
  PaymentMethod,
} from '@/persistence/types/constants';
import { ClientGender } from '@/persistence/types/constants/client-gender';

/**
 * Type guard: returns true when `value` is a known {@link ClientGender} enum member.
 *
 * @param value - Unknown input (e.g. from a request body).
 * @returns Whether the value is a valid client gender.
 */
export function isValidGender(value: unknown): value is ClientGender {
  return Object.values(ClientGender).includes(value as ClientGender);
}

/**
 * Serializes a Prisma Decimal (or any `{ toString() }` value) for API responses.
 *
 * @param value - Decimal-like object, or null.
 * @returns String representation, or null when the input is null/undefined.
 */
export function decimalToString(value: { toString(): string } | null): string | null {
  return value == null ? null : value.toString();
}

/**
 * Parses a query/body value as a finite number, otherwise returns `fallback`.
 *
 * Despite the name, this does not require the number to be &gt; 0; any finite `Number(value)` is accepted.
 * Used by controllers for page/pageSize-style query params.
 *
 * @param value - Raw input (string, number, etc.).
 * @param fallback - Value used when parsing yields NaN/Infinity.
 * @returns Parsed number or fallback.
 */
export function parsePositiveInt(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Parses an optional boolean from query strings or booleans.
 *
 * Handles `undefined` / `null` / `''` → undefined; native boolean; `"true"` / `"false"` (case-insensitive).
 * Any other shape returns `undefined`.
 *
 * @param value - Raw query or body value.
 * @returns `true`, `false`, or `undefined` when absent/unrecognized.
 */
export function parseOptionalBoolean(value: unknown): boolean | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'true') return true;
    if (normalized === 'false') return false;
  }
  return undefined;
}

export function parseOrderStatus(value: unknown): OrderStatus | undefined {
  return typeof value === 'string' && ORDER_STATUS_VALUES.has(value as OrderStatus)
    ? (value as OrderStatus)
    : undefined;
}

export function parsePaymentMethod(value: unknown): PaymentMethod | undefined {
  return typeof value === 'string' && PAYMENT_METHOD_VALUES.has(value as PaymentMethod)
    ? (value as PaymentMethod)
    : undefined;
}
