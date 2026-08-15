import type { PaginationParams } from '@/lib/pagination';
import type { ClientsListFilters } from '../types/ClientPaginated';

export const ClientsKeys = {
  paginated: (params: PaginationParams<ClientsListFilters>) =>
    ['clients', 'paginated', params] as const,
  paginatedRoot: ['clients', 'paginated'] as const,
  all: ['clients', 'list'] as const,
  detail: (id: string) => ['clients', id] as const,
  orders: (id: string) => ['clients', id, 'orders'] as const,
};
