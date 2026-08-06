import {
  DEFAULT_ORDER,
  DEFAULT_ORDER_BY,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  type NormalizedPagination,
  type NormalizePaginationOptions,
  type PaginationRequest,
  type PaginationRepoParams,
} from './pagination.types';

export type {
  NormalizedPagination,
  NormalizePaginationOptions,
  PaginationRequest,
  PaginationRepoParams,
} from './pagination.types';

export {
  DEFAULT_ORDER,
  DEFAULT_ORDER_BY,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
} from './pagination.types';

/**
 * Computes the Prisma `skip` offset for a 1-based page index.
 *
 * @param page - Current page (1-based).
 * @param pageSize - Items per page.
 * @returns Number of records to skip before taking the current page.
 */
export const computePageSkip = (page: number, pageSize: number): number =>
  (page - 1) * pageSize;

/**
 * Normalizes page/pageSize/order/orderBy from a client request and computes skip/take.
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
    skip: computePageSkip(page, pageSize),
    take: pageSize,
  };
}

/**
 * Builds PaginationRepoParams with Prisma-shaped orderBy `{ [field]: order }`.
 *
 * @param pagination - Normalized page/skip/take/order values.
 * @param where - Optional Prisma where clause from the use case.
 * @returns Params ready to pass to a repository getPaginated method.
 */
export function toPaginationRepoParams<TWhere, TOrderBy = Record<string, 'asc' | 'desc'>>(
  pagination: NormalizedPagination,
  where?: TWhere,
): PaginationRepoParams<TWhere, TOrderBy> {
  return {
    skip: pagination.skip,
    take: pagination.take,
    orderBy: { [pagination.orderBy]: pagination.order } as TOrderBy,
    where,
  };
}
