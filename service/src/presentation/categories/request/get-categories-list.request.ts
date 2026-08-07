import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the categories list use case. */
export function getCategoriesListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
