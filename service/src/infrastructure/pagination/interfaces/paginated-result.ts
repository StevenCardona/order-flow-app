/**
 * Standard paginated list payload returned by list/paginated use cases to controllers.
 */
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
