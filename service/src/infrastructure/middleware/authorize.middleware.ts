import { ForbiddenError } from '../errors/app-errors';
import { NextFunction, Request, Response } from 'express';

export function authorize(...allowedRoles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user?.role || !allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError('No tienes permisos para esta acción.');
    }
    next();
  };
}
