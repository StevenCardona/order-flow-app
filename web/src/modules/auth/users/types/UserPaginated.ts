import type { User } from './Users';
import type { PaginatedResult } from '@/lib/pagination';

export type UserPaginated = PaginatedResult<User>;

export interface UsersListFilters {
  isActive?: boolean;
  mustChangePassword?: boolean;
}
