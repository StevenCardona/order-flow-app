import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the orders list use case. */
export function getOrdersListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
