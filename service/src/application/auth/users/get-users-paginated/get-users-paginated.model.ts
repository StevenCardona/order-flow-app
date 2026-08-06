import { PaginationRequest } from '@/infrastructure/types/pagination';

/** Optional filters for the paginated users list. */
export interface UsersListFilters {
  isActive?: boolean;
  mustChangePassword?: boolean;
}

/** Allowed order-by fields for the paginated users query. */
export const USERS_ALLOWED_ORDER_BY = [
  'createdAt',
  'username',
  'email',
  'fullName',
  'document',
  'isActive',
] as const;

/** Paginated users request including pagination, filters, and search. */
export type GetUsersPaginatedRequest = PaginationRequest<UsersListFilters>;
