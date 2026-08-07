import { Request } from 'express';

/** Extracts the shipping-method id from route params. */
export function getShippingMethodByIdRequest(req: Request): string {
  return String(req.params.id);
}
