import { Request } from 'express';

/** Extracts the role id from route params. */
export function getRoleByIdRequest(req: Request): string {
  return String(req.params.id);
}
