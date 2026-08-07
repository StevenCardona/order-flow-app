import { PaginationRequest } from '@/infrastructure/pagination';
import type { ClientGender } from '@/domain/clients/client.constants';

/** Optional filters applied when listing clients with pagination. */
export interface ClientsListFilters {
  isActive?: boolean;
  canRemarketing?: boolean;
  gender?: ClientGender;
  city?: string;
}

/** Criteria passed to the repository for paginated client queries. */
export type ClientsPaginatedCriteria = ClientsListFilters & {
  searchTerm?: string;
};

/** Whitelist of client fields allowed in orderBy for paginated lists. */
export const CLIENTS_ALLOWED_ORDER_BY = ['fullName', 'isActive', 'gender', 'city', 'createdAt'] as const;

/** Typed pagination request for the get-clients-paginated use case. */
export type GetClientsPaginatedRequest = PaginationRequest<ClientsListFilters>;
