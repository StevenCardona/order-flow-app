import { UnauthorizedError } from '../errors/app-errors';
import { JwtService } from '../services/jwt.service';
import { Request, Response, NextFunction } from 'express';

/**
 * Requires a valid `Authorization: Bearer <token>` header.
 *
 * Verifies the JWT, assigns `req.user` from the payload, then calls `next()`.
 * Throws {@link UnauthorizedError} when the header is missing/malformed or the token is invalid/expired.
 */
export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Token inválido.');
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = JwtService.verify(token);
    req.user = payload;
    next();
  } catch (error) {
    throw new UnauthorizedError('No se pudo verificar el token: inválido o expirado.');
  }
}
