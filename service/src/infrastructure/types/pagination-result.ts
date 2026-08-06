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

/**
 * Builds a PaginatedResult, deriving totalPages from total and pageSize.
 *
 * @param data - Items for the current page (already mapped to response DTOs).
 * @param total - Total matching records across all pages.
 * @param page - Current 1-based page.
 * @param pageSize - Page size used for the query.
 * @returns Envelope with data and pagination metadata.
 */
export const buildPaginatedResult = <T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number,
): PaginatedResult<T> => ({
  data,
  total,
  page,
  pageSize,
  totalPages: pageSize > 0 ? Math.ceil(total / pageSize) : 0,
});
