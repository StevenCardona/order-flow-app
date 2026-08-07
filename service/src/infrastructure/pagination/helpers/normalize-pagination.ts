import {
  DEFAULT_ORDER,
  DEFAULT_ORDER_BY,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
} from '../constants/pagination.constants';
import type {
  NormalizedPagination,
  NormalizePaginationOptions,
} from '../interfaces/normalized-pagination';
import type { PaginationRequest } from '../interfaces/pagination-request';
import { computePageOffset } from './compute-page-offset';

/**
 * Normalizes page/pageSize/order/orderBy from a client request and computes offset/limit.
 *
 * Invalid or missing values fall back to the DEFAULT_* constants; pageSize is capped at MAX_PAGE_SIZE.
 *
 * @param request - Raw pagination fields from the client.
 * @param options - Optional whitelist and default sort field.
 * @returns Validated pagination ready for repository queries.
 */
export function normalizePagination(
  request: Pick<PaginationRequest, 'page' | 'pageSize' | 'order' | 'orderBy'>,
  options: NormalizePaginationOptions = {},
): NormalizedPagination {
  const defaultOrderBy = options.defaultOrderBy ?? DEFAULT_ORDER_BY;
  const allowedOrderBy = options.allowedOrderBy;

  const page =
    Number.isFinite(request.page) && request.page > 0 ? Math.floor(request.page) : DEFAULT_PAGE;

  const rawPageSize =
    Number.isFinite(request.pageSize) && request.pageSize > 0
      ? Math.floor(request.pageSize)
      : DEFAULT_PAGE_SIZE;
  const pageSize = Math.min(rawPageSize, MAX_PAGE_SIZE);

  const order = request.order === 'asc' || request.order === 'desc' ? request.order : DEFAULT_ORDER;

  const orderBy =
    request.orderBy && (!allowedOrderBy || allowedOrderBy.includes(request.orderBy))
      ? request.orderBy
      : defaultOrderBy;

  return {
    page,
    pageSize,
    order,
    orderBy,
    offset: computePageOffset(page, pageSize),
    limit: pageSize,
  };
}
