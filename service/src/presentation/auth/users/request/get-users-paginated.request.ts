import { Request } from 'express';
import { GetUsersPaginatedRequest } from '@/application/auth/users/get-users-paginated/get-users-paginated.model';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

/** Builds the pagination + filters payload for the users paginated use case. */
export function getUsersPaginatedRequest(req: Request): GetUsersPaginatedRequest {
  const isActive = parseOptionalBoolean(req.query.isActive);
  const mustChangePassword = parseOptionalBoolean(req.query.mustChangePassword);

  const request: GetUsersPaginatedRequest = {
    page: parsePositiveInt(req.query.page, 1),
    pageSize: parsePositiveInt(req.query.pageSize, 10),
    order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
    orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
    searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
  };

  if (isActive !== undefined || mustChangePassword !== undefined) {
    request.filters = {};
    if (isActive !== undefined) {
      request.filters.isActive = isActive;
    }
    if (mustChangePassword !== undefined) {
      request.filters.mustChangePassword = mustChangePassword;
    }
  }

  return request;
}
