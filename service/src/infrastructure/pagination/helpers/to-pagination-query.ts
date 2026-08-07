import type { NormalizedPagination } from '../interfaces/normalized-pagination';
import type { PaginationQuery } from '../interfaces/pagination-query';

/**
 * Builds an ORM-agnostic PaginationQuery from normalized pagination and resource criteria.
 *
 * @param pagination - Normalized page/offset/limit/order values.
 * @param criteria - Optional resource-specific filters and search.
 * @returns Query ready to pass to a repository getPaginated method.
 */
export function toPaginationQuery<TCriteria = Record<string, never>>(
  pagination: NormalizedPagination,
  criteria?: TCriteria,
): PaginationQuery<TCriteria> {
  return {
    offset: pagination.offset,
    limit: pagination.limit,
    page: pagination.page,
    pageSize: pagination.pageSize,
    sort: {
      field: pagination.orderBy,
      direction: pagination.order,
    },
    criteria,
  };
}
