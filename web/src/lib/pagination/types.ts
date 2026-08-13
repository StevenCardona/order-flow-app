export type SortDirection = 'asc' | 'desc';

export interface PaginationParams<TFilters = Record<string, never>> {
  page: number;
  pageSize: number;
  order?: SortDirection;
  orderBy?: string;
  searchTerm?: string;
  filters?: TFilters;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
