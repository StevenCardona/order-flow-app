import { Request } from 'express';
import { GetClientsPaginatedRequest } from '@/application/clients/get-clients-paginated/get-clients-paginated.model';
import type { ClientGender } from '@/domain/clients/client.constants';
import { isValidGender, parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

/** Builds the pagination + filters payload for the clients paginated use case. */
export function getClientsPaginatedRequest(req: Request): GetClientsPaginatedRequest {
  const isActive = parseOptionalBoolean(req.query.isActive);
  const canRemarketing = parseOptionalBoolean(req.query.canRemarketing);
  const city =
    typeof req.query.city === 'string' && req.query.city.trim() !== ''
      ? req.query.city.trim()
      : undefined;
  const gender =
    typeof req.query.gender === 'string' && isValidGender(req.query.gender)
      ? (req.query.gender as ClientGender)
      : undefined;

  const request: GetClientsPaginatedRequest = {
    page: parsePositiveInt(req.query.page, 1),
    pageSize: parsePositiveInt(req.query.pageSize, 10),
    order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
    orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
    searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
  };

  if (
    isActive !== undefined ||
    canRemarketing !== undefined ||
    gender !== undefined ||
    city !== undefined
  ) {
    request.filters = {};
    if (isActive !== undefined) {
      request.filters.isActive = isActive;
    }
    if (canRemarketing !== undefined) {
      request.filters.canRemarketing = canRemarketing;
    }
    if (gender !== undefined) {
      request.filters.gender = gender;
    }
    if (city !== undefined) {
      request.filters.city = city;
    }
  }

  return request;
}
