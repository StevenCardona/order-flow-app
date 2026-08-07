import { Request } from 'express';

/** Extracts the client id for the nested orders endpoint. */
export function getClientOrdersRequest(req: Request): string {
  return String(req.params.id);
}
