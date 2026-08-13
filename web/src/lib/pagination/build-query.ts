import type { PaginationParams } from './types';

/** Serializes pagination + flat filters into a query string (omits null/undefined). */
export function buildPaginationQuery<TFilters extends object = Record<string, never>>(
  params: PaginationParams<TFilters>,
): string {
  const search = new URLSearchParams();

  search.set('page', String(params.page));
  search.set('pageSize', String(params.pageSize));

  if (params.order) {
    search.set('order', params.order);
  }
  if (params.orderBy) {
    search.set('orderBy', params.orderBy);
  }
  if (params.searchTerm?.trim()) {
    search.set('searchTerm', params.searchTerm.trim());
  }

  if (params.filters) {
    for (const [key, value] of Object.entries(params.filters)) {
      if (value === undefined || value === null || value === '') continue;
      search.set(key, String(value));
    }
  }

  return search.toString();
}
