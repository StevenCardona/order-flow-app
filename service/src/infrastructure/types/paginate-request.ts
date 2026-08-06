export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;
export const DEFAULT_ORDER: 'asc' | 'desc' = 'desc';
export const DEFAULT_ORDER_BY = 'createdAt';

export interface IPaginateRequest<TFilters = Record<string, never>> {
  page: number;
  pageSize: number;
  order?: 'asc' | 'desc';
  /** Search value; the use case decides which entity fields match against it. */
  searchTerm?: string;
  /** Entity property to sort by, e.g. 'name', 'createdAt'. */
  orderBy?: string;
  filters?: TFilters;
}

/** Props already computed by the use case and passed to the repository. */
export interface IPaginateRepoParams<TWhere = unknown, TOrderBy = unknown> {
  skip: number;
  take: number;
  orderBy: TOrderBy;
  where?: TWhere;
}

export interface INormalizedPagination {
  page: number;
  pageSize: number;
  order: 'asc' | 'desc';
  orderBy: string;
  skip: number;
  take: number;
}

export interface INormalizePaginationOptions {
  allowedOrderBy?: readonly string[];
  defaultOrderBy?: string;
}

export const paginatedSkipHelper = (page: number, pageSize: number) => (page - 1) * pageSize;

/** Normalizes page/pageSize/order/orderBy and computes skip/take. */
export function normalizePagination(
  request: Pick<IPaginateRequest, 'page' | 'pageSize' | 'order' | 'orderBy'>,
  options: INormalizePaginationOptions = {},
): INormalizedPagination {
  const defaultOrderBy = options.defaultOrderBy ?? DEFAULT_ORDER_BY;
  const allowedOrderBy = options.allowedOrderBy;

  const page = Number.isFinite(request.page) && request.page > 0 ? Math.floor(request.page) : DEFAULT_PAGE;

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
    skip: paginatedSkipHelper(page, pageSize),
    take: pageSize,
  };
}

/** Builds IPaginateRepoParams with orderBy shaped as { [field]: order }. */
export function toPaginateRepoParams<TWhere, TOrderBy = Record<string, 'asc' | 'desc'>>(
  pagination: INormalizedPagination,
  where?: TWhere,
): IPaginateRepoParams<TWhere, TOrderBy> {
  return {
    skip: pagination.skip,
    take: pagination.take,
    orderBy: { [pagination.orderBy]: pagination.order } as TOrderBy,
    where,
  };
}
