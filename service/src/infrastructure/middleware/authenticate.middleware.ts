import { UnauthorizedError } from '../errors/app-errors';
import { JwtService } from '../services/jwt.service';
import { Request, Response, NextFunction } from 'express';

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Invalid Token');
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = JwtService.verify(token);
    req.user = payload;
    next();
  } catch (error) {
    throw new UnauthorizedError('Unable to verify token: invalid or expired');
  }
}
