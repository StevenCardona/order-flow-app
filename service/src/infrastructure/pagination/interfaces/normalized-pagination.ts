import type { SortDirection } from './sort-spec';

/**
 * Result of normalizing a PaginationRequest: validated page/size/order plus computed offset/limit.
 */
export interface NormalizedPagination {
  page: number;
  pageSize: number;
  order: SortDirection;
  orderBy: string;
  offset: number;
  limit: number;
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
