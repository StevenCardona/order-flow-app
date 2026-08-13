import type { SortDirection } from './types';

export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_ORDER: SortDirection = 'desc';
export const DEFAULT_ORDER_BY = 'createdAt';
export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
