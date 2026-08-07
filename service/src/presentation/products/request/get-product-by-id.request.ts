import { Request } from 'express';

/** Extracts the product id from route params. */
export function getProductByIdRequest(req: Request): string {
  return String(req.params.id);
}
