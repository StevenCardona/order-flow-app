import { IPaginateRequest } from '@/infrastructure/types/paginate-request';
import type { ClientGender } from '@/persistence/types/constants/client-gender';

export interface ClientsListFilters {
  isActive?: boolean;
  canRemarketing?: boolean;
  gender?: ClientGender;
  city?: string;
}

export const CLIENTS_ALLOWED_ORDER_BY = [
  'fullName',
  'isActive',
  'gender',
  'city',
  'createdAt',
] as const;

export type GetClientsPaginatedRequest = IPaginateRequest<ClientsListFilters>;
