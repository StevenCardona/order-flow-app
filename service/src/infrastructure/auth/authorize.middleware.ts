import { ForbiddenError } from '@/infrastructure/errors';
import { NextFunction, Request, Response } from 'express';

/**
 * Factory that restricts a route to one or more role names.
 *
 * Must run after {@link authenticate} so `req.user` is set.
 * Compares `req.user.role` against `allowedRoles`; throws {@link ForbiddenError} if not allowed.
 *
 * @param allowedRoles - Role names permitted for the route (e.g. `'Admin'`, `'Seller'`).
 * @returns Express middleware that checks the current user's role.
 */
export function authorize(...allowedRoles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user?.role || !allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError('No tienes permisos para esta acción.');
    }
    next();
  };
}
