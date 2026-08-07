import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the users list use case. */
export function getUsersListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
