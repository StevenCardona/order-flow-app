import { IPaginateRequest } from '@/infrastructure/types/paginate-request';

export interface UsersListFilters {
  isActive?: boolean;
  mustChangePassword?: boolean;
}

export const USERS_ALLOWED_ORDER_BY = [
  'createdAt',
  'username',
  'email',
  'fullName',
  'document',
  'isActive',
] as const;

export type GetUsersPaginatedRequest = IPaginateRequest<UsersListFilters>;
