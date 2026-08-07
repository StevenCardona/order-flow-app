import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the shipping-methods list use case. */
export function getShippingMethodsListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
