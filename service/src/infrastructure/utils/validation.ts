import { ClientGender } from '@/domain/clients/client.constants';

/**
 * Type guard: returns true when `value` is a known {@link ClientGender} enum member.
 *
 * @param value - Unknown input (e.g. from a request body).
 * @returns Whether the value is a valid client gender.
 */
export function isValidGender(value: unknown): value is ClientGender {
  return Object.values(ClientGender).includes(value as ClientGender);
}
