import { JwtPayload } from '@/infrastructure/config/jwt-payload.config';
import { JwtService } from '@/infrastructure/services/jwt.service';
import type { ExtendedError, Socket } from 'socket.io';

export type AuthenticatedSocket = Socket & {
  data: JwtPayload;
};

export function socketAuth(socket: Socket, next: (err?: ExtendedError) => void): void {
  const token = socket.handshake.auth?.token;

  if (typeof token !== 'string' || token.length === 0) {
    next(new Error('Token no proporcionado'));
    return;
  }

  try {
    const payload = JwtService.verify(token);
    Object.assign(socket.data, payload);
    next();
  } catch {
    next(new Error('Token inválido o expirado'));
  }
}
