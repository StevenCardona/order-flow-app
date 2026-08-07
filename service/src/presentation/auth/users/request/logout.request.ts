import { Request } from 'express';

/** Extracts the authenticated user id for logout. */
export function logoutRequest(req: Request): string {
  return req.user!.sub;
}
