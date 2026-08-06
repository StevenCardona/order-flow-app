import { ClientGender } from '@/persistence/types/constants/client-gender';

export function isValidGender(value: unknown): value is ClientGender {
  return Object.values(ClientGender).includes(value as ClientGender);
}

export function decimalToString(value: { toString(): string } | null): string | null {
  return value == null ? null : value.toString();
}

export function parsePositiveInt(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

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
