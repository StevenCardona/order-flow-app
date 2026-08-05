import * as bcrypt from "bcrypt";

const SALT_ROUNDS = 12; // 10 es el default típico, 12 es un estándar más seguro sin ser costoso en 2026

export class HashService {
  static async hash(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, SALT_ROUNDS);
  }

  static async compare(plainText: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plainText, hashed);
  }
}
