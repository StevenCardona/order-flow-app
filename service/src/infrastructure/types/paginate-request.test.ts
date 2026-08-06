import {
  DEFAULT_ORDER_BY,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  normalizePagination,
} from './paginate-request';

describe('normalizePagination', () => {
  it('applies defaults when values are invalid', () => {
    const result = normalizePagination({ page: 0, pageSize: -1 });

    expect(result).toEqual({
      page: DEFAULT_PAGE,
      pageSize: DEFAULT_PAGE_SIZE,
      order: 'desc',
      orderBy: DEFAULT_ORDER_BY,
      skip: 0,
      take: DEFAULT_PAGE_SIZE,
    });
  });

  it('clamps pageSize to MAX_PAGE_SIZE and respects whitelist', () => {
    const result = normalizePagination(
      { page: 2, pageSize: 500, order: 'asc', orderBy: 'username' },
      { allowedOrderBy: ['username', 'email'] },
    );

    expect(result).toEqual({
      page: 2,
      pageSize: MAX_PAGE_SIZE,
      order: 'asc',
      orderBy: 'username',
      skip: MAX_PAGE_SIZE,
      take: MAX_PAGE_SIZE,
    });
  });

  it('falls back to defaultOrderBy when field is not allowed', () => {
    const result = normalizePagination(
      { page: 1, pageSize: 10, orderBy: 'hack' },
      { allowedOrderBy: ['username'], defaultOrderBy: 'email' },
    );

    expect(result.orderBy).toBe('email');
  });
});
