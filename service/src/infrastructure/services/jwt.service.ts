import jwt, { SignOptions } from 'jsonwebtoken';
import { JWT_EXPIRES_IN, JWT_SECRET } from '../config/env.config';
import { JwtPayload } from '../config/jwt-payload.config';

/**
 * Signs a JWT with an explicit secret and expiry (for tests or alternate secrets).
 *
 * @param payload - Claims to embed ({@link JwtPayload}).
 * @param secret - Signing secret.
 * @param expiresIn - Lifetime accepted by jsonwebtoken.
 * @returns Compact JWT string.
 */
export function signToken(payload: JwtPayload, secret: string, expiresIn: SignOptions['expiresIn']): string {
  return jwt.sign(payload, secret, { expiresIn });
}

/**
 * Verifies a JWT with an explicit secret and returns the payload.
 *
 * @param token - Compact JWT from the client.
 * @param secret - Secret used when the token was signed.
 * @returns Parsed {@link JwtPayload}.
 * @throws If the token is invalid or expired.
 */
export function verifyToken(token: string, secret: string): JwtPayload {
  return jwt.verify(token, secret) as JwtPayload;
}

/**
 * Application JWT helper wired to `JWT_SECRET` and `JWT_EXPIRES_IN` from env config.
 * Prefer this over the free functions in production code paths (login, authenticate).
 */
export class JwtService {
  /**
   * Signs an access token for the given user claims.
   *
   * @param payload - User id, email, username, and role.
   * @returns Compact JWT string.
   */
  static sign(payload: JwtPayload): string {
    return signToken(payload, JWT_SECRET, JWT_EXPIRES_IN as any);
  }

  /**
   * Verifies an access token using the app secret.
   *
   * @param token - Bearer token without the `Bearer ` prefix.
   * @returns Parsed {@link JwtPayload}.
   */
  static verify(token: string): JwtPayload {
    return verifyToken(token, JWT_SECRET);
  }
}
