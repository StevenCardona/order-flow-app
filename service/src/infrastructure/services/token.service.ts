import crypto from "node:crypto";

export class TokenService {
  /** Genera un token aleatorio de alta entropía para links de un solo uso */
  static generateRawToken(): string {
    return crypto.randomBytes(32).toString("hex"); // 64 caracteres hex
  }

  /** Hashea el token para guardarlo en BD (nunca se guarda el token crudo) */
  static hashToken(rawToken: string): string {
    return crypto.createHash("sha256").update(rawToken).digest("hex");
  }
}
