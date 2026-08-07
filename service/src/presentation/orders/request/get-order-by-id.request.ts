import { Request } from 'express';

/** Extracts the order id from route params. */
export function getOrderByIdRequest(req: Request): string {
  return String(req.params.id);
}
