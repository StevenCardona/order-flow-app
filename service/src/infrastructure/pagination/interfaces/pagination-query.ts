import type { SortSpec } from './sort-spec';

/**
 * ORM-agnostic page query passed through repository ports.
 * Persistence maps offset/limit/sort/criteria to the concrete store.
 */
export interface PaginationQuery<TCriteria = Record<string, never>> {
  offset: number;
  limit: number;
  page: number;
  pageSize: number;
  sort: SortSpec;
  criteria?: TCriteria;
}
