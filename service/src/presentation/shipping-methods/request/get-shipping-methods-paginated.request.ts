import { Request } from 'express';
import { GetShippingMethodsPaginatedRequest } from '@/application/shipping-methods/get-shipping-methods-paginated/get-shipping-methods-paginated.model';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

/** Builds the pagination + filters payload for the shipping-methods paginated use case. */
export function getShippingMethodsPaginatedRequest(
  req: Request,
): GetShippingMethodsPaginatedRequest {
  const isActive = parseOptionalBoolean(req.query.isActive);
  const shippingCompany =
    typeof req.query.shippingCompany === 'string' && req.query.shippingCompany.trim() !== ''
      ? req.query.shippingCompany
      : undefined;

  const request: GetShippingMethodsPaginatedRequest = {
    page: parsePositiveInt(req.query.page, 1),
    pageSize: parsePositiveInt(req.query.pageSize, 10),
    order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
    orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
    searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
  };

  if (isActive !== undefined || shippingCompany !== undefined) {
    request.filters = {};
    if (isActive !== undefined) {
      request.filters.isActive = isActive;
    }
    if (shippingCompany !== undefined) {
      request.filters.shippingCompany = shippingCompany;
    }
  }

  return request;
}
