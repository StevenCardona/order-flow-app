import type { PaginatedResult } from '@/lib/pagination';
import type { Client, ClientGender } from './Clients';

export type ClientPaginated = PaginatedResult<Client>;

export interface ClientsListFilters {
  isActive?: boolean;
  canRemarketing?: boolean;
  gender?: ClientGender;
  city?: string;
}
