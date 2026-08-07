import type { SortDirection } from './sort-spec';

/**
 * Incoming pagination query from the HTTP layer / use case.
 * Filters are resource-specific and typed by each list use case.
 */
export interface PaginationRequest<TFilters = Record<string, never>> {
  page: number;
  pageSize: number;
  order?: SortDirection;
  /** Free-text search; the use case decides which entity fields match against it. */
  searchTerm?: string;
  /** Entity property to sort by, e.g. 'name', 'createdAt'. */
  orderBy?: string;
  filters?: TFilters;
}
