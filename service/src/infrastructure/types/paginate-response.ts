export interface IPaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const buildPaginatedResult = <T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number,
): IPaginatedResult<T> => ({
  data,
  total,
  page,
  pageSize,
  totalPages: pageSize > 0 ? Math.ceil(total / pageSize) : 0,
});
