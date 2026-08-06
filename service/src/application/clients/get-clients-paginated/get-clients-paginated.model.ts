import { PaginationRequest } from '@/infrastructure/types/pagination';
import type { ClientGender } from '@/persistence/types/constants/client-gender';

/** Optional filters applied when listing clients with pagination. */
export interface ClientsListFilters {
  isActive?: boolean;
  canRemarketing?: boolean;
  gender?: ClientGender;
  city?: string;
}

/** Whitelist of client fields allowed in orderBy for paginated lists. */
export const CLIENTS_ALLOWED_ORDER_BY = [
  'fullName',
  'isActive',
  'gender',
  'city',
  'createdAt',
] as const;

/** Typed pagination request for the get-clients-paginated use case. */
export type GetClientsPaginatedRequest = PaginationRequest<ClientsListFilters>;
