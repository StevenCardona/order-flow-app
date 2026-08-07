import { Request } from 'express';
import { GetProductsPaginatedRequest } from '@/application/products/get-products-paginated/get-products-paginated.model';
import { parseOptionalBoolean, parsePositiveInt } from '@/infrastructure/utils';

/** Builds the pagination + filters payload for the products paginated use case. */
export function getProductsPaginatedRequest(req: Request): GetProductsPaginatedRequest {
  const isActive = parseOptionalBoolean(req.query.isActive);
  const categoryId =
    typeof req.query.categoryId === 'string' && req.query.categoryId.trim() !== ''
      ? req.query.categoryId
      : undefined;

  const request: GetProductsPaginatedRequest = {
    page: parsePositiveInt(req.query.page, 1),
    pageSize: parsePositiveInt(req.query.pageSize, 10),
    order: req.query.order === 'asc' || req.query.order === 'desc' ? req.query.order : undefined,
    orderBy: typeof req.query.orderBy === 'string' ? req.query.orderBy : undefined,
    searchTerm: typeof req.query.searchTerm === 'string' ? req.query.searchTerm : undefined,
  };

  if (isActive !== undefined || categoryId !== undefined) {
    request.filters = {};
    if (isActive !== undefined) {
      request.filters.isActive = isActive;
    }
    if (categoryId !== undefined) {
      request.filters.categoryId = categoryId;
    }
  }

  return request;
}
