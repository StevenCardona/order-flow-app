import jwt, { SignOptions } from 'jsonwebtoken';
import { JWT_EXPIRES_IN, JWT_SECRET } from '../config/env.config';
import { JwtPayload } from '../config/jwt-payload.config';

export function signToken(payload: JwtPayload, secret: string, expiresIn: SignOptions['expiresIn']): string {
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyToken(token: string, secret: string): JwtPayload {
  return jwt.verify(token, secret) as JwtPayload;
}

export class JwtService {
  static sign(payload: JwtPayload): string {
    return signToken(payload, JWT_SECRET, JWT_EXPIRES_IN as any);
  }

  static verify(token: string): JwtPayload {
    return verifyToken(token, JWT_SECRET);
  }
}
