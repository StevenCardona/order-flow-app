/** 1-based page index used when the client omits or sends an invalid page. */
export const DEFAULT_PAGE = 1;

/** Number of items per page when pageSize is missing or invalid. */
export const DEFAULT_PAGE_SIZE = 10;

/** Upper bound for pageSize to avoid oversized queries. */
export const MAX_PAGE_SIZE = 100;

/** Sort direction applied when the client omits or sends an invalid order. */
export const DEFAULT_ORDER: 'asc' | 'desc' = 'desc';

/** Default entity field used for sorting when orderBy is missing or not allowed. */
export const DEFAULT_ORDER_BY = 'createdAt';

/**
 * Incoming pagination query from the HTTP layer / use case.
 * Filters are resource-specific and typed by each list use case.
 */
export interface PaginationRequest<TFilters = Record<string, never>> {
  page: number;
  pageSize: number;
  order?: 'asc' | 'desc';
  /** Free-text search; the use case decides which entity fields match against it. */
  searchTerm?: string;
  /** Entity property to sort by, e.g. 'name', 'createdAt'. */
  orderBy?: string;
  filters?: TFilters;
}

/**
 * Pagination arguments already normalized by the use case and passed to the repository.
 * `orderBy` is shaped for Prisma (e.g. `{ createdAt: 'desc' }`).
 */
export interface PaginationRepoParams<TWhere = unknown, TOrderBy = unknown> {
  skip: number;
  take: number;
  orderBy: TOrderBy;
  where?: TWhere;
}

/**
 * Result of normalizing a PaginationRequest: validated page/size/order plus computed skip/take.
 */
export interface NormalizedPagination {
  page: number;
  pageSize: number;
  order: 'asc' | 'desc';
  orderBy: string;
  skip: number;
  take: number;
}

/**
 * Options that control how normalizePagination clamps and whitelists sort fields.
 */
export interface NormalizePaginationOptions {
  /** Whitelist of sortable field names; values outside this list fall back to defaultOrderBy. */
  allowedOrderBy?: readonly string[];
  /** Field used when orderBy is missing or not in allowedOrderBy. Defaults to DEFAULT_ORDER_BY. */
  defaultOrderBy?: string;
}
