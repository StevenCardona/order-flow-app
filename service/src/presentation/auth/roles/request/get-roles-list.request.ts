import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the roles list use case. */
export function getRolesListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
