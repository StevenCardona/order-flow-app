/** 1-based page index used when the client omits or sends an invalid page. */
export const DEFAULT_PAGE = 1;

/** Number of items per page when pageSize is missing or invalid. */
export const DEFAULT_PAGE_SIZE = 10;

/** Upper bound for pageSize to avoid oversized queries. */
export const MAX_PAGE_SIZE = 100;

/** Sort direction applied when the client omits or sends an invalid order. */
export const DEFAULT_ORDER: 'asc' | 'desc' = 'desc';

/** Default entity field used for sorting when orderBy is missing or not allowed. */
export const DEFAULT_ORDER_BY = 'createdAt';
