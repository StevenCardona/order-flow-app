import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the products list use case. */
export function getProductsListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
