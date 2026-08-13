import {
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from 'nuqs';
import { useCallback, useEffect, useRef } from 'react';
import { DEFAULT_ORDER, DEFAULT_ORDER_BY, DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from './defaults';
import type { PaginationParams, SortDirection } from './types';

const SORT_DIRECTIONS = ['asc', 'desc'] as const;

const keepDefaultInUrl = { clearOnDefault: false } as const;

export interface UsePaginationQueryStateOptions {
  defaultPageSize?: number;
  defaultOrderBy?: string;
  defaultOrder?: SortDirection;
}

export interface PaginationQueryState {
  params: PaginationParams;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearchTerm: (searchTerm: string) => void;
  setSort: (orderBy: string, order: SortDirection) => void;
  reset: () => void;
}

export function usePaginationQueryState(
  options: UsePaginationQueryStateOptions = {},
): PaginationQueryState {
  const {
    defaultPageSize = DEFAULT_PAGE_SIZE,
    defaultOrderBy = DEFAULT_ORDER_BY,
    defaultOrder = DEFAULT_ORDER,
  } = options;

  const [state, setState] = useQueryStates({
    page: parseAsInteger.withDefault(DEFAULT_PAGE).withOptions(keepDefaultInUrl),
    pageSize: parseAsInteger.withDefault(defaultPageSize).withOptions(keepDefaultInUrl),
    order: parseAsStringLiteral(SORT_DIRECTIONS).withDefault(defaultOrder).withOptions(keepDefaultInUrl),
    orderBy: parseAsString.withDefault(defaultOrderBy).withOptions(keepDefaultInUrl),
    searchTerm: parseAsString.withDefault(''),
  });

  const didSyncUrl = useRef(false);

  useEffect(() => {
    if (didSyncUrl.current) return;
    didSyncUrl.current = true;

    void setState(
      {
        page: state.page,
        pageSize: state.pageSize,
        order: state.order,
        orderBy: state.orderBy,
        searchTerm: state.searchTerm.trim() ? state.searchTerm : null,
      },
      { history: 'replace' },
    );
    // Sync once on mount so defaults appear in the URL immediately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setState]);

  const setPage = useCallback(
    (page: number) => {
      void setState({ page });
    },
    [setState],
  );

  const setPageSize = useCallback(
    (pageSize: number) => {
      void setState({ pageSize, page: DEFAULT_PAGE });
    },
    [setState],
  );

  const setSearchTerm = useCallback(
    (searchTerm: string) => {
      void setState({
        searchTerm: searchTerm.trim() ? searchTerm : null,
        page: DEFAULT_PAGE,
      });
    },
    [setState],
  );

  const setSort = useCallback(
    (orderBy: string, order: SortDirection) => {
      void setState({ orderBy, order, page: DEFAULT_PAGE });
    },
    [setState],
  );

  const reset = useCallback(() => {
    void setState(
      {
        page: DEFAULT_PAGE,
        pageSize: defaultPageSize,
        order: defaultOrder,
        orderBy: defaultOrderBy,
        searchTerm: null,
      },
      { history: 'replace' },
    );
  }, [setState, defaultPageSize, defaultOrder, defaultOrderBy]);

  return {
    params: {
      page: state.page,
      pageSize: state.pageSize,
      order: state.order,
      orderBy: state.orderBy,
      searchTerm: state.searchTerm || undefined,
    },
    setPage,
    setPageSize,
    setSearchTerm,
    setSort,
    reset,
  };
}
