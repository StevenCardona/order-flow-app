import { Request } from 'express';
import { parseOptionalBoolean } from '@/infrastructure/utils';

/** Builds the `activeOnly` flag for the clients list use case. */
export function getClientsListRequest(req: Request): boolean {
  return parseOptionalBoolean(req.query.isActive) === true;
}
