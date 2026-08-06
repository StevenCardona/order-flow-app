import crypto from "node:crypto";

/**
 * One-time / opaque token helpers (password-reset links, email verification, etc.).
 * Store only the hashed form in the database; send the raw token to the user once.
 */
export class TokenService {
  /**
   * Generates a high-entropy random token (32 bytes → 64 hex characters).
   *
   * @returns Raw token suitable for one-time links; never persist this value as-is.
   */
  static generateRawToken(): string {
    return crypto.randomBytes(32).toString("hex");
  }

  /**
   * Hashes a raw token with SHA-256 for safe database storage.
   *
   * @param rawToken - Value produced by {@link generateRawToken} (or equivalent).
   * @returns Hex digest to store and later compare against.
   */
  static hashToken(rawToken: string): string {
    return crypto.createHash("sha256").update(rawToken).digest("hex");
  }
}
