import * as bcrypt from "bcrypt";

/** bcrypt cost factor; 12 is a solid default for 2026 without excessive latency. */
const SALT_ROUNDS = 12;

/**
 * Password hashing helpers built on bcrypt.
 * Use for storing password hashes and verifying login credentials.
 */
export class HashService {
  /**
   * Hashes a plain-text value (password or initial document-based password).
   *
   * @param plainText - Value to hash.
   * @returns bcrypt hash string safe to persist.
   */
  static async hash(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, SALT_ROUNDS);
  }

  /**
   * Compares plain text against a previously stored bcrypt hash.
   *
   * @param plainText - Candidate password from the client.
   * @param hashed - Hash from the database.
   * @returns `true` when they match.
   */
  static async compare(plainText: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plainText, hashed);
  }
}
