import type { JwtPayload } from './infrastructure/config/jwt-payload.config';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
