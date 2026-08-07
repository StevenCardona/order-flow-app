import { Request } from 'express';

/** Extracts the client id from route params. */
export function getClientByIdRequest(req: Request): string {
  return String(req.params.id);
}
