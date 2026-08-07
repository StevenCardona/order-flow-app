/** Converts Prisma Decimal (or any toString-capable money value) to a plain string. */
export function decimalToString(value: { toString(): string }): string {
  return value.toString();
}

/** Nullable variant of {@link decimalToString}. */
export function decimalToStringOrNull(
  value: { toString(): string } | null | undefined,
): string | null {
  if (value == null) return null;
  return value.toString();
}
