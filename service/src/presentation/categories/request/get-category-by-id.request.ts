import { Request } from 'express';

/** Extracts the category id from route params. */
export function getCategoryByIdRequest(req: Request): string {
  return String(req.params.id);
}
