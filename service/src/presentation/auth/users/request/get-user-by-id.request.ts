import { Request } from 'express';

/** Extracts the user id from route params. */
export function getUserByIdRequest(req: Request): string {
  return String(req.params.id);
}
