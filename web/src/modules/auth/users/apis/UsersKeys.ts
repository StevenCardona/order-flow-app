import type { PaginationParams } from '@/lib/pagination';
import type { UsersListFilters } from '../types/UserPaginated';

export const UsersKeys = {
  paginated: (params: PaginationParams<UsersListFilters>) =>
    ['users', 'paginated', params] as const,
  paginatedRoot: ['users', 'paginated'] as const,
  all: ['users', 'list'] as const,
  detail: (id: string) => ['users', id] as const,
};
